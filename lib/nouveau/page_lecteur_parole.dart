// Lecteur plein écran Parole vivante, tranche T13, 26 nov. 2026.
// Pochette décidée par Axel le 26 nov. à 10 h 32 : le monogramme
// CP de l'en-tête en grand, CP en or Cinzel centré sur le fond
// bleu nuit, fin anneau doré, sans tuile, sans carré, sans fond
// noir. Lecture réelle seulement, jamais de son synthétisé.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';

import 'etat_vide.dart';
import 'icones_exactes.dart';
import 'modeles_media.dart';
import 'modeles_parole.dart';
import 'page_parole.dart';
import 'palette.dart';
import 'service_parole.dart';
import '../i18n.dart';

class PageLecteurParole extends StatefulWidget {
  const PageLecteurParole({super.key, required this.service});
  final ServiceParoleVivante service;

  @override
  State<PageLecteurParole> createState() => _PageLecteurParoleState();
}

class _PageLecteurParoleState extends State<PageLecteurParole> {
  StreamSubscription<AudioParoleVivante?>? _pisteEcoute;
  StreamSubscription<bool>? _lectureEcoute;
  var _qualite = QualiteLectureMedia.economie;
  var _telechargementEnCours = false;

  ServiceParoleVivante get _service => widget.service;

  @override
  void initState() {
    super.initState();
    _pisteEcoute = _service.pisteCouranteStream.listen((_) {
      if (mounted) setState(() {});
    });
    _lectureEcoute = _service.enLecture.listen((_) {
      if (mounted) setState(() {});
    });
    _chargerQualite();
  }

  Future<void> _chargerQualite() async {
    final prefs = await SharedPreferences.getInstance();
    if (!mounted) return;
    setState(() => _qualite = QualiteLectureMedia.depuisCode(
        prefs.getString('media_qualite_lecture')));
  }

  Future<void> _definirQualite(QualiteLectureMedia qualite) async {
    setState(() => _qualite = qualite);
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('media_qualite_lecture', qualite.code);
  }

