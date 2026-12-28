// Chaîne de prière 24 h, d'après la maquette validée par
// Axel, 6 déc. 2026 : cadran de 24 heures, 8 veilles de
// 3 heures, plusieurs veilleurs par heure sous leur vrai
// nom, mur public de requêtes d'intercession, carte du
// membre avec vrai QR, vue administrateur pour la
// réinitialisation. Le serveur est la source de vérité,
// créneaux et requêtes y vivent, jamais en stockage local
// seul. La tuile existe déjà, icône chaîne Lucide, le
// cadran est son évolution, pas un doublon.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:share_plus/share_plus.dart';

import '../i18n.dart';
import '../notifications.dart';
import '../rappel_creneau_priere.dart';
import 'avatar_membre.dart';
import 'cadran_priere.dart';
import 'modeles_t9.dart';
import 'palette.dart';
import 'service_t9.dart';

class PageChainePriere extends StatefulWidget {
  const PageChainePriere({super.key, required this.service});
  final ServiceT9 service;

  @override
  State<PageChainePriere> createState() => _PageChainePriereState();
}

class _PageChainePriereState extends State<PageChainePriere> {
  var _charge = false;
  var _enCours = false;
  var _onglet = 0;
  var _maintenant = DateTime.now();
  int? _heureChoisie;
  var _adminVisible = false;
  // Rappel de créneau, maquette du 11 déc. 2026 : interrupteur
  // gardé sur l'appareil, activé par défaut.
  var _rappelActif = true;
  Timer? _tic;
  final _sujet = TextEditingController();
  int _heureRequete = DateTime.now().hour;

