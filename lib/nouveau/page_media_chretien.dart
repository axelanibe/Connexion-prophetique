// Page Média Chrétien restructurée, 11 déc. 2026.
// Trois entrées seulement côté membre, Parole Vivante phare,
// Enseignements, Directs. Actualités et Témoignages sont des
// filtres dans Enseignements, avec recherche. Accueil média
// rangé, un seul contenu à la une, continuer l'écoute si un
// contenu réel a été ouvert sur cet appareil, derniers
// enseignements trois au plus, prochain direct en rappel.
// Publication, modération et calendrier vivent dans
// l'Espace structure, jamais ici. Direct automatique détecté
// côté serveur, lecteur intégré, chat modéré par la
// structure. Qualité Économie par défaut.
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../i18n.dart';
import 'icone_media.dart';
import 'lecteur_direct.dart';
import 'modeles_media.dart';
import 'palette.dart';
import 'service_media.dart';

class PageMediaChretien extends StatefulWidget {
  const PageMediaChretien({
    super.key,
    this.service,
    this.rubriqueInitiale,
    this.onRetour,
    this.paroleVivante,
  });

  final ServiceMediaChretien? service;

  /// Rubrique d'arrivée. Null, accueil média rangé. L'ancien
  /// accès Parole Vivante arrive sur sa rubrique. Actualités
  /// et Témoignages arrivent en filtre dans Enseignements.
  final RubriqueMedia? rubriqueInitiale;
  final VoidCallback? onRetour;

  /// Lecteur Parole Vivante existant, intégré à son entrée.
  final Widget? paroleVivante;

  @override
  State<PageMediaChretien> createState() => _PageMediaChretienState();
}

class _PageMediaChretienState extends State<PageMediaChretien> {
  late final ServiceMediaChretien _service;

  /// Entrée ouverte, null pour l'accueil média.
  EntreeMedia? _entree;
  var _filtre = FiltreEnseignements.tous;
  var _recherche = '';
  final _controleurRecherche = TextEditingController();
  final _controleurChat = TextEditingController();
  var _chargement = true;
  var _envoiChat = false;