  @override
  void dispose() {
    _pisteEcoute?.cancel();
    _lectureEcoute?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final piste = _service.pisteCourante;
    if (piste == null) {
      return Scaffold(
        backgroundColor: PaletteNouvelle.bleuNuit,
        body: SafeArea(
          child: Column(
            children: [
              _bande(context),
              Expanded(
                child: Center(
                  child: Text(tr('Aucun audio en lecture.'),
                      style: TextStyle(color: Colors.white)),
                ),
              ),
            ],
          ),
        ),
      );
    }
    return Scaffold(
      backgroundColor: PaletteNouvelle.bleuNuit,
      body: SafeArea(
        child: Column(
          children: [
            _bande(context),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(24, 8, 24, 24),
                children: [
                  _pochette(piste),
                  const SizedBox(height: 24),
                  Text(
                    piste.titre,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.w800,
                        color: Colors.white,
                        height: 1.2),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    piste.orateur,
                    textAlign: TextAlign.center,
                    style: TextStyle(
                        fontSize: 14,
                        color: Colors.white.withValues(alpha: 0.75)),
                  ),
                  if (piste.description.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    Text(
                      piste.description,
                      textAlign: TextAlign.center,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 13,
                          color: Colors.white.withValues(alpha: 0.8)),
                    ),
                  ],
                  const SizedBox(height: 24),
                  _progression(),
                  const SizedBox(height: 24),
                  _commandes(piste),
                  const SizedBox(height: 24),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      IconButton(
                        tooltip: _service.estFavori(piste)
                            ? tr('Retirer des enregistrements')
                            : tr('Enregistrer'),
                        icon: _service.estFavori(piste)
                            ? const IconeMarquePagePlein(
                                taille: 26,
                                couleur: PaletteNouvelle.or,
                              )
                            : Icon(
                                LucideIcons.bookmark,
                                color: Colors.white.withValues(alpha: 0.8),
                                size: 26,
                              ),
                        onPressed: () async {
                          await _service.basculerFavori(piste);
                          if (mounted) setState(() {});
                        },
                      ),
                      IconButton(
                        icon: Icon(Icons.add_circle_outline,
                            color: Colors.white.withValues(alpha: 0.85),
                            size: 26),
                        onPressed: () async {
                          await feuilleAjoutPlaylistParole(
                              context, _service, piste);
                          if (mounted) setState(() {});
                        },
                      ),
                      IconButton(
                        icon: Icon(Icons.queue_music,
                            color: Colors.white.withValues(alpha: 0.85),
                            size: 26),
                        onPressed: () => _fileAttente(context),
                      ),
                      IconButton(
                        tooltip: tr('Partager sur Facebook'),
                        icon: Icon(Icons.facebook,
                            color: Colors.white.withValues(alpha: 0.85),
                            size: 26),
                        onPressed: () => launchUrl(Uri.parse(
                            adressePartageFacebook(piste.urlLecture ?? ''))),
                      ),
                    ],
                  ),
                  const SizedBox(height: 18),
                  Text(
                    tr('Qualité de lecture'),
                    textAlign: TextAlign.center,
                    style: TextStyle(
                        color: Colors.white.withValues(alpha: 0.8),
                        fontSize: 12,
                        fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 8),
                  Center(
                    child: SegmentedButton<QualiteLectureMedia>(
                      segments: [
                        for (final qualite in QualiteLectureMedia.values)
                          ButtonSegment(
                            value: qualite,
                            label: Text(tr(qualite.libelle)),
                          ),
                      ],
                      selected: {_qualite},
                      onSelectionChanged: (choix) =>
                          _definirQualite(choix.first),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    _qualite == QualiteLectureMedia.economie
                        ? tr(
                            'Économie : streaming léger pour les connexions faibles.')
                        : tr(
                            'Standard : lecture en continu du fichier de la structure.'),
                    textAlign: TextAlign.center,
                    style: TextStyle(
                        color: Colors.white.withValues(alpha: 0.7),
                        fontSize: 12),
                  ),
                  if (!piste.estLocal && piste.audioId != null) ...[
                    const SizedBox(height: 12),
                    Center(
                      child: OutlinedButton.icon(
                        onPressed: _telechargementEnCours
                            ? null
                            : () async {
                                if (_service.estTelecharge(piste)) {
                                  await _service.retirerTelechargement(piste);
                                } else {
                                  setState(() => _telechargementEnCours = true);
                                  try {
                                    await _service.telecharger(piste);
                                  } catch (_) {
                                    if (mounted) {
                                      ScaffoldMessenger.of(context)
                                          .showSnackBar(SnackBar(
                                              content: Text(tr(
                                                  'Téléchargement impossible.'))));
                                    }
                                  } finally {
                                    if (mounted) {
                                      setState(
                                          () => _telechargementEnCours = false);
                                    }
                                  }
                                }
                                if (mounted) setState(() {});
                              },
                        icon: Icon(_service.estTelecharge(piste)
                            ? Icons.download_done
                            : Icons.download),
                        label: Text(_service.estTelecharge(piste)
                            ? tr('Téléchargé, toucher pour retirer')
                            : tr('Télécharger pour écouter hors ligne')),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _bande(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 16, 8),
      child: Row(
        children: [
          IconButton(
            icon: const Icon(Icons.keyboard_arrow_down,
                color: Colors.white, size: 32),
            onPressed: () => Navigator.pop(context),
          ),
          Text(
            tr('En lecture'),
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.w700,
              color: Colors.white,
            ),
          ),
        ],
      ),
    );
  }

  Widget _pochette(AudioParoleVivante piste) {
    return Center(
      child: Container(
        width: 270,
        height: 270,
        decoration: BoxDecoration(
          color: PaletteNouvelle.bleuNuit,
          shape: BoxShape.circle,
          border: Border.all(
            color: PaletteNouvelle.surSombre.withValues(alpha: 0.55),
            width: 1.5,
          ),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.45),
              blurRadius: 28,
              offset: const Offset(0, 12),
            ),
          ],
        ),
        alignment: Alignment.center,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              'CP',
              style: TextStyle(
                fontFamily: 'Cinzel',
                fontSize: 64,
                fontWeight: FontWeight.w700,
                color: PaletteNouvelle.surSombre,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              piste.categorie.toUpperCase(),
              style: TextStyle(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                letterSpacing: 3,
                color: Colors.white.withValues(alpha: 0.65),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _progression() {
    return StreamBuilder<Duration>(
      stream: _service.position,
      initialData: Duration.zero,
      builder: (context, position) {
        final dureeConnue = _service.dureeConnue;
        final totale = dureeConnue ?? _service.dureeEstimee();
        final pos = position.data ?? Duration.zero;
        return Column(
          children: [
            SliderTheme(
              data: SliderTheme.of(context).copyWith(
                activeTrackColor: PaletteNouvelle.or,
                inactiveTrackColor: Colors.white.withValues(alpha: 0.2),
                thumbColor: PaletteNouvelle.or,
                overlayColor: PaletteNouvelle.or.withValues(alpha: 0.1),
                trackHeight: 4,
                thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 7),
              ),
              child: Slider(
                value: totale.inSeconds == 0
                    ? 0.0
                    : (pos.inSeconds / totale.inSeconds).clamp(0.0, 1.0),
                onChanged: (v) {
                  if (totale.inSeconds == 0) return;
                  _service.chercher(
                      Duration(seconds: (v * totale.inSeconds).round()));
                },
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(formaterDuree(pos),
                      style: TextStyle(
                          fontSize: 12,
                          color: Colors.white.withValues(alpha: 0.75))),
                  Text(
                      dureeConnue == null &&
                              _service.pisteCourante?.dureeTexte != null
                          ? _service.pisteCourante!.dureeTexte!
                          : '-${formaterDuree(totale - pos)}',
                      style: TextStyle(
                          fontSize: 12,
                          color: Colors.white.withValues(alpha: 0.75))),
                ],
              ),
            ),
          ],
        );
      },
    );
  }

  Widget _commandes(AudioParoleVivante piste) {
    return StreamBuilder<bool>(
      stream: _service.enLecture,
      initialData: false,
      builder: (context, lecture) {
        final enLecture = lecture.data ?? false;
        // Lot 7, diagnostic 10 déc. 2026 : commandes 280 px pour
        // 272 px à 320 px. Boutons plus petits sous 360 px.
        final etroit = MediaQuery.sizeOf(context).width < 360;
        return Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            TextButton(
              onPressed: () => _service.reculer15(),
              style: etroit
                  ? TextButton.styleFrom(
                      padding: EdgeInsets.zero,
                      minimumSize: const Size(40, 40),
                    )
                  : null,
              child: Text(tr('−15 s'),
                  style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: Colors.white.withValues(alpha: 0.85))),
            ),
            IconButton(
              icon: Icon(Icons.skip_previous,
                  color: Colors.white, size: etroit ? 30 : 36),
              onPressed: () => _service.precedent(),
            ),
            Container(
              width: etroit ? 60 : 72,
              height: etroit ? 60 : 72,
              decoration: const BoxDecoration(
                color: PaletteNouvelle.or,
                shape: BoxShape.circle,
              ),
              child: IconButton(
                icon: Icon(enLecture ? Icons.pause : Icons.play_arrow,
                    color: Colors.white, size: etroit ? 30 : 36),
                onPressed: () => _service.basculerLecture(),
              ),
            ),
            IconButton(
              icon: Icon(Icons.skip_next,
                  color: Colors.white, size: etroit ? 30 : 36),
              onPressed: () => _service.suivant(),
            ),
            TextButton(
              onPressed: () => _service.avancer15(),
              style: etroit
                  ? TextButton.styleFrom(
                      padding: EdgeInsets.zero,
                      minimumSize: const Size(40, 40),
                    )
                  : null,
              child: Text(tr('+15 s'),
                  style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: Colors.white.withValues(alpha: 0.85))),
            ),
          ],
        );
      },
    );
  }

