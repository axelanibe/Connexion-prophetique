// Page Parole vivante, tranche T13, 26 nov. 2026.
// Plein écran comme Connexion : ni en-tête de l'application ni
// barre du bas, la coquille les masque sur cette destination.
// Bande propre avec retour à gauche et titre, trois onglets
// internes Écouter, Explorer, Playlists, mini-lecteur flottant
// au-dessus des onglets, lecteur plein écran par toucher sur le
// mini-lecteur. Le catalogue de la plateforme part vide : les
// titres, orateurs et durées du prototype sont inventés, modèle
// seulement, jamais repris comme contenu réel. Quitter la page
// arrête la lecture, comme dans la maquette.
import 'dart:async';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'icones_exactes.dart';
import 'modeles_media.dart';
import 'modeles_parole.dart';
import 'page_lecteur_parole.dart';
import 'palette.dart';
import 'service_parole.dart';
import 'veille_reseau.dart';
import 'grille.dart';
import 'smart.dart' show RetourEcrit;

enum _OngletParole { ecouter, explorer, playlists }

/// Feuille « Ajouter à une playlist » : les playlists
/// personnelles seulement, les sélections de la structure ne
/// s'éditent pas par les membres. La coche dit si l'audio y est
/// déjà, un toucher l'ajoute ou le retire.
Future<void> feuilleAjoutPlaylistParole(
  BuildContext context,
  ServiceParoleVivante service,
  AudioParoleVivante audio,
) async {
  await showModalBottomSheet<void>(
    context: context,
    backgroundColor: CouleursTheme.carte(context),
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
                color: CouleursTheme.ligne(ctx),
                borderRadius: BorderRadius.circular(2),
              ),
            ),
          ),
          const SizedBox(height: 12),
          Text(
            '${audio.titre} — ${audio.orateur}',
            style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(ctx)),
          ),
          const SizedBox(height: 12),
          for (final playlist in service.playlists)
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.library_music,
                    color: PaletteNouvelle.orLogo, size: 20),
              ),
              title: Text(playlist.titre,
                  style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(ctx))),
              subtitle: Text(
                  '${playlist.audioIds.length} titre${playlist.audioIds.length > 1 ? 's' : ''}'),
              trailing: playlist.audioIds.contains(audio.id)
                  ? Container(
                      width: 24,
                      height: 24,
                      decoration: const BoxDecoration(
                        color: PaletteNouvelle.or,
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(Icons.check,
                          color: PaletteNouvelle.bleuNuit, size: 14),
                    )
                  : Container(
                      width: 24,
                      height: 24,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        border: Border.all(
                            color: CouleursTheme.ligne(ctx), width: 2),
                      ),
                    ),
              onTap: () async {
                await service.basculerDansPlaylist(playlist, audio);
                if (ctx.mounted) Navigator.pop(ctx);
              },
            ),
          ListTile(
            contentPadding: EdgeInsets.zero,
            leading: Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: PaletteNouvelle.or,
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.add,
                  color: PaletteNouvelle.bleuNuit, size: 20),
            ),
            title: Text(tr('Nouvelle playlist'),
                style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(ctx))),
            onTap: () {
              Navigator.pop(ctx);
              feuilleCreerPlaylistParole(context, service,
                  premierAudioId: audio.id);
            },
          ),
        ],
      ),
    ),
  );
}

/// Feuille « Nouvelle playlist » : nom obligatoire, description
/// facultative. L'audio qui l'a ouverte y est déjà ajouté.
Future<void> feuilleCreerPlaylistParole(
  BuildContext context,
  ServiceParoleVivante service, {
  String? premierAudioId,
}) async {
  var nom = '';
  var description = '';
  var erreur = '';
  final ok = await showModalBottomSheet<bool>(
    context: context,
    isScrollControlled: true,
    backgroundColor: CouleursTheme.carte(context),
    shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
    builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
      return Padding(
        padding: EdgeInsets.fromLTRB(
            16, 16, 16, MediaQuery.of(ctx).viewInsets.bottom + 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(tr('Nouvelle playlist'),
                style: TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(ctx))),
            const SizedBox(height: 4),
            Text(tr('Organisez vos enseignements et chants favoris.'),
                style: TextStyle(fontSize: 12, color: CouleursTheme.doux(ctx))),
            const SizedBox(height: 12),
            TextFormField(
              style: TextStyle(color: CouleursTheme.encre(ctx)),
              decoration: InputDecoration(
                labelText: tr('Nom'),
                labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                filled: true,
                fillColor: CouleursTheme.carte(ctx),
                border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none),
              ),
              onChanged: (v) => nom = v,
            ),
            const SizedBox(height: 12),
            TextFormField(
              style: TextStyle(color: CouleursTheme.encre(ctx)),
              decoration: InputDecoration(
                labelText: tr('Description'),
                labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                filled: true,
                fillColor: CouleursTheme.carte(ctx),
                border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none),
              ),
              onChanged: (v) => description = v,
            ),
            if (erreur.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 12),
                child: Text(erreur,
                    style: TextStyle(
                        color: CouleursTheme.estSombre(ctx)
                            ? const Color(0xFFE57373)
                            : const Color(0xFFB3261E))),
              ),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: FilledButton(
                onPressed: () async {
                  if (nom.trim().isEmpty) {
                    setS(() => erreur = tr('Veuillez entrer un nom.'));
                    return;
                  }
                  await service.creerPlaylist(nom.trim(),
                      description: description.trim(),
                      premierAudioId: premierAudioId);
                  if (ctx.mounted) Navigator.pop(ctx, true);
                },
                child: Text(tr('Créer')),
              ),
            ),
          ],
        ),
      );
    }),
  );
  if (ok == true && context.mounted) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('${tr('Playlist')} « $nom » ${tr('créée.')}')),
    );
  }
}

class PageParoleVivante extends StatefulWidget {
  const PageParoleVivante({
    super.key,
    required this.service,
    this.onRetour,
    this.onChoisirFichiers,
    this.embarque = false,
  });
  final ServiceParoleVivante service;

  /// Retour vers l'accueil, fourni par la racine.
  final VoidCallback? onRetour;

  /// Choix de fichiers audio, injecté en test ; par défaut le
  /// sélecteur du téléphone, MP3, M4A, WAV, OGG, AAC et WEBM.
  final Future<List<FichierAudioChoisi>?> Function()? onChoisirFichiers;

  /// Intégrée à la rubrique Parole Vivante de Média Chrétien.
  final bool embarque;

  @override
  State<PageParoleVivante> createState() => _PageParoleVivanteState();
}

class _PageParoleVivanteState extends State<PageParoleVivante> {
  final _recherche = TextEditingController();
  var _onglet = _OngletParole.ecouter;
  var _filtre = FiltreParole.tous;
  var _requete = '';
  String? _orateurOuvert;
  var _detailFavoris = false;
  PlaylistParole? _detailPlaylist;
  SelectionAudio? _detailSelection;
  var _catalogueTelechargementsOuvert = false;
  var _chargement = true;
  String? _erreur;
  StreamSubscription<AudioParoleVivante?>? _pisteEcoute;
  StreamSubscription<bool>? _lectureEcoute;

