// Journal personnel, salve 28 nov. 2026 : retour au journal du
// 25 novembre (arbre 0629962, SpiritualJournalPage), avec la
// palette nouvelle. Cinq onglets : Rêves, Projets, Orientations,
// Messages, Notes libres. Formulaires structurés par catégorie,
// création, modification, suppression avec confirmation,
// recherche par mot, date et catégorie, bilan privé, boutons
// Reprendre, Copier le texte, Lier à un message, préremplissage
// depuis la méditation. Modèle de données identique
// (SpiritualJournalStore, 4 catégories, stockage local), les
// anciennes notes se chargent, leurs champs structurés
// s'affichent de nouveau. Aucune écriture serveur, tout reste
// sur l'appareil.
import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../i18n.dart';
import '../meditation_journal.dart';
import '../print_doc.dart';
import 'palette.dart';

class PageJournal extends StatefulWidget {
  const PageJournal({
    super.key,
    this.initialTab = 0,
    this.prefill,
    this.openForm = false,
  });

  /// Onglet initial, 0 à 4, pour l'ouverture depuis la méditation.
  final int initialTab;

  /// Champs préremplis du formulaire, depuis la méditation.
  final Map<String, dynamic>? prefill;

  /// Ouvre le formulaire dès le chargement, avec le préremplissage.
  final bool openForm;

  @override
  State<PageJournal> createState() => _PageJournalState();
}

class _PageJournalState extends State<PageJournal> {
  final _magasin = SpiritualJournalStore();
  final _formulaire = GlobalKey<FormState>();
  final _rechercheControleur = TextEditingController();
  var _charge = false;
  var _onglet = 0;
  var _recherche = '';
  var _rechercheToutes = false;
  var _formulaireOuvert = false;
  var _formulaireNouveau = true;
  var _formulaireCategorie = 'reves';
  String? _modificationId;
  Map<String, String> _formulaireChamps = {};
  var _repriseEtape = '';

  static const _libellesOnglets = [
    'Rêves',
    'Projets',
    'Orientations',
    'Messages',
    'Notes libres',
  ];

  /// Rubriques de la feuille « Nouvelle note », maquette :
  /// singulier, pluriel, description, icône, dans l'ordre.
  static const _rubriquesFeuille = [
    (
      categorie: 'messages',
      singulier: 'Message',
      pluriel: 'Messages',
      description: 'Un message que tu prépares',
      icone: Icons.chat_bubble_outline,
    ),
    (
      categorie: 'reves',
      singulier: 'Rêve',
      pluriel: 'Rêves',
      description: 'Un rêve à garder',
      icone: Icons.nightlight_outlined,
    ),
    (
      categorie: 'orientations',
      singulier: 'Orientation',
      pluriel: 'Orientations',
      description: 'Une orientation reçue',
      icone: Icons.book_outlined,
    ),
    (
      categorie: 'projets',
      singulier: 'Projet',
      pluriel: 'Projets',
      description: 'Un projet à suivre',
      icone: Icons.article_outlined,
    ),
    (
      categorie: 'libres',
      singulier: 'Notes libres',
      pluriel: 'Notes libres',
      description: 'Une note simple, titre et texte',
      icone: Icons.edit_outlined,
    ),
  ];
  static const _horizons = ['Court terme', 'Moyen terme', 'Long terme'];
  static const _statuts = ['En attente', 'En cours', 'Accompli'];

  @override
  void initState() {
    super.initState();
    _onglet = widget.initialTab.clamp(0, 4);
    _charger();
  }