  /// Sources dont le lecteur intégré est chargé, au toucher
  /// seulement, qualité Économie oblige.
  final _lecteursCharges = <String>{};

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceMediaChretienReel();
    switch (widget.rubriqueInitiale) {
      case RubriqueMedia.paroleVivante:
        _entree = EntreeMedia.paroleVivante;
      case RubriqueMedia.enseignements:
        _entree = EntreeMedia.enseignements;
      case RubriqueMedia.actualites:
        _entree = EntreeMedia.enseignements;
        _filtre = FiltreEnseignements.actualites;
      case RubriqueMedia.temoignages:
        _entree = EntreeMedia.enseignements;
        _filtre = FiltreEnseignements.temoignages;
      case RubriqueMedia.directs:
        _entree = EntreeMedia.directs;
      case null:
        _entree = null;
    }
    _charger();
  }

  @override
  void dispose() {
    _controleurRecherche.dispose();
    _controleurChat.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await _service.charger();
    if (mounted) setState(() => _chargement = false);
  }

  void _dire(String message) {
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _ouvrir(String lien) async {
    final uri = Uri.tryParse(lien);
    if (uri == null || !await launchUrl(uri)) {
      if (mounted) _dire(tr('Lien indisponible.'));
    }
  }

  Future<void> _ouvrirContenu(ContenuMedia contenu) async {
    if (contenu.lien.isEmpty) return;
    await _service.enregistrerReprise(contenu);
    await _ouvrir(contenu.lien);
    if (mounted) setState(() {});
  }

  String _date(DateTime? date) {
    if (date == null) return '';
    final jour = date.day.toString().padLeft(2, '0');
    final mois = date.month.toString().padLeft(2, '0');
    return '$jour/$mois/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      body: SafeArea(
        child: Column(
          children: [
            _entete(),
            _entrees(),
            Expanded(child: _corps()),
          ],
        ),
      ),
    );
  }

  Widget _entete() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 10, 16, 4),
      child: Row(
        children: [
          IconButton(
            icon: Icon(Icons.chevron_left,
                color: CouleursTheme.encre(context), size: 28),
            onPressed: widget.onRetour,
          ),
          const IconeMediaChretien(taille: 38),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Média Chrétien'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 19,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                Text(
                  tr('Département sous tutelle de CONNEXION PROPHÉTIQUE'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                      fontSize: 11, color: CouleursTheme.doux(context)),
                ),
              ],
            ),
          ),
          IconButton(
            tooltip: tr('Page Facebook'),
            icon: Icon(Icons.facebook, color: CouleursTheme.orTexte(context)),
            onPressed: () => _ouvrir(_service.lienFacebook),
          ),
        ],
      ),
    );
  }

  Widget _entrees() {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.fromLTRB(16, 6, 16, 8),
      child: Row(
        children: [
          ChoiceChip(
            label: Text(tr('Accueil')),
            selected: _entree == null,
            onSelected: (_) => setState(() => _entree = null),
          ),
          const SizedBox(width: 8),
          for (final entree in EntreeMedia.values) ...[
            ChoiceChip(
              label: Text(
                entree == EntreeMedia.paroleVivante
                    ? '${tr(entree.libelle)} ★'
                    : entree == EntreeMedia.directs &&
                            (_service.etatDirect?.enDirect ?? false)
                        ? '${tr(entree.libelle)} · ${tr('En direct')}'
                        : tr(entree.libelle),
              ),
              selected: _entree == entree,
              onSelected: (_) => setState(() => _entree = entree),
            ),
            const SizedBox(width: 8),
          ],
        ],
      ),
    );
  }

  Widget _corps() {
    if (_chargement) {
      return const Center(child: CircularProgressIndicator());
    }
    return switch (_entree) {
      null => _accueil(),
      EntreeMedia.paroleVivante => _paroleVivante(),
      EntreeMedia.enseignements => _enseignements(),
      EntreeMedia.directs => _directs(),
    };
  }

  Widget _liste(List<Widget> enfants) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 4, 16, 20 + MediaQuery.paddingOf(context).bottom),
      children: enfants,
    );
  }

  // Accueil média rangé.
  Widget _accueil() {
    final aLaUne = _service.aLaUne;
    final reprise = _service.reprise;
    final derniers = _service.derniersEnseignements;
    final etat = _service.etatDirect;
    return _liste([
      _barreQualite(),
      const SizedBox(height: 12),
      if (etat != null && etat.enDirect) ...[
        _bandeauDirect(etat),
        const SizedBox(height: 12),
      ] else if (etat?.prochain != null) ...[
        _carteProchainDirect(etat!.prochain!),
        const SizedBox(height: 12),
      ],
      if (_service.aEchoue)
        _message(tr('Contenus indisponibles. Vérifiez la connexion.'))
      else if (aLaUne == null)
        _message(tr('Aucun contenu publié pour le moment.'))
      else ...[
        _titreSection(tr('À la une')),
        _carteContenu(aLaUne, grand: true),
      ],
      if (reprise != null) ...[
        const SizedBox(height: 6),
        _titreSection(tr("Continuer l'écoute")),
        _carteReprise(reprise),
      ],
      if (derniers.isNotEmpty) ...[
        const SizedBox(height: 6),
        _titreSection(tr('Derniers enseignements')),
        for (final contenu in derniers) _carteContenu(contenu),
      ],
    ]);
  }

  Widget _paroleVivante() {
    final lecteur = widget.paroleVivante;
    if (lecteur == null) {
      final contenus = _service.contenus(RubriqueMedia.paroleVivante);
      return _liste([
        _barreQualite(),
        const SizedBox(height: 10),
        if (contenus.isEmpty)
          _message(
              tr('Aucun contenu publié dans cette rubrique pour le moment.'))
        else
          for (final contenu in contenus) _carteContenu(contenu),
      ]);
    }
    return Column(
      children: [
        _barreQualite(),
        Expanded(child: lecteur),
      ],
    );
  }

  Widget _enseignements() {
    final contenus = _service.fluxEnseignements(_filtre, _recherche);
    return _liste([
      _barreQualite(),
      const SizedBox(height: 10),
      TextField(
        controller: _controleurRecherche,
        onChanged: (valeur) => setState(() => _recherche = valeur),
        decoration: InputDecoration(
          hintText: tr('Rechercher un enseignement'),
          prefixIcon: const Icon(Icons.search),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          isDense: true,
        ),
      ),
      const SizedBox(height: 10),
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            for (final filtre in FiltreEnseignements.values) ...[
              ChoiceChip(
                label: Text(tr(filtre.libelle)),
                selected: _filtre == filtre,
                onSelected: (_) => setState(() => _filtre = filtre),
              ),
              const SizedBox(width: 8),
            ],
          ],
        ),
      ),
      const SizedBox(height: 12),
      if (_service.aEchoue)
        _message(tr('Contenus indisponibles. Vérifiez la connexion.'))
      else if (contenus.isEmpty)
        _message(tr('Aucun contenu trouvé.'))
      else
        for (final contenu in contenus) _carteContenu(contenu),
    ]);
  }

  // Directs, état détecté côté serveur.
  Widget _directs() {
    final etat = _service.etatDirect;
    return _liste([
      _barreQualite(),
      const SizedBox(height: 12),
      if (etat == null)
        _message(tr('État du direct indisponible. Vérifiez la connexion.'))
      else ...[
        _carteSourceDirect(
          nom: 'YouTube',
          source: etat.youtube,
          libelleOuvrir: tr('Ouvrir YouTube'),
          cleLecteur: 'youtube',
        ),
        const SizedBox(height: 12),
        _carteSourceDirect(
          nom: 'Facebook',
          source: etat.facebook,
          libelleOuvrir: tr('Ouvrir Facebook'),
          cleLecteur: 'facebook',
        ),
        if (!etat.enDirect && etat.prochain != null) ...[
          const SizedBox(height: 12),
          _carteProchainDirect(etat.prochain!),
        ],
        if (etat.rediffusions.isNotEmpty) ...[
          const SizedBox(height: 14),
          _titreSection(tr('Rediffusions')),
          for (final contenu in etat.rediffusions) _carteContenu(contenu),
        ],
      ],
      const SizedBox(height: 14),
      _chatDirect(),
    ]);
  }

  Widget _bandeauDirect(EtatDirectMedia etat) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: PaletteNouvelle.bleuNuit,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: PaletteNouvelle.or),
      ),
      child: Row(
        children: [
          Container(
            width: 10,
            height: 10,
            decoration: const BoxDecoration(
              color: PaletteNouvelle.rougeBadge,
              shape: BoxShape.circle,
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              tr('En direct maintenant'),
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w800,
                fontSize: 15,
              ),
            ),
          ),
          FilledButton(
            onPressed: () => setState(() => _entree = EntreeMedia.directs),
            child: Text(tr('Regarder')),
          ),
        ],
      ),
    );
  }

  Widget _carteProchainDirect(ContenuMedia prochain) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Row(
        children: [
          Icon(Icons.schedule, color: CouleursTheme.orTexte(context)),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Prochain direct'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                Text(
                  prochain.titre.isEmpty ? tr('Sans titre') : prochain.titre,
                  style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                if (prochain.date != null)
                  Text(
                    _date(prochain.date),
                    style: TextStyle(
                        fontSize: 12, color: CouleursTheme.doux(context)),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _carteSourceDirect({
    required String nom,
    required SourceDirectMedia source,
    required String libelleOuvrir,
    required String cleLecteur,
  }) {
    final integree = source.enDirect && source.urlIntegration.isNotEmpty;
    final charge = _lecteursCharges.contains(cleLecteur);
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(
          color: source.enDirect
              ? PaletteNouvelle.or
              : CouleursTheme.ligne(context),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  nom,
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
              if (source.enDirect)
                Chip(
                  label: Text(tr('En direct')),
                  visualDensity: VisualDensity.compact,
                ),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            source.enDirect
                ? (source.titre.isEmpty
                    ? tr('Le direct a commencé.')
                    : source.titre)
                : source.inconnu
                    ? tr("État du direct inconnu pour le moment.")
                    : tr('Pas de direct en ce moment.'),
            style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
          ),
          if (integree) ...[
            const SizedBox(height: 10),
            if (charge)
              AspectRatio(
                aspectRatio: 16 / 9,
                child: LecteurDirect(
                  urlIntegration: source.urlIntegration,
                  urlRepli: source.urlDirect,
                  titre: source.titre.isEmpty ? nom : source.titre,
                ),
              )
            else
              FilledButton.icon(
                onPressed: () =>
                    setState(() => _lecteursCharges.add(cleLecteur)),
                icon: const Icon(Icons.play_arrow, size: 18),
                label: Text(tr('Regarder ici')),
              ),
          ],
          // Facebook intégré ou ouvrir, jamais les deux. Sans
          // vidéo réelle intégrable, seul le bouton ouvrir
          // paraît. YouTube garde un lien secondaire.
          if (!integree && source.urlChaine.isNotEmpty) ...[
            const SizedBox(height: 10),
            OutlinedButton.icon(
              onPressed: () => _ouvrir(source.urlChaine),
              icon: const Icon(Icons.open_in_new, size: 18),
              label: Text(libelleOuvrir),
            ),
          ] else if (integree && cleLecteur == 'youtube') ...[
            const SizedBox(height: 8),
            TextButton.icon(
              onPressed: () => _ouvrir(source.urlDirect),
              icon: const Icon(Icons.open_in_new, size: 16),
              label: Text(libelleOuvrir),
            ),
          ],
        ],
      ),
    );
  }

  Widget _chatDirect() {
    final messages = _service.messagesDirect;
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            tr('Chat du direct'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            tr('Messages des membres, modérés par la structure.'),
            style: TextStyle(fontSize: 12, color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 10),
          if (messages.isEmpty)
            Text(
              tr('Aucun message pour le moment.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
            )
          else
            for (final message in messages)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: message.masque
                    ? Text(
                        tr('Message masqué par la structure.'),
                        style: TextStyle(
                          fontSize: 12,
                          fontStyle: FontStyle.italic,
                          color: CouleursTheme.doux(context),
                        ),
                      )
                    : RichText(
                        text: TextSpan(
                          style: TextStyle(
                            fontSize: 13,
                            color: CouleursTheme.encre(context),
                          ),
                          children: [
                            TextSpan(
                              text: '${message.auteur}  ',
                              style:
                                  const TextStyle(fontWeight: FontWeight.w700),
                            ),
                            TextSpan(text: message.texte),
                          ],
                        ),
                      ),
              ),
          const SizedBox(height: 6),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _controleurChat,
                  maxLength: 500,
                  decoration: InputDecoration(
                    hintText: tr('Écrire un message'),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                    isDense: true,
                    counterText: '',
                  ),
                ),
              ),
              const SizedBox(width: 8),
              FilledButton(
                onPressed: _envoiChat ? null : _envoyerChat,
                child: Text(tr('Envoyer')),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Future<void> _envoyerChat() async {
    final texte = _controleurChat.text.trim();
    if (texte.isEmpty) return;
    setState(() => _envoiChat = true);
    try {
      await _service.envoyerMessageDirect(texte);
      _controleurChat.clear();
      if (mounted) setState(() => _envoiChat = false);
    } catch (_) {
      if (mounted) {
        setState(() => _envoiChat = false);
        _dire(tr('Envoi impossible. Réessayez.'));
      }
    }
  }

  Widget _titreSection(String titre) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(
        titre,
        style: TextStyle(
          fontSize: 15,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      ),
    );
  }

  Widget _message(String texte) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Text(texte, style: TextStyle(color: CouleursTheme.doux(context))),
    );
  }

  Widget _barreQualite() {
    return Row(
      children: [
        Expanded(
          child: Text(
            tr('Qualité de lecture'),
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        SegmentedButton<QualiteLectureMedia>(
          segments: [
            for (final qualite in QualiteLectureMedia.values)
              ButtonSegment(
                value: qualite,
                label: Text(tr(qualite.libelle)),
              ),
          ],
          selected: {_service.qualite},
          onSelectionChanged: (choix) async {
            await _service.definirQualite(choix.first);
            if (mounted) setState(() {});
          },
        ),
      ],
    );
  }

  Widget _carteReprise(RepriseMedia reprise) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Row(
        children: [
          Icon(Icons.history, color: CouleursTheme.orTexte(context)),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              reprise.titre,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
          FilledButton.icon(
            onPressed: () => _ouvrir(reprise.lien),
            icon: const Icon(Icons.play_arrow, size: 18),
            label: Text(tr('Reprendre')),
          ),
        ],
      ),
    );
  }

  Widget _carteContenu(ContenuMedia contenu, {bool grand = false}) {
    final meta = [
      if (contenu.source == 'directs') tr('Rediffusion'),
      if (contenu.rubrique == RubriqueMedia.actualites) tr('Actualités'),
      if (contenu.rubrique == RubriqueMedia.temoignages) tr('Témoignages'),
      if (contenu.auteur.isNotEmpty) contenu.auteur,
      if (contenu.date != null) _date(contenu.date),
    ].join(' · ');
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(
          color: grand
              ? PaletteNouvelle.or
              : CouleursTheme.ligne(context),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            contenu.titre.isEmpty ? tr('Sans titre') : contenu.titre,
            style: TextStyle(
              fontSize: grand ? 17 : 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          if (meta.isNotEmpty) ...[
            const SizedBox(height: 3),
            Text(meta,
                style: TextStyle(
                    fontSize: 11, color: CouleursTheme.doux(context))),
          ],
          if (contenu.texte.isNotEmpty && contenu.source != 'directs') ...[
            const SizedBox(height: 6),
            Text(
              contenu.texte,
              maxLines: 4,
              overflow: TextOverflow.ellipsis,
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.encre(context)),
            ),
          ],
          const SizedBox(height: 8),
          Row(
            children: [
              if (contenu.lien.isNotEmpty)
                FilledButton.icon(
                  onPressed: () => _ouvrirContenu(contenu),
                  icon: const Icon(Icons.play_arrow, size: 18),
                  label: Text(tr('Ouvrir')),
                ),
              const Spacer(),
              IconButton(
                tooltip: tr('Partager sur Facebook'),
                icon:
                    Icon(Icons.facebook, color: CouleursTheme.orTexte(context)),
                onPressed: () => _ouvrir(adressePartageFacebook(contenu.lien)),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