  Future<void> _fileAttente(BuildContext context) async {
    final file = _service.fileAttente;
    final courante = _service.pisteCourante;
    await showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => Padding(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Container(
                width: 40,
                height: 4,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.2),
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
            const SizedBox(height: 12),
            Text(tr('File d’attente'),
                style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w800,
                    color: PaletteNouvelle.bleuNuit)),
            const SizedBox(height: 12),
            if (file.isEmpty)
              EtatVide(
                icone: Icon(Icons.queue_music,
                    // Lot 4, diagnostic 10 déc. 2026 : or vif
                    // sur blanc, 2,24 pour 1. Or foncé, 5,06
                    // pour 1. Feuille à fond blanc fixe.
                    color: PaletteNouvelle.orFonce,
                    size: 28),
                texte: tr('File d’attente vide.'),
              )
            else
              SizedBox(
                height: 300,
                child: ListView.builder(
                  itemCount: file.length,
                  itemBuilder: (_, index) {
                    final audio = file[index];
                    final actif = audio.id == courante?.id;
                    return ListTile(
                      contentPadding: EdgeInsets.zero,
                      leading: Icon(actif ? Icons.volume_up : Icons.music_note,
                          color: actif
                              // Lot 4, diagnostic 10 déc. 2026 :
                              // or vif sur blanc, 2,24 pour 1. Or
                              // foncé, 5,06 pour 1. Feuille à fond
                              // blanc fixe.
                              ? PaletteNouvelle.orFonce
                              : PaletteNouvelle.bleuNuit),
                      title: Text(audio.titre,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                              fontWeight:
                                  actif ? FontWeight.w800 : FontWeight.w600,
                              color: PaletteNouvelle.bleuNuit)),
                      subtitle: Text(
                          '${audio.orateur}${audio.dureeTexte == null ? '' : ' • ${audio.dureeTexte}'}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style:
                              const TextStyle(color: PaletteNouvelle.bleuNuit)),
                      onTap: () async {
                        await _service.jouer(audio, file: file);
                        if (ctx.mounted) Navigator.pop(ctx);
                      },
                    );
                  },
                ),
              ),
          ],
        ),
      ),
    );
  }
}