  @override
  void dispose() {
    _rechercheControleur.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await _magasin.load();
    if (!mounted) return;
    setState(() {
      _charge = true;
      if (widget.openForm && widget.prefill != null) {
        _ouvrirFormulaire(
          kJournalCategories[_onglet],
          prefill: widget.prefill,
        );
      }
    });
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  Map<String, String> _defauts(String categorie) {
    final aujourdHui = journalTodayIso();
    switch (categorie) {
      case 'projets':
        return {
          'titre': '',
          'description': '',
          'horizon': 'Court terme',
          'statut': 'En attente',
          'date': aujourdHui,
        };
      case 'orientations':
        return {
          'type': 'Orientation',
          'titre': '',
          'description': '',
          'horizon': 'Court terme',
          'statut': 'En attente',
          'confirme': '',
          'date': aujourdHui,
        };
      case 'messages':
        return {
          'titre': '',
          'public': '',
          'duree': '',
          'theme': '',
          'accroche': '',
          'points': '',
          'illustration': '',
          'conclusion': '',
          'lien': '',
          'date': aujourdHui,
        };
      case 'libres':
        return {
          'titre': '',
          'note': '',
          'date': aujourdHui,
        };
      case 'reves':
      default:
        return {
          'titre': '',
          'date': aujourdHui,
          'recit': '',
          'symboles': '',
          'interp': '',
        };
    }
  }

  void _ouvrirFormulaire(
    String categorie, {
    Map<String, dynamic>? entree,
    Map<String, dynamic>? prefill,
    String repriseEtape = '',
    bool? nouveau,
  }) {
    final base = _defauts(categorie);
    if (entree != null) {
      for (final cle in base.keys) {
        base[cle] = (entree[cle] ?? '').toString();
      }
    }
    if (prefill != null) {
      prefill.forEach((cle, valeur) {
        base[cle.toString()] = (valeur ?? '').toString();
      });
    }
    setState(() {
      _formulaireCategorie = categorie;
      _formulaireChamps = base;
      _modificationId = entree == null ? null : '${entree['id']}';
      _formulaireNouveau = nouveau ?? entree == null;
      _formulaireOuvert = true;
      _repriseEtape = repriseEtape;
    });
  }

  /// Feuille « Nouvelle note », maquette : la note se crée dans
  /// la liste et son formulaire s'ouvre aussitôt, en nouveau.
  Future<void> _ouvrirFeuilleNouvelleNote() async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (ctx) => SizedBox(
        // Feuille plafonnée : 104 px libres en haut, le titre
        // « Mon journal personnel » reste visible, défilement
        // interne gardé.
        height: MediaQuery.sizeOf(ctx).height - 104,
        child: SingleChildScrollView(
          child: Padding(
            padding: EdgeInsets.fromLTRB(
              16,
              8,
              16,
              16 + MediaQuery.paddingOf(ctx).bottom,
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Center(
                  child: Container(
                    width: 40,
                    height: 4,
                    decoration: BoxDecoration(
                      color: CouleursTheme.ligne(context),
                      borderRadius: BorderRadius.circular(2),
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  tr('Nouvelle note'),
                  style: TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w800,
                    // Lot 5, diagnostic 10 déc. 2026 : titre
                    // bleu nuit sur feuille sombre, 1,14 pour 1.
                    // La feuille suit le thème de l'appelant.
                    color: CouleursTheme.encre(ctx),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Choisis la rubrique, la note se crée et son formulaire s’ouvre aussitôt.'),
                  style: TextStyle(color: CouleursTheme.doux(ctx)),
                ),
                const SizedBox(height: 8),
                for (final r in _rubriquesFeuille)
                  Card(
                    color: CouleursTheme.carte(ctx),
                    margin: const EdgeInsets.only(bottom: 8),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                      side: BorderSide(
                        color: CouleursTheme.ligne(context),
                      ),
                    ),
                    child: ListTile(
                      leading: Icon(
                        r.icone,
                        color: CouleursTheme.encre(ctx),
                      ),
                      title: Text(
                        tr(r.singulier),
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                      subtitle: Text(tr(r.description)),
                      onTap: () {
                        Navigator.of(ctx).pop();
                        _creerNote(r.categorie);
                      },
                    ),
                  ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: OutlinedButton(
                    onPressed: () => Navigator.of(ctx).pop(),
                    child: Text(tr('Fermer')),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  /// Crée la note dans la liste, puis ouvre son formulaire.
  void _creerNote(String categorie) {
    final entree = <String, dynamic>{
      ..._defauts(categorie),
      'id': journalNewId(),
      'date': journalTodayIso(),
    };
    _magasin.data[categorie]!.insert(0, entree);
    _magasin.save();
    setState(() => _onglet = kJournalCategories.indexOf(categorie));
    _ouvrirFormulaire(categorie, entree: entree, nouveau: true);
  }

  void _fermerFormulaire() {
    setState(() {
      _formulaireOuvert = false;
      _formulaireNouveau = true;
      _modificationId = null;
      _repriseEtape = '';
    });
  }

  void _enregistrerFormulaire() {
    if (!(_formulaire.currentState?.validate() ?? false)) return;
    final categorie = _formulaireCategorie;
    final titre = (_formulaireChamps['titre'] ?? '').trim();
    final date = (_formulaireChamps['date'] ?? '').trim();
    final entree = <String, dynamic>{
      ..._formulaireChamps,
      'id': _modificationId ?? journalNewId(),
      'titre': titre,
      'date': date.isEmpty ? journalTodayIso() : date,
    };
    final liste = _magasin.data[categorie]!;
    final index = liste.indexWhere((e) => '${e['id']}' == '${entree['id']}');
    if (index >= 0) {
      liste[index] = entree;
    } else {
      liste.insert(0, entree);
    }
    _magasin.save();
    _fermerFormulaire();
    _message(tr('Enregistré.'));
  }

  Future<void> _confirmerSuppression(
    String categorie,
    Map<String, dynamic> entree,
  ) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Supprimer cette entrée ?')),
        content: Text((entree['titre'] ?? '').toString()),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Supprimer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    _magasin.data[categorie]!
        .removeWhere((x) => '${x['id']}' == '${entree['id']}');
    await _magasin.save();
    if (mounted) setState(() {});
  }

  /// Lier à un message : crée un message à partir d'un rêve ou
  /// d'une orientation, et ouvre son brouillon à la première
  /// étape encore vide.
  void _lierAMessage(String categorie, Map<String, dynamic> entree) {
    final message = SpiritualJournalStore.messageFromEntry(categorie, entree);
    _magasin.data['messages']!.insert(0, message);
    _magasin.save();
    setState(() => _onglet = 3);
    _ouvrirFormulaire(
      'messages',
      entree: message,
      repriseEtape:
          SpiritualJournalStore.firstIncompleteMessageSection(message),
    );
    _message(tr('Message créé à partir de cette entrée.'));
  }

  /// Reprendre : rouvre le brouillon du message à la première
  /// étape encore vide, là où il s'était arrêté.
  void _reprendreMessage(Map<String, dynamic> entree) {
    _ouvrirFormulaire(
      'messages',
      entree: entree,
      repriseEtape: SpiritualJournalStore.firstIncompleteMessageSection(entree),
    );
  }

  Future<void> _exporter() async {
    if (_magasin.total == 0) {
      _message(tr('Journal vide, rien à exporter.'));
      return;
    }
    await downloadBytesFile(
      'journal-spirituel-connexion-prophetique.json',
      utf8.encode(_magasin.exportJson()),
      'application/json',
    );
  }

  Future<void> _importer() async {
    final choix = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['json'],
      withData: true,
    );
    final f = choix?.files.single;
    final octets = f?.bytes;
    if (octets == null || octets.isEmpty) return;
    try {
      final brut = utf8.decode(octets);
      final decode = jsonDecode(brut);
      if (decode is! Map ||
          (decode['type'] != 'journal-spirituel' &&
              !decode.containsKey('reves') &&
              !decode.containsKey('messages'))) {
        _message(tr('Ce fichier n’est pas une sauvegarde de journal.'));
        return;
      }
      final ajoutees = _magasin.importJson(brut);
      await _magasin.save();
      if (!mounted) return;
      setState(() {});
      _message(
        ajoutees == 0
            ? tr('Aucune nouvelle entrée à importer.')
            : '$ajoutees ${tr('entrée(s) importée(s).')}',
      );
    } catch (_) {
      if (!mounted) return;
      _message(tr('Fichier illisible.'));
    }
  }

  String _date(String iso) {
    if (iso.length < 10) return iso;
    final jj = iso.substring(8, 10);
    final mm = iso.substring(5, 7);
    final aaaa = iso.substring(0, 4);
    return isEn ? '$mm/$jj/$aaaa' : '$jj/$mm/$aaaa';
  }

  Widget _etiquetteChamp(String texte) => Padding(
        padding: const EdgeInsets.only(bottom: 4),
        child: Text(
          tr(texte),
          style: TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w800,
            color: CouleursTheme.doux(context),
          ),
        ),
      );

  Widget _champTexte(String libelle, String cle, {int lignes = 1}) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _etiquetteChamp(libelle),
        TextFormField(
          key: ValueKey(
              '${_modificationId ?? 'nouveau'}-$cle-${_formulaireChamps[cle]}'),
          initialValue: _formulaireChamps[cle] ?? '',
          style: TextStyle(color: CouleursTheme.encre(context)),
          maxLines: lignes,
          minLines: lignes > 1 ? lignes : 1,
          autofocus: _repriseEtape.isNotEmpty && _repriseEtape == libelle,
          onChanged: (v) => _formulaireChamps[cle] = v,
          validator: cle == 'titre'
              ? (v) => (v ?? '').trim().isEmpty
                  ? tr('Le titre est obligatoire.')
                  : null
              : null,
          decoration: InputDecoration(
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }

  Widget _champChoix(
    String libelle,
    String cle,
    List<String> options,
  ) {
    final valeur = options.contains(_formulaireChamps[cle])
        ? _formulaireChamps[cle]!
        : options.first;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _etiquetteChamp(libelle),
        DropdownButtonFormField<String>(
          value: valeur,
          isExpanded: true,
          style: TextStyle(color: CouleursTheme.encre(context)),
          items: options
              .map((o) => DropdownMenuItem(value: o, child: Text(tr(o))))
              .toList(),
          onChanged: (v) {
            if (v != null) _formulaireChamps[cle] = v;
          },
          decoration: InputDecoration(
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }

  Widget _champDate() {
    final choisie = DateTime.tryParse(_formulaireChamps['date'] ?? '');
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _etiquetteChamp('Date'),
        TextFormField(
          key: ValueKey('date-${_formulaireChamps['date']}'),
          readOnly: true,
          style: TextStyle(color: CouleursTheme.encre(context)),
          initialValue: choisie == null
              ? (_formulaireChamps['date'] ?? '')
              : _date(_formulaireChamps['date']!),
          onTap: () async {
            final actuelle =
                DateTime.tryParse(_formulaireChamps['date'] ?? '') ??
                    DateTime.now();
            final choisieDate = await showDatePicker(
              context: context,
              initialDate: actuelle,
              firstDate: DateTime(2000),
              lastDate: DateTime(2100),
            );
            if (choisieDate != null) {
              setState(() => _formulaireChamps['date'] =
                  choisieDate.toIso8601String().substring(0, 10));
            }
          },
          decoration: InputDecoration(
            filled: true,
            fillColor: CouleursTheme.carte(context),
            suffixIcon: const Icon(Icons.calendar_today_outlined),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }

  Widget _champLien() {
    final options = <DropdownMenuItem<String>>[
      DropdownMenuItem(value: '', child: Text(tr('Aucun'))),
      for (final e in _magasin.data['reves'] ?? const [])
        DropdownMenuItem(
          value: 'reves:${e['id']}',
          child: Text('${tr('Rêve')} : ${e['titre']}'),
        ),
      for (final e in (_magasin.data['orientations'] ?? const [])
          .where((e) => (e['type'] ?? '') == 'Révélation'))
        DropdownMenuItem(
          value: 'orientations:${e['id']}',
          child: Text('${tr('Révélation')} : ${e['titre']}'),
        ),
    ];
    final valeur = options.any((o) => o.value == _formulaireChamps['lien'])
        ? (_formulaireChamps['lien'] ?? '')
        : '';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _etiquetteChamp('Lié à une entrée du journal'),
        DropdownButtonFormField<String>(
          value: valeur,
          isExpanded: true,
          style: TextStyle(color: CouleursTheme.encre(context)),
          items: options,
          onChanged: (v) {
            if (v != null) _formulaireChamps['lien'] = v;
          },
          decoration: InputDecoration(
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }

  List<Widget> _champsFormulaire() {
    switch (_formulaireCategorie) {
      case 'projets':
        return [
          _champTexte('Titre', 'titre'),
          _champTexte('Description', 'description', lignes: 3),
          _champChoix('Horizon', 'horizon', _horizons),
          _champChoix('Statut', 'statut', _statuts),
          _champDate(),
        ];
      case 'orientations':
        return [
          _champChoix('Type', 'type', const ['Orientation', 'Révélation']),
          _champTexte('Titre', 'titre'),
          _champTexte('Description', 'description', lignes: 3),
          _champChoix('Horizon', 'horizon', _horizons),
          _champChoix('Statut', 'statut', _statuts),
          _champTexte(
            'Confirmé par (parole, conseil, témoignage)',
            'confirme',
          ),
          _champDate(),
        ];
      case 'messages':
        return [
          _champTexte('Titre', 'titre'),
          _champTexte('Public visé', 'public'),
          _champTexte('Durée estimée (minutes)', 'duree'),
          _champTexte('Thème et passages clés', 'theme'),
          _champTexte('Accroche et introduction', 'accroche', lignes: 3),
          _champTexte('Points principaux', 'points', lignes: 3),
          _champTexte('Illustration', 'illustration', lignes: 3),
          _champTexte('Conclusion', 'conclusion', lignes: 3),
          _champLien(),
          _champDate(),
        ];
      case 'libres':
        return [
          _champTexte('Titre', 'titre'),
          _champTexte('Note', 'note', lignes: 5),
        ];
      case 'reves':
      default:
        return [
          _champTexte('Titre', 'titre'),
          _champDate(),
          _champTexte('Récit : ce qui a été vu', 'recit', lignes: 4),
          _champTexte('Symboles et versets associés', 'symboles'),
          _champTexte(
            'Interprétation (à compléter plus tard)',
            'interp',
            lignes: 3,
          ),
        ];
    }
  }

  Widget _pastille(String texte) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        decoration: BoxDecoration(
          color: PaletteNouvelle.or.withValues(alpha: 0.12),
          borderRadius: BorderRadius.circular(20),
        ),
        child: Text(
          texte,
          style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700),
        ),
      );

  /// Petit bilan privé, en haut du journal, sans rien envoyer,
  /// sans rien publier. Maquette : 4 tuiles cliquables, nombre
  /// au-dessus du libellé, tuile de l'onglet actif bordure or.
  Widget _carteBilan() {
    const tuiles = [
      ('reves', 'Rêves'),
      ('projets', 'Projets'),
      ('orientations', 'Orientations'),
      ('messages', 'Messages'),
    ];
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  Icons.lock_outlined,
                  size: 20,
                  color: CouleursTheme.orTexte(context),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    tr('Bilan privé'),
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              tr('Sur cet appareil seulement, rien n’est envoyé ni publié.'),
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
            const SizedBox(height: 12),
            // Lot 7, diagnostic 10 déc. 2026 : 4 tuiles en ligne,
            // 58 px chacune à 320 px, « Orientations » coupé en
            // « Orientat ». Deux tuiles par rangée sous 360 px.
            LayoutBuilder(
              builder: (context, contraintes) {
                Widget tuile(int i, {required bool dernier}) {
                  return Expanded(
                    child: Padding(
                      padding: EdgeInsets.only(right: dernier ? 0 : 8),
                      child: InkWell(
                        onTap: () => setState(() {
                          _onglet = i;
                          _formulaireOuvert = false;
                        }),
                        borderRadius: BorderRadius.circular(14),
                        child: Container(
                          padding: const EdgeInsets.symmetric(vertical: 9),
                          decoration: BoxDecoration(
                            color: _onglet == i
                                // Lot 5, diagnostic 10 déc. 2026 :
                                // tuile active jaune pâle fixe, texte
                                // clair du thème dessus, 1,30 pour 1
                                // en sombre. Fond doux du thème,
                                // pâle en clair, sombre en sombre.
                                ? CouleursTheme.fondDoux(context)
                                : CouleursTheme.carte(context),
                            borderRadius: BorderRadius.circular(14),
                            border: Border.all(
                              color: _onglet == i
                                  ? CouleursTheme.orIcone(context)
                                  : CouleursTheme.ligne(context),
                              width: 1.5,
                            ),
                          ),
                          child: Column(
                            children: [
                              Text(
                                '${_magasin.count(tuiles[i].$1)}',
                                style: TextStyle(
                                  fontWeight: FontWeight.w800,
                                  fontSize: 18,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                tr(tuiles[i].$2),
                                overflow: TextOverflow.ellipsis,
                                style: TextStyle(
                                  fontSize: 12,
                                  color: CouleursTheme.doux(context),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  );
                }

                if (contraintes.maxWidth < 360) {
                  return Column(
                    children: [
                      Row(
                        children: [
                          tuile(0, dernier: false),
                          tuile(1, dernier: true)
                        ],
                      ),
                      const SizedBox(height: 8),
                      Row(
                        children: [
                          tuile(2, dernier: false),
                          tuile(3, dernier: true)
                        ],
                      ),
                    ],
                  );
                }
                return Row(
                  children: [
                    for (var i = 0; i < tuiles.length; i++)
                      tuile(i, dernier: i == tuiles.length - 1),
                  ],
                );
              },
            ),
            const SizedBox(height: 8),
            Text(
              '${tr('Orientations accomplies :')} ${_magasin.accomplishedOrientations}',
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
          ],
        ),
      ),
    );
  }

  Widget _carteEntree(String categorie, Map<String, dynamic> e) {
    final dateBrute = (e['date'] ?? '').toString();
    final analysee = DateTime.tryParse(dateBrute);
    final dateLibelle = analysee == null ? dateBrute : _date(dateBrute);
    final pastilles = <Widget>[];
    if (categorie == 'orientations') {
      pastilles.add(_pastille(tr((e['type'] ?? '').toString())));
      pastilles.add(_pastille(tr((e['horizon'] ?? '').toString())));
      pastilles.add(_pastille(tr((e['statut'] ?? '').toString())));
    } else if (categorie == 'projets') {
      pastilles.add(_pastille(tr((e['horizon'] ?? '').toString())));
      pastilles.add(_pastille(tr((e['statut'] ?? '').toString())));
    }
    Widget ligneCorps(String libelle, String valeur) => valeur.isEmpty
        ? const SizedBox.shrink()
        : Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text.rich(
              TextSpan(
                children: [
                  TextSpan(
                    text: '$libelle : ',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  TextSpan(text: valeur),
                ],
              ),
            ),
          );
    final corps = <Widget>[];
    if (categorie == 'reves') {
      corps.add(Text((e['recit'] ?? '').toString()));
      corps.add(ligneCorps(tr('Symboles'), (e['symboles'] ?? '').toString()));
      if ((e['interp'] ?? '').toString().isNotEmpty) {
        corps.add(
          Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text(
              '${tr('Interprétation :')} ${(e['interp'] ?? '').toString()}',
              style: const TextStyle(fontStyle: FontStyle.italic),
            ),
          ),
        );
      }
    } else if (categorie == 'projets' || categorie == 'orientations') {
      corps.add(Text((e['description'] ?? '').toString()));
      corps.add(
          ligneCorps(tr('Confirmé par'), (e['confirme'] ?? '').toString()));
    } else if (categorie == 'libres') {
      corps.add(Text((e['note'] ?? '').toString()));
    } else {
      final meta = [
        if ((e['public'] ?? '').toString().isNotEmpty)
          '${tr('Public :')} ${e['public']}',
        if ((e['duree'] ?? '').toString().isNotEmpty) '${e['duree']} min',
      ].join(' · ');
      if (meta.isNotEmpty) {
        corps.add(
          Text(meta, style: TextStyle(color: CouleursTheme.doux(context))),
        );
      }
      if ((e['theme'] ?? '').toString().isNotEmpty) {
        corps.add(
          Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text(
              (e['theme'] ?? '').toString(),
              style: const TextStyle(
                color: PaletteNouvelle.orFonce,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        );
      }
      corps.add(ligneCorps(tr('Accroche'), (e['accroche'] ?? '').toString()));
      corps.add(ligneCorps(tr('Points'), (e['points'] ?? '').toString()));
      corps.add(
        ligneCorps(tr('Illustration'), (e['illustration'] ?? '').toString()),
      );
      corps.add(
          ligneCorps(tr('Conclusion'), (e['conclusion'] ?? '').toString()));
      final lien = (e['lien'] ?? '').toString();
      if (lien.isNotEmpty) {
        final cible = journalLinkLabel(_magasin.data, lien);
        if (cible.isNotEmpty) {
          corps.add(
            Padding(
              padding: const EdgeInsets.only(top: 4),
              child: Text(
                '${tr('Lié à :')} $cible',
                style:
                    TextStyle(color: CouleursTheme.doux(context), fontSize: 13),
              ),
            ),
          );
        }
      }
    }
    return InkWell(
      onTap: () => _ouvrirFormulaire(categorie, entree: e),
      borderRadius: BorderRadius.circular(12),
      child: Card(
        color: CouleursTheme.carte(context),
        margin: const EdgeInsets.only(bottom: 8),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      (e['titre'] ?? '').toString(),
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    dateLibelle,
                    style: TextStyle(
                        color: CouleursTheme.doux(context), fontSize: 13),
                  ),
                ],
              ),
              if (pastilles.isNotEmpty) ...[
                const SizedBox(height: 8),
                Wrap(spacing: 6, runSpacing: 6, children: pastilles),
              ],
              const SizedBox(height: 8),
              ...corps,
              const SizedBox(height: 8),
              Wrap(
                spacing: 4,
                runSpacing: 4,
                alignment: WrapAlignment.end,
                children: [
                  if (categorie == 'messages') ...[
                    TextButton.icon(
                      onPressed: () => _reprendreMessage(e),
                      icon: const Icon(Icons.play_arrow_outlined, size: 18),
                      label: Text(tr('Reprendre')),
                    ),
                    TextButton.icon(
                      onPressed: () async {
                        await Clipboard.setData(
                          ClipboardData(text: journalMessageText(e)),
                        );
                        if (mounted) _message(tr('Copié.'));
                      },
                      icon: const Icon(Icons.copy_outlined, size: 18),
                      label: Text(tr('Copier le texte')),
                    ),
                  ],
                  if (categorie == 'reves' || categorie == 'orientations')
                    TextButton.icon(
                      onPressed: () => _lierAMessage(categorie, e),
                      icon: const Icon(Icons.link_outlined, size: 18),
                      label: Text(tr('Lier à un message')),
                    ),
                  TextButton.icon(
                    onPressed: () => _ouvrirFormulaire(categorie, entree: e),
                    icon: const Icon(Icons.edit_outlined, size: 18),
                    label: Text(tr('Modifier')),
                  ),
                  TextButton.icon(
                    onPressed: () => _confirmerSuppression(categorie, e),
                    icon: const Icon(Icons.delete_outline, size: 18),
                    label: Text(tr('Supprimer')),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_formulaireOuvert) return _vueFormulaire();
    final categorie = kJournalCategories[_onglet];
    final resultats = _magasin.search(
      _recherche,
      category: _rechercheToutes ? null : categorie,
    );
    final enRecherche = _recherche.trim().isNotEmpty;
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(
          tr('Mon journal personnel'),
          style: TextStyle(
            fontFamily: 'Cinzel',
            fontSize: 28,
            fontWeight: FontWeight.w700,
            // Lot 5, diagnostic 10 déc. 2026 : titre bleu nuit
            // sur fond sombre, 1,02 pour 1.
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        _carteBilan(),
        const SizedBox(height: 12),
        SingleChildScrollView(
          padding: EdgeInsets.zero,
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              for (var i = 0; i < _libellesOnglets.length; i++)
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(tr(_libellesOnglets[i])),
                    selected: _onglet == i,
                    selectedColor: CouleursTheme.orIcone(context),
                    labelStyle: const TextStyle(
                      // Lot 4, diagnostic 10 déc. 2026 : onglet
                      // actif fond or et libellé blanc, 2,24 pour
                      // 1 en sombre et 3,63 pour 1 en clair.
                      // Bleu nuit sur or, 8,10 pour 1 en sombre
                      // et 5,00 pour 1 en clair.
                      color: PaletteNouvelle.bleuNuit,
                      fontWeight: FontWeight.w700,
                    ),
                    onSelected: (_) => setState(() {
                      _onglet = i;
                      _formulaireOuvert = false;
                    }),
                  ),
                ),
            ],
          ),
        ),
        const SizedBox(height: 8),
        Text(
          '${tr('Mon journal')} • ${tr(_libellesOnglets[_onglet])}',
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 13,
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 12),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: TextField(
                controller: _rechercheControleur,
                style: TextStyle(color: CouleursTheme.encre(context)),
                onChanged: (v) => setState(() => _recherche = v),
                decoration: InputDecoration(
                  hintText: tr('Rechercher par mot, date, catégorie…'),
                  prefixIcon: const Icon(Icons.search_outlined),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none,
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            SizedBox(
              height: 52,
              child: FilledButton(
                onPressed: _ouvrirFeuilleNouvelleNote,
                style: FilledButton.styleFrom(
                  backgroundColor: CouleursTheme.orIcone(context),
                  // Lot 4, diagnostic 10 déc. 2026 : blanc sur
                  // or, 2,24 pour 1 en sombre et 3,63 pour 1 en
                  // clair. Bleu nuit sur or, 8,10 pour 1 en
                  // sombre et 5,00 pour 1 en clair.
                  foregroundColor: Colors.white,
                ),
                child: Text(tr('+ Nouvelle note')),
              ),
            ),
          ],
        ),
        if (enRecherche) ...[
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: Text(
                  '${resultats.length} ${resultats.length == 1 ? tr('résultat') : tr('résultats')}',
                ),
              ),
              TextButton(
                onPressed: () =>
                    setState(() => _rechercheToutes = !_rechercheToutes),
                child: Text(
                  _rechercheToutes
                      ? tr('Toutes les catégories')
                      : tr('Cet onglet seulement'),
                ),
              ),
            ],
          ),
        ],
        const SizedBox(height: 12),
        if (resultats.isEmpty)
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Text(
                enRecherche
                    ? tr('Aucun résultat pour cette recherche.')
                    : tr('Aucune entrée pour le moment.'),
                textAlign: TextAlign.center,
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ),
          )
        else
          for (final (catEntree, e) in resultats) ...[
            if (enRecherche && _rechercheToutes)
              Padding(
                padding: const EdgeInsets.only(bottom: 4),
                child: Text(
                  tr(kJournalCategoryLabels[catEntree]!),
                  style: const TextStyle(
                    fontSize: 12,
                    color: PaletteNouvelle.orFonce,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            _carteEntree(catEntree, e),
          ],
        const SizedBox(height: 16),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            TextButton.icon(
              onPressed: _exporter,
              icon: const Icon(Icons.upload_outlined, size: 15),
              label: Text(tr('Exporter')),
            ),
            TextButton.icon(
              onPressed: _importer,
              icon: const Icon(Icons.download_outlined, size: 15),
              label: Text(tr('Importer')),
            ),
          ],
        ),
      ],
    );
  }

  /// Vue formulaire séparée, maquette : retour à la liste,
  /// rattachement, titre court, Enregistrer et Annuler.
  Widget _vueFormulaire() {
    final libelle =
        kJournalCategoryLabels[_formulaireCategorie] ?? _formulaireCategorie;
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton(
            onPressed: _fermerFormulaire,
            child: Text(tr('Retour à la liste')),
          ),
        ),
        Card(
          key:
              ValueKey('${_modificationId ?? 'nouveau'}-$_formulaireCategorie'),
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Form(
              key: _formulaire,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${_formulaireNouveau ? tr('Nouveau') : tr('Modifier')} : ${tr(libelle)}',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${tr('Mon journal')} • ${tr(libelle)}',
                    style: TextStyle(
                      color: CouleursTheme.doux(context),
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  if (_repriseEtape.isNotEmpty) ...[
                    const SizedBox(height: 8),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: PaletteNouvelle.or.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(
                          color: PaletteNouvelle.or.withValues(alpha: 0.4),
                        ),
                      ),
                      child: Text(
                        '${tr('Reprise : prochaine étape,')} ${tr(_repriseEtape)}.',
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                    ),
                  ],
                  const SizedBox(height: 12),
                  ..._champsFormulaire(),
                  Row(
                    children: [
                      Expanded(
                        child: SizedBox(
                          height: 52,
                          child: FilledButton(
                            onPressed: _enregistrerFormulaire,
                            child: Text(tr('Enregistrer')),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      SizedBox(
                        height: 52,
                        child: OutlinedButton(
                          onPressed: _fermerFormulaire,
                          child: Text(tr('Annuler')),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}