  @override
  void initState() {
    super.initState();
    _tic = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() => _maintenant = DateTime.now());
    });
    _charger();
  }

  @override
  void dispose() {
    _tic?.cancel();
    _sujet.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerMembre();
    await widget.service.chargerChaine();
    await widget.service.chargerRequetes();
    if (mounted) setState(() => _charge = true);
    unawaited(() async {
      final actif = await rappelCreneauActif();
      if (mounted) setState(() => _rappelActif = actif);
      await _programmerRappel();
    }());
  }

  Future<void> _recharger() async {
    await widget.service.chargerChaine();
    await widget.service.chargerRequetes();
    unawaited(_programmerRappel());
    if (mounted) setState(() {});
  }

  // Rappel de créneau, 11 déc. 2026 : programmé sur l'appareil
  // depuis la chaîne connue, 15 minutes avant mes heures et
  // invitation pour le prochain créneau libre. Téléphone
  // seulement, comme les autres rappels. Chaîne incomplète ou
  // hors ligne, rien n'est programmé, aucune heure inventée.
  Future<void> _programmerRappel() async {
    if (kIsWeb) return;
    if (defaultTargetPlatform != TargetPlatform.android &&
        defaultTargetPlatform != TargetPlatform.iOS) {
      return;
    }
    final creneaux = widget.service.creneaux;
    if (creneaux.length != 24) return;
    await DailyVerseNotifications.instance.scheduleRappelCreneauPriere(
      currentLang,
      mesHeures: widget.service.mesHeures,
      heuresLibres: [
        for (final c in creneaux)
          if (c.estLibre) c.heure,
      ],
    );
  }

  Future<void> _basculerRappel(bool actif) async {
    setState(() => _rappelActif = actif);
    await definirRappelCreneauActif(actif);
    if (actif) {
      await _programmerRappel();
    } else if (!kIsWeb &&
        (defaultTargetPlatform == TargetPlatform.android ||
            defaultTargetPlatform == TargetPlatform.iOS)) {
      await DailyVerseNotifications.instance.cancelRappelCreneauPriere();
    }
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  void _erreur() => _message(tr('Impossible pour le moment.'));

  Future<void> _agir(Future<bool> Function() action) async {
    if (_enCours) return;
    setState(() => _enCours = true);
    final ok = await action();
    if (!mounted) return;
    setState(() => _enCours = false);
    if (ok) {
      await _recharger();
    } else {
      _erreur();
    }
  }

  String _jourTexte(DateTime j) =>
      '${j.day.toString().padLeft(2, '0')}/${j.month.toString().padLeft(2, '0')}/${j.year}';

  String _heureTexte(DateTime j) =>
      '${j.hour.toString().padLeft(2, '0')}:${j.minute.toString().padLeft(2, '0')}';

  CreneauPriere? _creneau(int heure) => widget.service.creneaux
      .where((c) => c.heure == heure)
      .firstOrNull;

  void _choisirHeure(int heure) => setState(() => _heureChoisie = heure);

  Future<void> _partagerWhatsApp() async {
    final texte = texteExportWhatsAppChaine(widget.service.creneaux);
    try {
      await SharePlus.instance.share(ShareParams(text: texte));
    } catch (_) {
      if (mounted) _message(tr('Partage impossible pour le moment.'));
    }
  }

  Future<void> _publierRequete() async {
    final sujet = _sujet.text.trim();
    if (sujet.isEmpty) {
      _message(tr('Écrivez votre sujet de prière.'));
      return;
    }
    final ok = await widget.service.publierRequete(sujet, _heureRequete);
    if (!mounted) return;
    if (ok) {
      _sujet.clear();
      _message(tr('Requête publiée sur le mur.'));
      await _recharger();
    } else {
      _erreur();
    }
  }

  Future<void> _confirmerRetraitRequete(RequeteChaine requete) async {
    final retirer = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Retirer cette requête ?')),
        content: Text(tr('La requête ne paraîtra plus sur le mur.')),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Retirer')),
          ),
        ],
      ),
    );
    if (retirer != true) return;
    final ok = await widget.service.supprimerRequete(requete.id);
    if (!mounted) return;
    if (ok) {
      _message(tr('Requête retirée du mur.'));
      await _recharger();
    } else {
      _erreur();
    }
  }

  Future<void> _confirmerReinitialisation() async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Confirmer la réinitialisation')),
        content: Text(tr(
            'Toutes les inscriptions et toutes les requêtes publiées seront effacées. Cette action ne peut pas être annulée.')),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Oui, tout effacer')),
          ),
        ],
      ),
    );
    if (confirmer != true) return;
    final ok = await widget.service.reinitialiserChaine();
    if (!mounted) return;
    if (ok) {
      setState(() => _heureChoisie = null);
      _message(tr('La chaîne a été réinitialisée.'));
      await _recharger();
    } else {
      _erreur();
    }
  }

  void _ouvrirCadranRequete(RequeteChaine requete) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => Padding(
        padding: EdgeInsets.fromLTRB(
          16,
          16,
          16,
          16 + MediaQuery.paddingOf(context).bottom,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              requete.nom,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 4),
            Text(
              requete.sujet,
              textAlign: TextAlign.center,
              style: TextStyle(color: CouleursTheme.doux(context), fontSize: 14),
            ),
            const SizedBox(height: 10),
            SizedBox(
              width: 190,
              height: 190,
              child: FittedBox(
                child: CadranPriere(
                  creneaux: widget.service.creneaux,
                  maintenant: _maintenant,
                  heureChoisie: requete.heure,
                ),
              ),
            ),
            Text(
              '${tr('Heure de prière,')} ${libelleCreneauCourt(requete.heure)}, ${tr('Veille de')} ${veilleChaineDeHeure(requete.heure).nom}.',
              textAlign: TextAlign.center,
              style: TextStyle(color: CouleursTheme.doux(context), fontSize: 13),
            ),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _enCours
                    ? null
                    : () async {
                        Navigator.of(context).pop();
                        final ok = await widget.service
                            .engagerCreneau(requete.heure);
                        if (!mounted) return;
                        if (ok) {
                          _message(
                            '${tr('Inscription confirmée pour')} ${libelleCreneauCourt(requete.heure)}.',
                          );
                          await _recharger();
                        } else {
                          _erreur();
                        }
                      },
                child: Text(tr('Je soutiens en prière')),
              ),
            ),
            const SizedBox(height: 8),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: () => Navigator.of(context).pop(),
                child: Text(tr('Fermer')),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: SegmentedButton<int>(
            segments: [
              ButtonSegment<int>(
                value: 0,
                icon: const Icon(LucideIcons.clock, size: 18),
                // Lot 7, diagnostic 10 déc. 2026 : segments
                // serrés à 320 px, libellés tronqués avec
                // ellipsis au lieu de déborder.
                label: Text(
                  tr('Cadran'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              ButtonSegment<int>(
                value: 1,
                icon: const Icon(LucideIcons.messageCircle, size: 18),
                label: Text(
                  tr('Requêtes'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              ButtonSegment<int>(
                value: 2,
                icon: const Icon(LucideIcons.idCard, size: 18),
                label: Text(
                  tr('Ma carte'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
            ],
            selected: {_onglet},
            onSelectionChanged: (choix) =>
                setState(() => _onglet = choix.first),
          ),
        ),
        Expanded(
          child: switch (_onglet) {
            0 => _vueCadran(),
            1 => _vueRequetes(),
            _ => _vueCarte(),
          },
        ),
      ],
    );
  }

  Widget _vueCadran() {
    final s = widget.service;
    final couverts = s.couverts;
    final total = s.totalCreneaux;
    final pct = total == 0 ? 0 : (couverts * 100 / total).round();
    final veilleEnCours = veilleChaineDeHeure(_maintenant.hour);
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 4, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              _jourTexte(_maintenant),
              style: TextStyle(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(width: 10),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
              decoration: BoxDecoration(
                color: const Color(0xFFFEF3C7),
                borderRadius: BorderRadius.circular(999),
                border: Border.all(color: const Color(0xFFFDE68A)),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 8,
                    height: 8,
                    decoration: const BoxDecoration(
                      color: Color(0xFF1E7A46),
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: 5),
                  Text(
                    tr('En cours'),
                    style: const TextStyle(
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF92400E),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              children: [
                Center(
                  child: Stack(
                    alignment: Alignment.center,
                    children: [
                      CadranPriere(
                        creneaux: s.creneaux,
                        maintenant: _maintenant,
                        heureChoisie: _heureChoisie,
                        onChoisir: _choisirHeure,
                      ),
                      Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            _heureTexte(_maintenant),
                            style: TextStyle(
                              fontSize: 26,
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.encre(context),
                            ),
                          ),
                          const SizedBox(height: 5),
                          Text(
                            '${tr('Veille de')} ${veilleEnCours.nom}',
                            style: TextStyle(
                              fontSize: 11.5,
                              fontWeight: FontWeight.w700,
                              color: CouleursTheme.orTexte(context),
                            ),
                          ),
                          const SizedBox(height: 3),
                          SizedBox(
                            width: 150,
                            child: Text(
                              veilleEnCours.theme,
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontSize: 11,
                                color: CouleursTheme.doux(context),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 6),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.baseline,
                  textBaseline: TextBaseline.alphabetic,
                  children: [
                    Text(
                      '$couverts / $total',
                      style: TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        tr('heures couvertes'),
                        style: TextStyle(
                          fontSize: 14,
                          color: CouleursTheme.doux(context),
                        ),
                      ),
                    ),
                    Text(
                      '$pct %',
                      style: TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.orTexte(context),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                ClipRRect(
                  borderRadius: BorderRadius.circular(99),
                  child: LinearProgressIndicator(
                    value: total == 0 ? 0 : couverts / total,
                    minHeight: 9,
                    backgroundColor: CouleursTheme.ligne(context),
                    valueColor: const AlwaysStoppedAnimation<Color>(
                      PaletteNouvelle.or,
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  tr('Le serveur de la structure reste la source de vérité pour les créneaux. Chaque inscription y est enregistrée et partagée avec tous les membres.'),
                  style: TextStyle(
                    fontSize: 12,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _partagerWhatsApp,
                    child: Text(tr('Partager le programme')),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: _panneauCreneau(),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: _carteRappel(),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        tr('Les 8 veilles'),
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    if (s.veillesAConfirmer)
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 8,
                          vertical: 2,
                        ),
                        decoration: BoxDecoration(
                          color: CouleursTheme.fondDoux(context),
                          borderRadius: BorderRadius.circular(999),
                          border: Border.all(color: PaletteNouvelle.or),
                        ),
                        child: Text(
                          tr('À confirmer'),
                          style: TextStyle(
                            fontSize: 10.5,
                            fontWeight: FontWeight.w700,
                            color: CouleursTheme.orTexte(context),
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Les noms et les thèmes des veilles viennent du prototype. Ils restent à valider par la structure avant la mise en service.'),
                  style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 4),
                for (final veille in s.veilles) _tuileVeille(veille),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Toutes les heures'),
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Les heures couvertes apparaissent en doré, avec le nombre de veilleurs inscrits.'),
                  style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 8),
                // Lot 7, diagnostic 10 déc. 2026 : 6 colonnes,
                // cellule de 37 px à 320 px, « N veill. »
                // débordait. 4 colonnes sous 360 px.
                LayoutBuilder(
                  builder: (context, contraintes) {
                    return GridView.count(
                      crossAxisCount: contraintes.maxWidth < 360 ? 4 : 6,
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      mainAxisSpacing: 7,
                      crossAxisSpacing: 7,
                      childAspectRatio: 0.9,
                      children: [
                        for (var h = 0; h < 24; h++) _celluleHeure(h),
                      ],
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  // Carte du rappel de créneau, maquette du 11 déc. 2026 :
  // cloche or sur bleu nuit, interrupteur, texte exact de la
  // maquette, prochain rappel calculé depuis la chaîne connue.
  Widget _carteRappel() {
    final s = widget.service;
    final rappels = calculerRappelsCreneau(
      mesHeures: s.mesHeures,
      heuresLibres: [
        for (final c in s.creneaux)
          if (c.estLibre) c.heure,
      ],
      maintenant: _maintenant,
      actif: _rappelActif,
    );
    final mien = rappels.where((r) => !r.libre).firstOrNull;
    final libre = rappels.where((r) => r.libre).firstOrNull;
    String heureMinute(DateTime d) =>
        '${d.hour.toString().padLeft(2, '0')} h ${d.minute.toString().padLeft(2, '0')}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: const BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                shape: BoxShape.circle,
              ),
              child: const Icon(
                LucideIcons.bell,
                size: 22,
                color: PaletteNouvelle.surSombre,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                tr('Rappel de mon créneau'),
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            Text(
              _rappelActif ? tr('Activé') : tr('Coupé'),
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.doux(context),
              ),
            ),
            Switch(
              value: _rappelActif,
              onChanged: _basculerRappel,
              activeColor: PaletteNouvelle.or,
              activeTrackColor: PaletteNouvelle.bleuNuit,
            ),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          tr('Une notification arrive 15 minutes avant le début de ton créneau. Coupé, aucune notification n’est envoyée.'),
          style: TextStyle(
            fontSize: 13,
            color: CouleursTheme.doux(context),
          ),
        ),
        const SizedBox(height: 6),
        if (!_rappelActif)
          Text(
            tr('Rappel coupé. Aucune notification ne sera envoyée, ni pour ton créneau, ni pour un créneau libre.'),
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: CouleursTheme.orTexte(context),
            ),
          )
        else ...[
          if (mien != null)
            Text(
              '${tr('Ton créneau')} ${plageRappelTexte(mien.heure)}. '
              '${tr('Rappel à')} ${heureMinute(mien.quand)}, '
              '${tr('15 minutes avant')}.',
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: CouleursTheme.orTexte(context),
              ),
            )
          else
            Text(
              tr('Choisis une heure dans le cadran pour recevoir ton rappel.'),
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: CouleursTheme.orTexte(context),
              ),
            ),
          if (libre != null) ...[
            const SizedBox(height: 4),
            Text(
              '${tr('Créneau libre')} ${plageRappelTexte(libre.heure)}. '
              '${tr('Invitation à')} ${heureMinute(libre.quand)} '
              '${tr('s’il n’est toujours pas pris')}.',
              style: TextStyle(
                fontSize: 13,
                color: CouleursTheme.doux(context),
              ),
            ),
          ],
        ],
      ],
    );
  }

  Widget _panneauCreneau() {
    final s = widget.service;
    final heure = _heureChoisie;
    if (heure == null) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Choisissez une heure'),
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            tr('Touchez un créneau du cadran ou de la grille pour voir les veilleurs et vous inscrire.'),
            style: TextStyle(
              fontSize: 13,
              color: CouleursTheme.doux(context),
            ),
          ),
        ],
      );
    }
    final creneau = _creneau(heure);
    final veilleurs = creneau?.veilleurs ?? const [];
    final veille = veilleChaineDeHeure(heure);
    final estEnCours = heure == _maintenant.hour;
    final estMien = creneau?.estMien ?? false;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 6,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Text(
              libelleCreneauCourt(heure),
              style: TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(999),
              ),
              child: Text(
                '${tr('Veille de')} ${veille.nom}',
                style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  color: Colors.white,
                ),
              ),
            ),
            if (estEnCours)
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                decoration: BoxDecoration(
                  color: const Color(0xFF1E7A46),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: Text(
                  tr('En cours'),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: Colors.white,
                  ),
                ),
              ),
          ],
        ),
        const SizedBox(height: 6),
        Text(
          veille.theme,
          style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: 6),
        if (veilleurs.isEmpty)
          Text(
            tr('Aucun veilleur inscrit pour le moment. Plusieurs veilleurs peuvent prier ensemble sur la même heure.'),
            style: TextStyle(fontSize: 13.5, color: CouleursTheme.doux(context)),
          )
        else
          for (final v in veilleurs)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 4),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 15,
                    backgroundColor: PaletteNouvelle.bleuNuit,
                    child: Text(
                      initialesDe(v.nom),
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        color: PaletteNouvelle.surSombre,
                      ),
                    ),
                  ),
                  const SizedBox(width: 9),
                  Expanded(
                    child: Text(
                      v.nom,
                      style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  if (v.mien)
                    Text(
                      tr('Vous'),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.orTexte(context),
                      ),
                    ),
                ],
              ),
            ),
        const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          child: estMien
              ? OutlinedButton(
                  onPressed: _enCours
                      ? null
                      : () => _agir(() => s.libererCreneau(heure)),
                  child: Text(tr('Me retirer de cette heure')),
                )
              : FilledButton(
                  onPressed: _enCours
                      ? null
                      : () => _agir(() => s.engagerCreneau(heure)),
                  child: Text(tr("Je m'inscris à cette heure")),
                ),
        ),
      ],
    );
  }

  Widget _tuileVeille(VeilleChaine veille) {
    var nombre = 0;
    for (var h = veille.debut; h < veille.debut + 3; h++) {
      nombre += _creneau(h)?.nombreVeilleurs ?? 0;
    }
    final estEnCours = _maintenant.hour ~/ 3 == veille.debut ~/ 3;
    return InkWell(
      onTap: () => _choisirHeure(veille.debut),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 11),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    veille.nom,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      fontSize: 14.5,
                      color: estEnCours
                          ? CouleursTheme.orTexte(context)
                          : CouleursTheme.encre(context),
                    ),
                  ),
                ),
                Text(
                  '${veille.debut.toString().padLeft(2, '0')}h à ${((veille.debut + 3) % 24).toString().padLeft(2, '0')}h',
                  style: TextStyle(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 2),
            Text(
              veille.theme,
              style: TextStyle(
                fontSize: 12.5,
                color: CouleursTheme.doux(context),
              ),
            ),
            const SizedBox(height: 2),
            Text(
              nombre == 0
                  ? tr('Aucun veilleur inscrit')
                  : nombre == 1
                      ? tr('1 veilleur inscrit')
                      : '$nombre ${tr('veilleurs inscrits')}',
              style: TextStyle(
                fontSize: 12,
                color: CouleursTheme.doux(context),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _celluleHeure(int heure) {
    final creneau = _creneau(heure);
    final nombre = creneau?.nombreVeilleurs ?? 0;
    final estEnCours = heure == _maintenant.hour;
    final estChoisie = heure == _heureChoisie;
    return InkWell(
      onTap: () => _choisirHeure(heure),
      borderRadius: BorderRadius.circular(9),
      child: Container(
        decoration: BoxDecoration(
          color: estChoisie
              ? PaletteNouvelle.bleuNuit
              : nombre > 0
                  ? CouleursTheme.fondDoux(context)
                  : CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(9),
          border: Border.all(
            color: estChoisie
                ? PaletteNouvelle.bleuNuit
                : estEnCours
                    ? const Color(0xFF1E7A46)
                    : nombre > 0
                        ? PaletteNouvelle.or
                        : CouleursTheme.ligne(context),
            width: estEnCours && !estChoisie ? 2 : 1,
          ),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              '${heure.toString().padLeft(2, '0')}h',
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: estChoisie
                    ? Colors.white
                    : CouleursTheme.encre(context),
              ),
            ),
            Text(
              nombre > 0 ? '$nombre veill.' : '',
              // Lot 7, diagnostic 10 déc. 2026 : cellule de
              // 37 px à 320 px, « N veill. » tronqué avec
              // ellipsis au lieu de déborder.
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 9.5,
                fontWeight: FontWeight.w700,
                color: estChoisie
                    ? PaletteNouvelle.or
                    : CouleursTheme.orTexte(context),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _vueRequetes() {
    final s = widget.service;
    final membre = s.membre;
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 4, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Déposer une requête'),
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('La chaîne de prière est publique. Votre sujet paraît sur le mur ci-dessous et les membres prient pour vous. Les sujets privés restent par e-mail, ils ne paraissent jamais ici.'),
                  style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  tr('Votre sujet de prière'),
                  style: const TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 5),
                TextField(
                  controller: _sujet,
                  maxLines: 4,
                  minLines: 3,
                  maxLength: 500,
                  decoration: InputDecoration(
                    hintText: tr('Écrivez votre sujet en quelques phrases courtes.'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Heure de prière souhaitée'),
                  style: const TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 5),
                DropdownButtonFormField<int>(
                  value: _heureRequete,
                  decoration: const InputDecoration(
                    border: OutlineInputBorder(),
                  ),
                  selectedItemBuilder: (context) => [
                    for (var h = 0; h < 24; h++)
                      Text(libelleCreneauCourt(h)),
                  ],
                  items: [
                    for (var h = 0; h < 24; h++)
                      DropdownMenuItem<int>(
                        value: h,
                        child: Text(
                          '${libelleCreneauCourt(h)}, ${tr('Veille de')} ${veilleChaineDeHeure(h).nom}',
                          // Lot 7, diagnostic 10 déc. 2026 :
                          // libellé long tronqué avec ellipsis.
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                  ],
                  onChanged: (h) {
                    if (h != null) setState(() => _heureRequete = h);
                  },
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Un cadran dédié à votre requête montrera cette heure à la communauté.'),
                  style: TextStyle(
                    fontSize: 12,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                if (membre != null) ...[
                  const SizedBox(height: 8),
                  Text(
                    '${tr('Publié sous votre nom :')} ${membre.name}',
                    style: TextStyle(
                      fontSize: 12,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _enCours ? null : _publierRequete,
                    child: Text(tr('Publier sur le mur')),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr("Requêtes d'intercession"),
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 4),
                if (s.requetes.isEmpty)
                  Text(
                    tr('Aucune requête publiée pour le moment.'),
                    style: TextStyle(
                      fontSize: 13.5,
                      color: CouleursTheme.doux(context),
                    ),
                  )
                else
                  for (final requete in s.requetes) _carteRequete(requete),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _carteRequete(RequeteChaine requete) {
    final s = widget.service;
    return Container(
      margin: const EdgeInsets.only(top: 11),
      padding: const EdgeInsets.all(13),
      decoration: BoxDecoration(
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              CircleAvatar(
                radius: 15,
                backgroundColor: PaletteNouvelle.bleuNuit,
                child: Text(
                  initialesDe(requete.nom),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    color: PaletteNouvelle.surSombre,
                  ),
                ),
              ),
              const SizedBox(width: 9),
              Expanded(
                child: Text(
                  requete.nom,
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 14.5,
                  ),
                ),
              ),
              Text(
                libelleCreneauCourt(requete.heure),
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.orTexte(context),
                ),
              ),
              if (requete.mienne || s.chaineEstAdmin)
                IconButton(
                  icon: const Icon(Icons.delete_outline, size: 20),
                  tooltip: tr('Retirer'),
                  onPressed: _enCours
                      ? null
                      : () => _confirmerRetraitRequete(requete),
                ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            requete.sujet,
            style: const TextStyle(fontSize: 14, height: 1.5),
          ),
          TextButton(
            onPressed: () => _ouvrirCadranRequete(requete),
            child: Text(tr('Voir le cadran dédié')),
          ),
        ],
      ),
    );
  }

  Widget _vueCarte() {
    final s = widget.service;
    final membre = s.membre;
    final mesHeures = s.mesHeures;
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 4, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        if (membre == null)
          Card(
            color: CouleursTheme.carte(context),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Text(
                tr('Connectez-vous pour voir votre carte.'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ),
          )
        else
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  PaletteNouvelle.bleuNuit,
                  Color(0xFF14305A),
                  Color(0xFF1D4076),
                ],
              ),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: PaletteNouvelle.surSombre.withValues(alpha: 0.55)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      width: 42,
                      height: 42,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        border: Border.all(color: PaletteNouvelle.surSombre, width: 2),
                      ),
                      alignment: Alignment.center,
                      child: const Text(
                        'CP',
                        style: TextStyle(
                          fontFamily: 'Cinzel',
                          fontWeight: FontWeight.w700,
                          fontSize: 16,
                          color: PaletteNouvelle.surSombre,
                        ),
                      ),
                    ),
                    const SizedBox(width: 11),
                    const Expanded(
                      child: Text(
                        'CONNEXION PROPHÉTIQUE',
                        style: TextStyle(
                          fontFamily: 'Cinzel',
                          fontSize: 13,
                          letterSpacing: 1,
                          color: Color(0xFFE9EEF6),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Text(
                  membre.name,
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w800,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 3),
                Text(
                  membre.matricule,
                  style: const TextStyle(
                    fontSize: 13.5,
                    color: PaletteNouvelle.surSombre,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 1,
                  ),
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: QrImageView(
                        data:
                            'https://connexionprophetique.com/verifier/${membre.matricule}',
                        size: 102,
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Text(
                        tr('Ce QR ouvre la page de vérification du membre sur connexionprophetique.com. Il confirme votre inscription à la chaîne de prière.'),
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: Color(0xFFC7D2E4),
                          height: 1.5,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Mes heures de veille'),
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 4),
                if (mesHeures.isEmpty)
                  Text(
                    tr("Vous n'êtes inscrit à aucune heure pour le moment. Choisissez un créneau dans le cadran."),
                    style: TextStyle(
                      fontSize: 13.5,
                      color: CouleursTheme.doux(context),
                    ),
                  )
                else
                  for (final h in mesHeures)
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 4),
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 15,
                            backgroundColor: PaletteNouvelle.bleuNuit,
                            child: Text(
                              '${h.toString().padLeft(2, '0')}h',
                              style: const TextStyle(
                                fontSize: 10,
                                fontWeight: FontWeight.w800,
                                color: PaletteNouvelle.surSombre,
                              ),
                            ),
                          ),
                          const SizedBox(width: 9),
                          Expanded(
                            child: Text(
                              '${libelleCreneau(h)}, ${tr('Veille de')} ${veilleChaineDeHeure(h).nom}',
                              style: const TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
              ],
            ),
          ),
        ),
        if (s.chaineEstAdmin) ...[
          const SizedBox(height: 12),
          Card(
            color: CouleursTheme.carte(context),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Administration'),
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    tr('La réinitialisation de la chaîne est réservée aux administrateurs de la structure. Elle n’apparaît pas dans la vue des membres.'),
                    style: TextStyle(
                      fontSize: 13,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: OutlinedButton(
                      onPressed: () =>
                          setState(() => _adminVisible = !_adminVisible),
                      child: Text(
                        _adminVisible
                            ? tr('Masquer la vue administrateur')
                            : tr('Afficher la vue administrateur'),
                      ),
                    ),
                  ),
                  if (_adminVisible) ...[
                    const SizedBox(height: 12),
                    Container(
                      padding: const EdgeInsets.all(13),
                      decoration: BoxDecoration(
                        border: Border.all(
                          color: const Color(0xFFB3261E),
                          style: BorderStyle.solid,
                        ),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            tr('Vue administrateur. La réinitialisation efface toutes les inscriptions et toutes les requêtes publiées.'),
                            style: TextStyle(
                              fontSize: 12.5,
                              color: CouleursTheme.doux(context),
                            ),
                          ),
                          const SizedBox(height: 10),
                          SizedBox(
                            width: double.infinity,
                            child: OutlinedButton(
                              onPressed: _enCours
                                  ? null
                                  : _confirmerReinitialisation,
                              style: OutlinedButton.styleFrom(
                                foregroundColor: const Color(0xFFB3261E),
                                side: const BorderSide(
                                  color: Color(0xFFB3261E),
                                ),
                              ),
                              child: Text(tr('Réinitialiser la chaîne')),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ],
      ],
    );
  }
}