  ServiceParoleVivante get _service => widget.service;

  @override
  void initState() {
    super.initState();
    VeilleReseau.partage.ajouterReprise(_recharger);
    _pisteEcoute = _service.pisteCouranteStream.listen((_) {
      if (mounted) setState(() {});
    });
    _lectureEcoute = _service.enLecture.listen((_) {
      if (mounted) setState(() {});
    });
    _charger();
  }

  @override
  void dispose() {
    VeilleReseau.partage.retirerReprise(_recharger);
    _pisteEcoute?.cancel();
    _lectureEcoute?.cancel();
    _recherche.dispose();
    // Quitter la page arrête la lecture, comme dans la maquette :
    // aucun audio ne joue sans lecteur visible.
    unawaited(_service.arreter());
    super.dispose();
  }

  Future<void> _recharger() => _charger(silencieux: true);

  Future<void> _charger({bool silencieux = false}) async {
    if (!silencieux) {
      setState(() {
        _chargement = true;
        _erreur = null;
      });
    }
    try {
      await _service.charger();
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _erreur = _service.aEchoue ? tr('Catalogue indisponible.') : null;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _erreur = tr('Catalogue indisponible.');
      });
    }
  }

  void _dire(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  void _allerExplorer(FiltreParole filtre) {
    setState(() {
      _onglet = _OngletParole.explorer;
      _filtre = filtre;
      _orateurOuvert = null;
    });
  }

  void _fermerDetail() {
    setState(() {
      _detailFavoris = false;
      _detailPlaylist = null;
      _detailSelection = null;
    });
  }

  Future<void> _jouer(
      AudioParoleVivante audio, List<AudioParoleVivante> file) async {
    final ok = await _service.jouer(audio, file: file);
    if (!ok && mounted) _dire(tr('Lecture impossible. Vérifiez la connexion.'));
  }

  Future<void> _importer() async {
    final fichiers = widget.onChoisirFichiers != null
        ? await widget.onChoisirFichiers!()
        : await _choisirFichiers();
    if (fichiers == null || fichiers.isEmpty) return;
    var ajoutes = 0;
    for (final fichier in fichiers) {
      try {
        await _service.importerFichier(fichier);
        ajoutes++;
      } catch (_) {}
    }
    if (!mounted) return;
    setState(() {});
    _dire(ajoutes > 0
        ? '$ajoutes fichier${ajoutes > 1 ? 's' : ''} audio importé${ajoutes > 1 ? 's' : ''}.'
        : tr('Aucun fichier audio valide sélectionné.'));
  }

  Future<List<FichierAudioChoisi>?> _choisirFichiers() async {
    final choix = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: kExtensionsAudio,
      withData: true,
      allowMultiple: true,
    );
    final fichiers = choix?.files;
    if (fichiers == null) return null;
    final sortis = <FichierAudioChoisi>[];
    for (final f in fichiers) {
      final octets = f.bytes;
      if (octets == null || octets.isEmpty) continue;
      final extension =
          f.extension?.toLowerCase() ?? f.name.split('.').last.toLowerCase();
      if (!kExtensionsAudio.contains(extension)) continue;
      sortis.add(FichierAudioChoisi(
          octets: octets, nom: f.name, extension: extension));
    }
    return sortis;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      body: SafeArea(
        child: Column(
          children: [
            if (!widget.embarque) _bande(),
            Expanded(
              child: _chargement
                  ? const Center(child: CircularProgressIndicator())
                  : _contenuOnglet(),
            ),
            _miniLecteur(),
            _barreOnglets(),
          ],
        ),
      ),
    );
  }

  Widget _bande() {
    return Container(
      color: CouleursTheme.fond(context),
      padding: const EdgeInsets.fromLTRB(8, 12, 16, 8),
      child: Row(
        children: [
          if (widget.onRetour != null) RetourEcrit(onRetour: widget.onRetour!),
          Text(
            tr('Parole vivante'),
            style: TextStyle(
              fontFamily: 'Cinzel',
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
        ],
      ),
    );
  }

  Widget _contenuOnglet() {
    if (_erreur != null && _service.audios.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(tr('Catalogue indisponible.'),
                  style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context))),
              const SizedBox(height: 8),
              FilledButton(
                onPressed: _charger,
                child: Text(tr('Réessayer')),
              ),
            ],
          ),
        ),
      );
    }
    return switch (_onglet) {
      _OngletParole.ecouter => _vueEcouter(),
      _OngletParole.explorer => _vueExplorer(),
      _OngletParole.playlists => _vuePlaylists(),
    };
  }

  // ── Onglet Écouter ──────────────────────────────────────────

  Widget _vueEcouter() {
    final audios = _service.audios;
    final recents = audiosRecents(audios, 5);
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
      children: [
        if (_service.estAdminGeneral)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Align(
              alignment: Alignment.centerRight,
              child: FilledButton.icon(
                icon: const Icon(Icons.add, size: 18),
                label: Text(tr('Publier un audio')),
                onPressed: () => _feuilleAudio(),
              ),
            ),
          ),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(tr('À la une'),
                style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context))),
            Text(tr('Sélections'),
                style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    // Lot 5, diagnostic 10 déc. 2026 : or du
                    // thème, or foncé en clair, or vif en sombre.
                    color: CouleursTheme.orTexte(context))),
          ],
        ),
        const SizedBox(height: 12),
        if (audios.isEmpty)
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Text(
              tr('Aucun audio pour l’instant. La structure publiera ici ses enseignements, podcasts et musiques.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
            ),
          )
        else
          SizedBox(
            height: 168,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: recents.length > 3 ? 3 : recents.length,
              separatorBuilder: (_, __) => const SizedBox(width: 12),
              itemBuilder: (context, index) =>
                  _carteALaUne(recents[index], recents),
            ),
          ),
        const SizedBox(height: 24),
        Text(tr('Découvrir'),
            style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context))),
        const SizedBox(height: 12),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: Grille.tuile,
            crossAxisSpacing: Grille.tuile,
            mainAxisExtent: 112,
          ),
          itemCount: 4,
          itemBuilder: (context, index) => switch (index) {
            0 => _tuileDecouvrir(
                Icons.headphones_outlined,
                tr('Enseignements'),
                '${audios.where((a) => a.categorie == 'Enseignement').length} audios',
                () => _allerExplorer(FiltreParole.enseignement),
              ),
            1 => _tuileDecouvrir(
                Icons.mic_outlined,
                tr('Podcasts'),
                '${audios.where((a) => a.categorie == 'Podcast').length} audios',
                () => _allerExplorer(FiltreParole.podcast),
              ),
            2 => _tuileDecouvrir(
                Icons.music_note_outlined,
                tr('Musique'),
                '${audios.where((a) => a.categorie == 'Musique').length} audios',
                () => _allerExplorer(FiltreParole.musique),
              ),
            _ => _tuileDecouvrir(
                Icons.people_outlined,
                tr('Orateurs'),
                '${orateursAudios(audios).length} orateur${orateursAudios(audios).length > 1 ? 's' : ''}',
                () => _allerExplorer(FiltreParole.orateurs),
              ),
          },
        ),
        const SizedBox(height: 24),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(tr('Ajouts récents'),
                style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context))),
            TextButton(
              onPressed: () => _allerExplorer(FiltreParole.tous),
              child: Text(tr('Tout voir'),
                  style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.orTexte(context))),
            ),
          ],
        ),
        const SizedBox(height: 8),
        if (recents.isEmpty)
          Text(tr('Aucun ajout récent.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.doux(context)))
        else
          for (final audio in recents)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _carteAudio(audio, recents),
            ),
      ],
    );
  }

  Widget _carteALaUne(AudioParoleVivante audio, List<AudioParoleVivante> file) {
    return GestureDetector(
      onTap: () => _jouer(audio, file),
      child: Container(
        width: 265,
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: PaletteNouvelle.bleuNuit,
          borderRadius: BorderRadius.circular(24),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: PaletteNouvelle.or,
                borderRadius: BorderRadius.circular(999),
              ),
              child: Text(
                audio.categorie.toUpperCase(),
                style: const TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w800,
                    color: PaletteNouvelle.bleuNuit),
              ),
            ),
            const SizedBox(height: 12),
            Text(
              audio.titre,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w800,
                  color: Colors.white,
                  height: 1.2),
            ),
            const SizedBox(height: 4),
            Text(
              '${audio.orateur}${audio.dureeTexte == null ? '' : ' • ${audio.dureeTexte}'}',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  fontSize: 12, color: Colors.white.withValues(alpha: 0.75)),
            ),
            const Spacer(),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Flexible(
                  child: Text(tr('Écouter maintenant'),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: PaletteNouvelle.or)),
                ),
                const SizedBox(width: 8),
                Container(
                  width: 32,
                  height: 32,
                  decoration: const BoxDecoration(
                    color: PaletteNouvelle.or,
                    shape: BoxShape.circle,
                  ),
                  child: const Icon(Icons.play_arrow,
                      color: PaletteNouvelle.bleuNuit, size: 18),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _tuileDecouvrir(
      IconData icone, String titre, String compte, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: PaletteNouvelle.bleuNuit,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Container(
              width: 36,
              height: 36,
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: 0.1),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Icon(icone, color: PaletteNouvelle.or, size: 20),
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(titre,
                    style: const TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: Colors.white)),
                Text(compte,
                    style: TextStyle(
                        fontSize: 11,
                        color: Colors.white.withValues(alpha: 0.6))),
              ],
            ),
          ],
        ),
      ),
    );
  }

  // ── Onglet Explorer ─────────────────────────────────────────

  Widget _vueExplorer() {
    final tous = _service.tousLesAudios;
    final orateur = _orateurOuvert;
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 4, 20, 12),
          child: Column(
            children: [
              TextField(
                controller: _recherche,
                style: TextStyle(color: CouleursTheme.encre(context)),
                onChanged: (v) => setState(() => _requete = v),
                decoration: InputDecoration(
                  hintText: tr('Rechercher un titre, un orateur, un thème…'),
                  prefixIcon:
                      Icon(Icons.search, color: CouleursTheme.doux(context)),
                  suffixIcon: _requete.isEmpty
                      ? null
                      : IconButton(
                          icon: Icon(Icons.close,
                              color: CouleursTheme.doux(context)),
                          onPressed: () {
                            _recherche.clear();
                            setState(() => _requete = '');
                          },
                        ),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                  border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide.none),
                ),
              ),
              const SizedBox(height: 12),
              SizedBox(
                height: 32,
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  children: [
                    for (final filtre in FiltreParole.values)
                      Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: ChoiceChip(
                          label: Text(tr(filtre.libelle)),
                          selected: _filtre == filtre && orateur == null,
                          selectedColor: PaletteNouvelle.or,
                          backgroundColor: CouleursTheme.carte(context),
                          labelStyle: TextStyle(
                            fontSize: 12,
                            fontWeight: _filtre == filtre && orateur == null
                                ? FontWeight.w700
                                : FontWeight.w600,
                            color: _filtre == filtre && orateur == null
                                ? PaletteNouvelle.bleuNuit
                                : CouleursTheme.doux(context),
                          ),
                          onSelected: (_) => setState(() {
                            _filtre = filtre;
                            _orateurOuvert = null;
                          }),
                        ),
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: orateur != null
              ? _ficheOrateur(orateur)
              : _filtre == FiltreParole.orateurs
                  ? _grilleOrateurs()
                  : _listeExplorer(tous),
        ),
      ],
    );
  }

  Widget _listeExplorer(List<AudioParoleVivante> tous) {
    final filtres = filtrerAudios(tous, requete: _requete, filtre: _filtre);
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              _filtre == FiltreParole.tous
                  ? tr('Catalogue complet')
                  : tr(_filtre.libelle),
              style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.doux(context)),
            ),
            Text(
                '${filtres.length} ${tr(filtres.length > 1 ? 'titres' : 'titre')}',
                style: TextStyle(
                    fontSize: 12, color: CouleursTheme.doux(context))),
          ],
        ),
        const SizedBox(height: 12),
        if (filtres.isEmpty)
          Padding(
            padding: EdgeInsets.only(top: 32),
            child: Center(
              child: Column(
                children: [
                  Text(tr('Aucun audio trouvé'),
                      style: TextStyle(
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context))),
                  SizedBox(height: 4),
                  Text(tr('Modifiez votre recherche ou changez de filtre.'),
                      style: TextStyle(
                          fontSize: 12, color: CouleursTheme.doux(context))),
                ],
              ),
            ),
          )
        else
          for (final audio in filtres)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _carteAudio(audio, filtres),
            ),
      ],
    );
  }

  Widget _grilleOrateurs() {
    final orateurs = orateursAudios(_service.audios);
    if (orateurs.isEmpty) {
      return Center(
        child: Text(tr('Aucun orateur pour l’instant.'),
            style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context))),
      );
    }
    final entrees = orateurs.entries.toList();
    return GridView.builder(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisSpacing: Grille.tuile,
        crossAxisSpacing: Grille.tuile,
        mainAxisExtent: 180,
      ),
      itemCount: entrees.length,
      itemBuilder: (context, index) =>
          _carteOrateur(entrees[index].key, entrees[index].value),
    );
  }

  Widget _carteOrateur(String nom, int nombre) {
    final initiales = nom
        .split(' ')
        .where((m) => m.isNotEmpty)
        .map((m) => m[0])
        .take(2)
        .join();
    return GestureDetector(
      onTap: () => setState(() => _orateurOuvert = nom),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(24),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                shape: BoxShape.circle,
                border: Border.all(color: PaletteNouvelle.or, width: 2),
              ),
              alignment: Alignment.center,
              child: Text(initiales,
                  style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                      color: Colors.white)),
            ),
            const SizedBox(height: 12),
            Text(nom,
                textAlign: TextAlign.center,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context))),
            const SizedBox(height: 4),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(999),
              ),
              child: Text('$nombre audio${nombre > 1 ? 's' : ''}',
                  style: TextStyle(
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context))),
            ),
          ],
        ),
      ),
    );
  }

  Widget _ficheOrateur(String nom) {
    final audios = audiosOrateur(_service.audios, nom);
    final initiales = nom
        .split(' ')
        .where((m) => m.isNotEmpty)
        .map((m) => m[0])
        .take(2)
        .join();
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton(
            onPressed: () => setState(() => _orateurOuvert = null),
            child: Text(tr('Tous les orateurs')),
            style: TextButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context)),
          ),
        ),
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: PaletteNouvelle.bleuNuit,
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: 64,
                    height: 64,
                    decoration: const BoxDecoration(
                      color: PaletteNouvelle.or,
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Text(initiales,
                        style: const TextStyle(
                            fontSize: 20,
                            fontWeight: FontWeight.w800,
                            color: PaletteNouvelle.bleuNuit)),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('ORATEUR',
                            style: TextStyle(
                                fontSize: 10,
                                fontWeight: FontWeight.w800,
                                color: PaletteNouvelle.or)),
                        Text(nom,
                            style: const TextStyle(
                                fontSize: 20,
                                fontWeight: FontWeight.w800,
                                color: Colors.white)),
                        Text(
                            '${audios.length} enseignement${audios.length > 1 ? 's' : ''} disponible${audios.length > 1 ? 's' : ''}',
                            style: TextStyle(
                                fontSize: 12,
                                color: Colors.white.withValues(alpha: 0.7))),
                      ],
                    ),
                  ),
                ],
              ),
              if (audios.isNotEmpty) ...[
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  height: 44,
                  child: FilledButton.icon(
                    style: FilledButton.styleFrom(
                        backgroundColor: PaletteNouvelle.or),
                    icon: const Icon(Icons.play_arrow,
                        color: PaletteNouvelle.bleuNuit),
                    label: Text(tr('Tout écouter'),
                        style: TextStyle(
                            fontWeight: FontWeight.w800,
                            color: PaletteNouvelle.bleuNuit)),
                    onPressed: () => _jouer(audios.first, audios),
                  ),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 16),
        Text(tr('Ses messages & audios'),
            style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context))),
        const SizedBox(height: 8),
        for (final audio in audios)
          Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: _carteAudio(audio, audios),
          ),
      ],
    );
  }

  // ── Onglet Playlists ────────────────────────────────────────

  Widget _vuePlaylists() {
    if (_detailFavoris || _detailPlaylist != null || _detailSelection != null) {
      return _vueDetailPlaylist();
    }
    final favoris = _service.favoris;
    final telecharges = _service.telecharges;
    final tailleTelecharges =
        telecharges.fold<int>(0, (s, a) => s + (a.tailleOctets ?? 0));
    final locaux = _service.locaux;
    final personnelles = _service.playlists;
    final selections = _service.selections;
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(tr('Ma Bibliothèque'),
                style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.orTexte(context))),
            if (_service.estAdminGeneral)
              TextButton(
                onPressed: () => _feuilleSelection(),
                child: Text(tr('Nouvelle sélection'),
                    style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context))),
              ),
          ],
        ),
        const SizedBox(height: 8),
        GestureDetector(
          onTap: () => setState(() => _detailFavoris = true),
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              borderRadius: BorderRadius.circular(24),
            ),
            child: Row(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: PaletteNouvelle.bleuNuit,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: const Icon(Icons.favorite,
                      color: PaletteNouvelle.or, size: 28),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(tr('COLLECTION PERSONNELLE'),
                          style: TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.orTexte(context))),
                      Text(tr('Favoris & Coups de cœur'),
                          style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.encre(context))),
                      Text(
                          '${favoris.length} titre${favoris.length > 1 ? 's' : ''} enregistré${favoris.length > 1 ? 's' : ''}',
                          style: TextStyle(
                              fontSize: 12,
                              color: CouleursTheme.doux(context))),
                    ],
                  ),
                ),
                Icon(Icons.chevron_right, color: CouleursTheme.doux(context)),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        _blocTelechargements(telecharges, tailleTelecharges),
        const SizedBox(height: 16),
        _blocLocaux(locaux),
        const SizedBox(height: 24),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(tr('Mes playlists'),
                style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context))),
            Text(
                '${personnelles.length} playlist${personnelles.length > 1 ? 's' : ''}',
                style: TextStyle(
                    fontSize: 12, color: CouleursTheme.doux(context))),
          ],
        ),
        const SizedBox(height: 12),
        if (personnelles.isEmpty)
          Text(tr('Aucune playlist. Créez-en une avec le bouton Nouvelle.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.doux(context)))
        else
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              mainAxisSpacing: Grille.tuile,
              crossAxisSpacing: Grille.tuile,
              mainAxisExtent: 140,
            ),
            itemCount: personnelles.length,
            itemBuilder: (context, index) =>
                _cartePlaylistPersonnelle(personnelles[index]),
          ),
        const SizedBox(height: 24),
        Text(tr('Sélections Connexion Prophétique'),
            style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context))),
        const SizedBox(height: 12),
        if (selections.isEmpty)
          Text(tr('Aucune sélection pour l’instant.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.doux(context)))
        else
          for (final selection in selections)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _carteSelection(selection),
            ),
      ],
    );
  }

  Widget _blocTelechargements(
      List<AudioParoleVivante> telecharges, int tailleOctets) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.download,
                    color: PaletteNouvelle.or, size: 18),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(tr('Téléchargements hors ligne'),
                        style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context))),
                    Text(
                        '${telecharges.length} audio${telecharges.length > 1 ? 's' : ''} hors ligne • ${formaterTailleMo(tailleOctets)}',
                        style: TextStyle(
                            fontSize: 11, color: CouleursTheme.doux(context))),
                  ],
                ),
              ),
              TextButton(
                onPressed: () => setState(() =>
                    _catalogueTelechargementsOuvert =
                        !_catalogueTelechargementsOuvert),
                child: Text(_catalogueTelechargementsOuvert
                    ? tr('Fermer')
                    : tr('Gérer')),
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (telecharges.isEmpty)
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                  tr('Aucun audio enregistré hors ligne pour l’instant.'),
                  style: TextStyle(
                      fontSize: 12, color: CouleursTheme.doux(context))),
            )
          else
            for (final audio in telecharges) _ligneTelechargee(audio),
          if (_catalogueTelechargementsOuvert) ...[
            const Divider(height: 24),
            Align(
              alignment: Alignment.centerLeft,
              child: Text(tr('CATALOGUE DE LA PLATEFORME'),
                  style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.doux(context))),
            ),
            const SizedBox(height: 8),
            if (_service.audios.isEmpty)
              Text(tr('Aucun audio à télécharger.'),
                  style: TextStyle(
                      fontSize: 12, color: CouleursTheme.doux(context)))
            else
              for (final audio in _service.audios)
                _ligneCatalogueTelechargement(audio),
          ],
        ],
      ),
    );
  }

  Widget _ligneTelechargee(AudioParoleVivante audio) {
    return GestureDetector(
      onTap: () => _jouer(audio, _service.telecharges),
      child: Container(
        padding: const EdgeInsets.all(10),
        margin: const EdgeInsets.only(bottom: 8),
        decoration: BoxDecoration(
          color: CouleursTheme.pastille(context),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: PaletteNouvelle.bleuNuit,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(tr('HORS LIGNE'),
                            style: TextStyle(
                                fontSize: 9,
                                fontWeight: FontWeight.w800,
                                color: PaletteNouvelle.or)),
                      ),
                      const SizedBox(width: 6),
                      Text(
                          '${audio.tailleOctets == null ? '' : '${formaterTailleMo(audio.tailleOctets!)} • '}${audio.dureeTexte ?? ''}',
                          style: TextStyle(
                              fontSize: 10,
                              color: CouleursTheme.doux(context))),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(audio.titre,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context))),
                  Text(audio.orateur,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 11, color: CouleursTheme.doux(context))),
                ],
              ),
            ),
            IconButton(
              icon: Icon(Icons.delete_outline,
                  color: CouleursTheme.doux(context)),
              onPressed: () async {
                await _service.retirerTelechargement(audio);
                if (mounted) setState(() {});
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _ligneCatalogueTelechargement(AudioParoleVivante audio) {
    final deja = _service.estTelecharge(audio);
    return Container(
      padding: const EdgeInsets.all(10),
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: CouleursTheme.pastille(context).withValues(alpha: 0.7),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(audio.titre,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context))),
                Text(audio.orateur,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 10, color: CouleursTheme.doux(context))),
              ],
            ),
          ),
          if (deja)
            TextButton(
              onPressed: () async {
                await _service.retirerTelechargement(audio);
                if (mounted) setState(() {});
              },
              child: Text(tr('Supprimer')),
            )
          else if (!audio.aUnSon)
            Text(tr('Sans fichier'),
                style:
                    TextStyle(fontSize: 11, color: CouleursTheme.doux(context)))
          else
            FilledButton.icon(
              style:
                  FilledButton.styleFrom(backgroundColor: PaletteNouvelle.or),
              icon: const Icon(Icons.download,
                  color: PaletteNouvelle.bleuNuit, size: 14),
              label: Text(tr('Télécharger'),
                  style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w800,
                      color: PaletteNouvelle.bleuNuit)),
              onPressed: () async {
                try {
                  await _service.telecharger(audio);
                  if (mounted) {
                    setState(() {});
                    _dire('« ${audio.titre} » disponible hors ligne.');
                  }
                } catch (_) {
                  if (mounted) _dire(tr('Téléchargement impossible.'));
                }
              },
            ),
        ],
      ),
    );
  }

  Widget _blocLocaux(List<AudioParoleVivante> locaux) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(24),
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Icon(Icons.smartphone,
                    color: PaletteNouvelle.or, size: 18),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(tr('Sur mon appareil'),
                        style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context))),
                    Text('MP3, M4A, WAV, OGG',
                        style: TextStyle(
                            fontSize: 11, color: CouleursTheme.doux(context))),
                  ],
                ),
              ),
              FilledButton.icon(
                style:
                    FilledButton.styleFrom(backgroundColor: PaletteNouvelle.or),
                icon: const Icon(Icons.folder_open,
                    color: PaletteNouvelle.bleuNuit, size: 14),
                label: Text(tr('Importer un audio'),
                    style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        color: PaletteNouvelle.bleuNuit)),
                onPressed: _importer,
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (locaux.isEmpty)
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                  tr(
                      'Aucun fichier local importé. Sélectionnez un audio depuis votre téléphone pour l’écouter ou l’ajouter à une playlist.'),
                  style: TextStyle(
                      fontSize: 12, color: CouleursTheme.doux(context))),
            )
          else
            for (final audio in locaux) _ligneLocale(audio),
        ],
      ),
    );
  }

  Widget _ligneLocale(AudioParoleVivante audio) {
    return GestureDetector(
      onTap: () => _jouer(audio, _service.locaux),
      child: Container(
        padding: const EdgeInsets.all(10),
        margin: const EdgeInsets.only(bottom: 8),
        decoration: BoxDecoration(
          color: CouleursTheme.pastille(context),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: PaletteNouvelle.bleuNuit,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(tr('FICHIER LOCAL'),
                            style: TextStyle(
                                fontSize: 9,
                                fontWeight: FontWeight.w800,
                                color: PaletteNouvelle.or)),
                      ),
                      const SizedBox(width: 6),
                      Text(
                          '${audio.tailleOctets == null ? '' : '${formaterTailleMo(audio.tailleOctets!)} • '}${audio.dureeTexte ?? ''}',
                          style: TextStyle(
                              fontSize: 10,
                              color: CouleursTheme.doux(context))),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(audio.titre,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context))),
                ],
              ),
            ),
            IconButton(
              icon:
                  Icon(Icons.playlist_add, color: CouleursTheme.encre(context)),
              onPressed: () async {
                await feuilleAjoutPlaylistParole(context, _service, audio);
                if (mounted) setState(() {});
              },
            ),
            IconButton(
              icon: Icon(Icons.delete_outline,
                  color: CouleursTheme.doux(context)),
              onPressed: () async {
                await _service.retirerLocal(audio);
                if (mounted) setState(() {});
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _cartePlaylistPersonnelle(PlaylistParole playlist) {
    return GestureDetector(
      onTap: () => setState(() => _detailPlaylist = playlist),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(24),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(12),
              ),
              child: const Icon(Icons.library_music,
                  color: PaletteNouvelle.or, size: 20),
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(playlist.titre,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context))),
                Text(
                    '${playlist.audioIds.length} titre${playlist.audioIds.length > 1 ? 's' : ''}',
                    style: TextStyle(
                        fontSize: 11, color: CouleursTheme.doux(context))),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _carteSelection(SelectionAudio selection) {
    final nombre = selection.audioIds.length;
    return GestureDetector(
      onTap: () => setState(() => _detailSelection = selection),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(16),
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(12),
              ),
              child:
                  const Icon(Icons.album, color: PaletteNouvelle.or, size: 24),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(selection.titre,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.encre(context))),
                  Text(selection.description,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          fontSize: 12, color: CouleursTheme.doux(context))),
                ],
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(999),
              ),
              child: Text('$nombre',
                  style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context))),
            ),
          ],
        ),
      ),
    );
  }

  Widget _vueDetailPlaylist() {
    final favoris = _detailFavoris;
    final playlist = _detailPlaylist;
    final selection = _detailSelection;
    final titre = favoris
        ? tr('Favoris & Coups de cœur')
        : playlist?.titre ?? selection?.titre ?? '';
    final description = favoris
        ? tr('Tous vos enseignements et chants aimés')
        : playlist?.description ?? selection?.description ?? '';
    final audios = favoris
        ? _service.favoris
        : playlist != null
            ? playlist.audios(_service.tousLesAudios)
            : selection != null
                ? selection.audios(_service.audios)
                : const <AudioParoleVivante>[];
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton(
            onPressed: _fermerDetail,
            child: Text(tr('Retour aux playlists')),
            style: TextButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context)),
          ),
        ),
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: PaletteNouvelle.bleuNuit,
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: PaletteNouvelle.or,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: Text(
                  'Playlist • ${audios.length} titre${audios.length > 1 ? 's' : ''}',
                  style: const TextStyle(
                      fontSize: 10,
                      fontWeight: FontWeight.w800,
                      color: PaletteNouvelle.bleuNuit),
                ),
              ),
              const SizedBox(height: 8),
              Text(titre,
                  style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                      color: Colors.white)),
              const SizedBox(height: 4),
              Text(description,
                  style: TextStyle(
                      fontSize: 12,
                      color: Colors.white.withValues(alpha: 0.75))),
              if (audios.isNotEmpty) ...[
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  height: 44,
                  child: FilledButton.icon(
                    style: FilledButton.styleFrom(
                        backgroundColor: PaletteNouvelle.or),
                    icon: const Icon(Icons.play_arrow,
                        color: PaletteNouvelle.bleuNuit),
                    label: Text(tr('Lire la playlist'),
                        style: TextStyle(
                            fontWeight: FontWeight.w800,
                            color: PaletteNouvelle.bleuNuit)),
                    onPressed: () => _jouer(audios.first, audios),
                  ),
                ),
              ],
              if (_service.estAdminGeneral && selection != null) ...[
                const SizedBox(height: 12),
                Row(
                  children: [
                    TextButton(
                      onPressed: () => _feuilleSelection(selection: selection),
                      child: Text(tr('Modifier'),
                          style: TextStyle(color: Colors.white)),
                    ),
                    TextButton(
                      onPressed: () => _retirerSelection(selection),
                      child: Text(tr('Retirer'),
                          style: TextStyle(color: Colors.white)),
                    ),
                  ],
                ),
              ],
              if (playlist != null) ...[
                const SizedBox(height: 12),
                TextButton(
                  onPressed: () => _retirerPlaylist(playlist),
                  child: Text(tr('Supprimer la playlist'),
                      style: TextStyle(color: Colors.white)),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 16),
        if (audios.isEmpty)
          Container(
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Column(
              children: [
                Text(tr('Cette playlist est encore vide'),
                    style: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context))),
                SizedBox(height: 4),
                Text(tr('Appuyez sur l’icône + à côté d’un audio pour l’ajouter ici.'),
                    textAlign: TextAlign.center,
                    style: TextStyle(
                        fontSize: 12, color: CouleursTheme.doux(context))),
              ],
            ),
          )
        else
          for (final audio in audios)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: _carteAudio(audio, audios),
            ),
      ],
    );
  }

  Future<void> _retirerPlaylist(PlaylistParole playlist) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Supprimer cette playlist ?')),
        content: Text(
            '« ${playlist.titre} » ${tr('disparaîtra de vos playlists.')}'),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler'))),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Supprimer'))),
        ],
      ),
    );
    if (ok != true) return;
    await _service.supprimerPlaylist(playlist);
    if (mounted) _fermerDetail();
  }

  Future<void> _retirerSelection(SelectionAudio selection) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Retirer cette sélection ?')),
        content: Text(
            '« ${selection.titre} » disparaîtra des sélections. Les audios restent au catalogue.'),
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
      await _service.retirerSelection(selection);
      if (mounted) _fermerDetail();
    } catch (e) {
      if (mounted) _dire('Retrait refusé ($e).');
    }
  }

  // ── Carte audio partagée ────────────────────────────────────

  Widget _carteAudio(AudioParoleVivante audio, List<AudioParoleVivante> file) {
    final courant = _service.pisteCourante?.id == audio.id;
    final favori = _service.estFavori(audio);
    return GestureDetector(
      onTap: () => _jouer(audio, file),
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(16),
          border:
              courant ? Border.all(color: PaletteNouvelle.or, width: 2) : null,
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(12),
              ),
              alignment: Alignment.center,
              child: Text(
                'CP',
                style: const TextStyle(
                  fontFamily: 'Cinzel',
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                  color: PaletteNouvelle.or,
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: PaletteNouvelle.or.withValues(alpha: 0.2),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(
                          audio.estLocal
                              ? tr('FICHIER LOCAL')
                              : audio.categorie.toUpperCase(),
                          style: TextStyle(
                              fontSize: 9,
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.orTexte(context)),
                        ),
                      ),
                      const SizedBox(width: 6),
                      if (audio.dureeTexte != null)
                        Text(audio.dureeTexte!,
                            style: TextStyle(
                                fontSize: 11,
                                color: CouleursTheme.doux(context))),
                      if (_service.estTelecharge(audio)) ...[
                        const SizedBox(width: 6),
                        const Icon(Icons.check_circle,
                            color: PaletteNouvelle.or, size: 12),
                        Text(tr('Hors ligne'),
                            style: TextStyle(
                                fontSize: 9,
                                color: CouleursTheme.doux(context))),
                      ],
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    audio.titre,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: courant
                            ? CouleursTheme.orTexte(context)
                            : CouleursTheme.encre(context)),
                  ),
                  Text(
                    audio.orateur,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontSize: 12, color: CouleursTheme.doux(context)),
                  ),
                ],
              ),
            ),
            IconButton(
              tooltip: favori
                  ? tr('Retirer des enregistrements')
                  : tr('Enregistrer'),
              icon: favori
                  ? const IconeMarquePagePlein(taille: 24)
                  : Icon(LucideIcons.bookmark,
                      color: CouleursTheme.doux(context)),
              onPressed: () async {
                await _service.basculerFavori(audio);
                if (mounted) setState(() {});
              },
            ),
            IconButton(
              icon: Icon(Icons.add_circle_outline,
                  color: CouleursTheme.encre(context)),
              onPressed: () async {
                await feuilleAjoutPlaylistParole(context, _service, audio);
                if (mounted) setState(() {});
              },
            ),
            if (_service.estAdminGeneral)
              PopupMenuButton<String>(
                icon: Icon(Icons.more_vert, color: CouleursTheme.doux(context)),
                onSelected: (valeur) {
                  if (valeur == 'modifier') {
                    _feuilleAudio(audio: audio);
                  } else if (valeur == 'retirer') {
                    _retirerAudio(audio);
                  }
                },
                itemBuilder: (_) => [
                  PopupMenuItem(value: 'modifier', child: Text(tr('Modifier'))),
                  PopupMenuItem(value: 'retirer', child: Text(tr('Retirer'))),
                ],
              ),
          ],
        ),
      ),
    );
  }

  // ── Mini-lecteur ────────────────────────────────────────────

  Widget _miniLecteur() {
    final piste = _service.pisteCourante;
    if (piste == null) return const SizedBox.shrink();
    return GestureDetector(
      key: const ValueKey('miniLecteurParole'),
      onTap: () {
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageLecteurParole(service: _service),
          ),
        );
      },
      child: Container(
        margin: const EdgeInsets.fromLTRB(12, 8, 12, 0),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.16),
              blurRadius: 20,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            StreamBuilder<Duration>(
              stream: _service.position,
              initialData: Duration.zero,
              builder: (context, position) {
                return StreamBuilder<Duration?>(
                  stream: _service.duree,
                  builder: (context, duree) {
                    final total = duree.data;
                    final progres = total == null || total.inSeconds == 0
                        ? 0.0
                        : (position.data ?? Duration.zero).inSeconds /
                            total.inSeconds;
                    return LinearProgressIndicator(
                      value: progres.clamp(0.0, 1.0),
                      backgroundColor: CouleursTheme.ligne(context),
                      color: PaletteNouvelle.or,
                      minHeight: 2.5,
                    );
                  },
                );
              },
            ),
            Padding(
              padding: const EdgeInsets.all(10),
              child: Row(
                children: [
                  Container(
                    width: 44,
                    height: 44,
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.bleuNuit,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    alignment: Alignment.center,
                    child: const Text(
                      'CP',
                      style: TextStyle(
                        fontFamily: 'Cinzel',
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: PaletteNouvelle.or,
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(piste.titre,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w700,
                                color: CouleursTheme.encre(context))),
                        Text(piste.orateur,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                                fontSize: 12,
                                color: CouleursTheme.doux(context))),
                      ],
                    ),
                  ),
                  StreamBuilder<bool>(
                    stream: _service.enLecture,
                    initialData: false,
                    builder: (context, lecture) {
                      final enLecture = lecture.data ?? false;
                      return Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          IconButton(
                            icon: Icon(
                                enLecture ? Icons.pause : Icons.play_arrow,
                                color: CouleursTheme.encre(context)),
                            onPressed: () => _service.basculerLecture(),
                          ),
                          IconButton(
                            icon: Icon(Icons.skip_next,
                                color: CouleursTheme.encre(context)),
                            onPressed: () => _service.suivant(),
                          ),
                        ],
                      );
                    },
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ── Barre d'onglets ─────────────────────────────────────────

  Widget _barreOnglets() {
    Widget onglet(_OngletParole valeur, IconData icone, String libelle) {
      final actif = _onglet == valeur;
      return Expanded(
        child: InkWell(
          onTap: () => setState(() => _onglet = valeur),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(icone,
                    color: actif
                        // Lot 5, diagnostic 10 déc. 2026 : or du
                        // thème en actif, doux en inactif.
                        ? CouleursTheme.orTexte(context)
                        : CouleursTheme.doux(context)),
                const SizedBox(height: 2),
                Text(libelle,
                    style: TextStyle(
                        fontSize: 10,
                        fontWeight: actif ? FontWeight.w700 : FontWeight.w600,
                        color: actif
                            ? CouleursTheme.orTexte(context)
                            : CouleursTheme.doux(context))),
              ],
            ),
          ),
        ),
      );
    }

    return Container(
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        border: Border(top: BorderSide(color: CouleursTheme.ligne(context))),
      ),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            onglet(_OngletParole.ecouter, Icons.headphones_outlined,
                tr('Écouter')),
            onglet(
                _OngletParole.explorer, Icons.search_outlined, tr('Explorer')),
            onglet(_OngletParole.playlists, Icons.library_music, 'Playlists'),
            Expanded(
              child: InkWell(
                onTap: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PageLecteurParole(service: _service),
                    ),
                  );
                },
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.album_outlined,
                          color: _service.pisteCourante == null
                              ? CouleursTheme.doux(context)
                              : CouleursTheme.orTexte(context)),
                      const SizedBox(height: 2),
                      Text(tr('Lecture'),
                          style: TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w600,
                              color: _service.pisteCourante == null
                                  ? CouleursTheme.doux(context)
                                  : CouleursTheme.orTexte(context))),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ── Feuille audio (publication, structure) ──────────────────

  Future<void> _feuilleAudio({AudioParoleVivante? audio}) async {
    var titre = audio?.titre ?? '';
    var orateur = audio?.orateur ?? '';
    var categorie =
        audio == null ? 'Enseignement' : categorieAudio(audio.categorie);
    var duree = audio?.dureeTexte ?? '';
    var description = audio?.description ?? '';
    var rubrique = RubriqueMedia.depuisCode(audio?.rubrique);
    if (rubrique != RubriqueMedia.paroleVivante &&
        rubrique != RubriqueMedia.enseignements) {
      rubrique = RubriqueMedia.paroleVivante;
    }
    var statut = StatutPublicationMedia.publie;
    List<int>? fichierBytes;
    String? fichierNom;
    var erreur = '';
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
        Widget champ(String valeur, String label,
            {int lignes = 1, required void Function(String v) onChanged}) {
          return Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: TextFormField(
              initialValue: valeur,
              style: TextStyle(color: CouleursTheme.encre(ctx)),
              maxLines: lignes,
              keyboardType:
                  lignes > 1 ? TextInputType.multiline : TextInputType.text,
              onChanged: onChanged,
              decoration: InputDecoration(
                labelText: label,
                labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                filled: true,
                fillColor: CouleursTheme.carte(ctx),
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
                    audio == null ? tr('Nouvel audio') : tr('Modifier l’audio'),
                    style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(ctx))),
                const SizedBox(height: 12),
                champ(titre, tr('Titre'), onChanged: (v) => titre = v),
                champ(orateur, tr('Orateur'), onChanged: (v) => orateur = v),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: DropdownButtonFormField<String>(
                    value: categorie,
                    style: TextStyle(color: CouleursTheme.encre(ctx)),
                    decoration: InputDecoration(
                      labelText: tr('Catégorie'),
                      labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                      filled: true,
                      fillColor: CouleursTheme.carte(ctx),
                      border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide.none),
                    ),
                    items: [
                      for (final c in kCategoriesAudio)
                        DropdownMenuItem(value: c, child: Text(c)),
                    ],
                    onChanged: (v) {
                      if (v != null) categorie = v;
                    },
                  ),
                ),
                champ(duree, tr('Durée (par exemple 12:34)'),
                    onChanged: (v) => duree = v),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: DropdownButtonFormField<RubriqueMedia>(
                    value: rubrique,
                    style: TextStyle(color: CouleursTheme.encre(ctx)),
                    decoration: InputDecoration(
                      labelText: tr('Rubrique'),
                      labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                      filled: true,
                      fillColor: CouleursTheme.carte(ctx),
                      border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide.none),
                    ),
                    items: [
                      for (final r in [
                        RubriqueMedia.paroleVivante,
                        RubriqueMedia.enseignements,
                      ])
                        DropdownMenuItem(value: r, child: Text(tr(r.libelle))),
                    ],
                    onChanged: (v) {
                      if (v != null) rubrique = v;
                    },
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: DropdownButtonFormField<StatutPublicationMedia>(
                    value: statut,
                    style: TextStyle(color: CouleursTheme.encre(ctx)),
                    decoration: InputDecoration(
                      labelText: tr('Statut'),
                      labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                      filled: true,
                      fillColor: CouleursTheme.carte(ctx),
                      border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide.none),
                    ),
                    items: [
                      for (final st in StatutPublicationMedia.values
                          .where((st) => st != StatutPublicationMedia.refuse))
                        DropdownMenuItem(
                            value: st, child: Text(tr(st.libelle))),
                    ],
                    onChanged: (v) {
                      if (v != null) statut = v;
                    },
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: OutlinedButton.icon(
                    onPressed: () async {
                      final choix = await FilePicker.platform.pickFiles(
                        type: FileType.custom,
                        allowedExtensions: kExtensionsAudio,
                        withData: true,
                      );
                      final f = choix?.files.single;
                      if (f == null) return;
                      final octets = f.bytes;
                      if (octets == null || octets.isEmpty) {
                        setS(() => erreur = tr(
                            'Fichier illisible. Choisis un MP3, M4A, WAV ou OGG.'));
                        return;
                      }
                      setS(() {
                        fichierBytes = octets;
                        fichierNom = f.name;
                        erreur = '';
                      });
                    },
                    icon: const Icon(Icons.upload_file_outlined),
                    label: Text(
                        fichierNom ?? tr('Fichier audio (MP3, M4A, WAV, OGG)')),
                  ),
                ),
                champ(description, tr('Description'),
                    lignes: 3, onChanged: (v) => description = v),
                if (erreur.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 12),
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
                    onPressed: () async {
                      if (titre.trim().isEmpty) {
                        setS(() => erreur = tr('Le titre est obligatoire.'));
                        return;
                      }
                      if (audio == null &&
                          (fichierBytes == null || fichierNom == null)) {
                        setS(() =>
                            erreur = tr('Choisis un fichier audio à publier.'));
                        return;
                      }
                      try {
                        if (audio == null) {
                          await _service.publierAudio(
                            titre: titre.trim(),
                            orateur: orateur.trim(),
                            categorie: categorie,
                            duree: duree.trim(),
                            description: description.trim(),
                            fichierBytes: fichierBytes,
                            fichierNom: fichierNom,
                            rubrique: rubrique.code,
                            statutPublication: statut.code,
                          );
                        } else {
                          await _service.modifierAudio(
                            audio,
                            titre: titre.trim(),
                            orateur: orateur.trim(),
                            categorie: categorie,
                            duree: duree.trim(),
                            description: description.trim(),
                            fichierBytes: fichierBytes,
                            fichierNom: fichierNom,
                            rubrique: rubrique.code,
                            statutPublication: statut.code,
                          );
                        }
                        if (ctx.mounted) Navigator.pop(ctx, true);
                      } catch (e) {
                        setS(() => erreur = 'Publication refusée ($e).');
                      }
                    },
                    child:
                        Text(audio == null ? tr('Publier') : tr('Enregistrer')),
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
      _dire(audio == null ? tr('Audio publié.') : tr('Audio modifié.'));
    }
  }

  Future<void> _retirerAudio(AudioParoleVivante audio) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Retirer cet audio ?')),
        content: Text(
            '« ${audio.titre} » disparaîtra du catalogue. Les favoris, playlists et téléchargements qui le contiennent seront mis à jour.'),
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
      await _service.retirerAudio(audio);
      if (mounted) setState(() {});
      _dire(tr('Audio retiré du catalogue.'));
    } catch (e) {
      if (mounted) _dire('Retrait refusé ($e).');
    }
  }

  // ── Feuille sélection (structure) ───────────────────────────

  Future<void> _feuilleSelection({SelectionAudio? selection}) async {
    var titre = selection?.titre ?? '';
    var description = selection?.description ?? '';
    final choisis = <String>{...(selection?.audioIds ?? const <String>[])};
    var erreur = '';
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
        return Padding(
          padding: EdgeInsets.fromLTRB(
              16, 16, 16, MediaQuery.of(ctx).viewInsets.bottom + 16),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                    selection == null
                        ? tr('Nouvelle sélection')
                        : tr('Modifier la sélection'),
                    style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(ctx))),
                const SizedBox(height: 12),
                TextFormField(
                  initialValue: titre,
                  style: TextStyle(color: CouleursTheme.encre(ctx)),
                  onChanged: (v) => titre = v,
                  decoration: InputDecoration(
                    labelText: tr('Titre'),
                    labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                    filled: true,
                    fillColor: CouleursTheme.carte(ctx),
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none),
                  ),
                ),
                const SizedBox(height: 12),
                TextFormField(
                  initialValue: description,
                  style: TextStyle(color: CouleursTheme.encre(ctx)),
                  onChanged: (v) => description = v,
                  decoration: InputDecoration(
                    labelText: tr('Description'),
                    labelStyle: TextStyle(color: CouleursTheme.doux(ctx)),
                    filled: true,
                    fillColor: CouleursTheme.carte(ctx),
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none),
                  ),
                ),
                const SizedBox(height: 12),
                Text(tr('Audios de la sélection'),
                    style: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(ctx))),
                if (_service.audios.isEmpty)
                  Padding(
                    padding: EdgeInsets.only(top: 8),
                    child: Text(tr('Aucun audio au catalogue.'),
                        style: TextStyle(
                            fontSize: 12, color: CouleursTheme.doux(ctx))),
                  )
                else
                  for (final audio in _service.audios)
                    CheckboxListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(audio.titre,
                          style: const TextStyle(fontSize: 14)),
                      subtitle: Text(audio.orateur,
                          style: const TextStyle(fontSize: 12)),
                      value: choisis.contains(audio.id),
                      onChanged: (v) => setS(() {
                        if (v == true) {
                          choisis.add(audio.id);
                        } else {
                          choisis.remove(audio.id);
                        }
                      }),
                    ),
                if (erreur.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 12),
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
                    onPressed: () async {
                      if (titre.trim().isEmpty) {
                        setS(() => erreur = tr('Le titre est obligatoire.'));
                        return;
                      }
                      try {
                        if (selection == null) {
                          await _service.publierSelection(
                            titre: titre.trim(),
                            description: description.trim(),
                            audioIds: choisis.toList(),
                          );
                        } else {
                          await _service.modifierSelection(
                            selection,
                            titre: titre.trim(),
                            description: description.trim(),
                            audioIds: choisis.toList(),
                          );
                        }
                        if (ctx.mounted) Navigator.pop(ctx, true);
                      } catch (e) {
                        setS(() => erreur = 'Enregistrement refusé ($e).');
                      }
                    },
                    child: Text(
                        selection == null ? tr('Publier') : tr('Enregistrer')),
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
      _dire(selection == null
          ? tr('Sélection publiée.')
          : tr('Sélection modifiée.'));
    }
  }
}
