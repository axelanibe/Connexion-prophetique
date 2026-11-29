// Page Démarche administrative, 9 points, point 8, 28 nov. 2026.
// 4 démarches décidées par délégation, chacune avec les pièces
// à fournir écrites avant de commencer, dépôt avec pièces
// jointes, suivi Reçue, En cours, Terminée. Les demandes restent
// privées, visibles seulement par le membre et la structure.
// Entrée dans le tiroir et carte dans Plus, retrouvable par la
// recherche du tiroir. États chargement, vide, erreur et hors
// connexion.
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../print_doc.dart';
import 'grille.dart';
import 'palette.dart';

/// Démarches, mêmes libellés et pièces que le serveur.
const _demarches = [
  (
    type: 'attestation_membre',
    titre: 'Attestation de membre',
    pieces: ['Carte de membre'],
  ),
  (
    type: 'certificat_etablissement',
    titre: "Certificat d'établissement",
    pieces: ["Pièce d'identité", "Justificatif d'appartenance à l'établissement"],
  ),
  (
    type: 'absence',
    titre: 'Absence',
    pieces: ['Motif écrit', 'Justificatif si disponible'],
  ),
  (
    type: 'autre_secretariat',
    titre: 'Autre demande au secrétariat',
    pieces: ['Pièce jointe si utile'],
  ),
];

const _statuts = ['reçue', 'en cours', 'terminée'];

class PageDemarches extends StatefulWidget {
  const PageDemarches({super.key, this.poussee = false});

  /// Poussée depuis l'accueil admin : la page se donne son
  /// Scaffold et sa barre avec retour, sinon elle reste nue
  /// comme contenu d'onglet (racine). Sans Scaffold, les
  /// ListTile (Ink) n'ont pas de Material et tout ce qui suit
  /// la description devient une zone grise en production.
  final bool poussee;

  @override
  State<PageDemarches> createState() => _PageDemarchesState();
}

class _PageDemarchesState extends State<PageDemarches> {
  var _charge = false;
  var _erreur = false;
  var _occupe = false;
  List<Map<String, dynamic>> _demandes = [];
  List<Map<String, dynamic>> _recues = [];
  String? _typeChoisi;
  final _objet = TextEditingController();
  final _description = TextEditingController();
  var _urgente = false;
  DateTime? _debutAbsence;
  DateTime? _finAbsence;
  final _pieces = <PieceJointeDemarche>[];

  bool get _estAdmin =>
      api.role == 'admin_general' || api.role == 'admin_etablissement';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _objet.dispose();
    _description.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    try {
      final demandes = await api.fetchMesDemandesAdministratives();
      var recues = <Map<String, dynamic>>[];
      if (_estAdmin) {
        recues = await api.fetchDemandesAdministrativesAdmin();
      }
      if (!mounted) return;
      setState(() {
        _demandes = demandes;
        _recues = recues;
        _charge = true;
      });
    } catch (_) {
      if (mounted) {
        setState(() {
          _charge = true;
          _erreur = true;
        });
      }
    }
  }

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  String _dateCourte(DateTime d) =>
      '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  String _dateLue(String brut) {
    final d = DateTime.tryParse(brut);
    if (d == null) return '';
    return _dateCourte(d);
  }

  Future<void> _choisirDate(bool debut) async {
    final choisie = await showDatePicker(
      context: context,
      initialDate: DateTime.now(),
      firstDate: DateTime(2019),
      lastDate: DateTime(2100),
    );
    if (choisie == null) return;
    setState(() {
      if (debut) {
        _debutAbsence = choisie;
      } else {
        _finAbsence = choisie;
      }
    });
  }

  Future<void> _ajouterPiece() async {
    if (_pieces.length >= 3) {
      _dire('3 pièces jointes au plus.');
      return;
    }
    final choix = await FilePicker.platform.pickFiles(
      withData: true,
    );
    final fichier = choix?.files.single;
    final octets = fichier?.bytes;
    if (fichier == null || octets == null) return;
    if (octets.length > 5 * 1024 * 1024) {
      _dire('Pièce trop volumineuse : 5 Mo au plus.');
      return;
    }
    setState(() {
      _pieces.add(PieceJointeDemarche(nom: fichier.name, octets: octets));
    });
  }

  Future<void> _deposer() async {
    final type = _typeChoisi;
    if (type == null) {
      _dire('Choisissez une démarche.');
      return;
    }
    if (_objet.text.trim().isEmpty || _description.text.trim().isEmpty) {
      _dire('Indiquez l’objet et la description.');
      return;
    }
    if (type == 'absence' && (_debutAbsence == null || _finAbsence == null)) {
      _dire('Les dates de l’absence sont obligatoires.');
      return;
    }
    if (type == 'absence' &&
        _finAbsence!.isBefore(_debutAbsence!)) {
      _dire('La date de fin est avant la date de début.');
      return;
    }
    if (!api.isConnected) {
      _dire('Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
      return;
    }
    setState(() => _occupe = true);
    try {
      await api.creerDemandeAdministrative(
        type: type,
        objet: _objet.text.trim(),
        description: _description.text.trim(),
        urgente: _urgente,
        dateDebut: _debutAbsence == null
            ? null
            : _debutAbsence!.toIso8601String().substring(0, 10),
        dateFin: _finAbsence == null
            ? null
            : _finAbsence!.toIso8601String().substring(0, 10),
        pieces: _pieces,
      );
      if (!mounted) return;
      setState(() {
        _occupe = false;
        _typeChoisi = null;
        _objet.clear();
        _description.clear();
        _urgente = false;
        _debutAbsence = null;
        _finAbsence = null;
        _pieces.clear();
      });
      _dire('Demande envoyée à la structure.');
      await _charger();
    } catch (e) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(
          e is ApiException
              ? e.message
              : 'Envoi impossible pour le moment. Réessaie plus tard.',
        );
      }
    }
  }

  Future<void> _changerStatut(Map<String, dynamic> demande) async {
    final statut = await showDialog<String>(
      context: context,
      builder: (ctx) => SimpleDialog(
        title: const Text('Changer le statut'),
        children: [
          for (final s in _statuts)
            SimpleDialogOption(
              onPressed: () => Navigator.pop(ctx, s),
              child: Text(s),
            ),
        ],
      ),
    );
    if (statut == null || !mounted) return;
    try {
      await api.modifierStatutDemandeAdministrative(
        (demande['id'] ?? '').toString(),
        statut,
      );
      _dire('Statut mis à jour.');
      await _charger();
    } catch (_) {
      _dire('Mise à jour impossible pour le moment.');
    }
  }

  Future<void> _telechargerPiece(
    Map<String, dynamic> demande,
    Map<String, dynamic> piece,
  ) async {
    final nom = (piece['nom'] ?? 'pièce').toString();
    try {
      final octets = await api.telechargerPieceDemarche(
        (demande['id'] ?? '').toString(),
        (piece['fichier_id'] ?? '').toString(),
      );
      if (!mounted) return;
      await downloadBytesFile(nom, octets, 'application/octet-stream');
    } catch (_) {
      _dire('Pièce indisponible pour le moment.');
    }
  }

  @override
  Widget build(BuildContext context) {
    final titres = [
      'Nouvelle demande',
      'Mes demandes',
      if (_estAdmin) 'Demandes reçues',
    ];
    final contenu = DefaultTabController(
      length: titres.length,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (!widget.poussee)
            const Padding(
              padding: EdgeInsets.fromLTRB(
                Grille.margePage,
                Grille.margePage,
                Grille.margePage,
                8,
              ),
              child: Text(
                'Démarche administrative',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.w700,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
            ),
          TabBar(
            labelColor: PaletteNouvelle.bleuNuit,
            unselectedLabelColor: Colors.black54,
            indicatorColor: PaletteNouvelle.or,
            tabs: [for (final t in titres) Tab(text: t)],
          ),
          Expanded(
            child: TabBarView(
              children: [
                _ongletNouvelleDemande(),
                _ongletMesDemandes(),
                if (_estAdmin) _ongletDemandesRecues(),
              ],
            ),
          ),
        ],
      ),
    );
    if (!widget.poussee) return contenu;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: const Text(
          'Démarche administrative',
          style: TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: contenu,
    );
  }

  EdgeInsets _margesOnglet(BuildContext context) => EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      );

  Widget _ongletNouvelleDemande() {
    return ListView(
      padding: _margesOnglet(context),
      children: [
        for (final d in _demarches)
          _CarteDemarche(
            titre: d.titre,
            pieces: d.pieces,
            choisie: _typeChoisi == d.type,
            onTap: () => setState(() => _typeChoisi = d.type),
          ),
        const SizedBox(height: Grille.titreContenu),
        TextField(
          controller: _objet,
          decoration: const InputDecoration(
            labelText: 'Objet',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: Grille.tuile),
        TextField(
          controller: _description,
          maxLines: 3,
          decoration: const InputDecoration(
            labelText: 'Description',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: Grille.tuile),
        SwitchListTile(
          title: const Text('Demande urgente'),
          value: _urgente,
          onChanged: (v) => setState(() => _urgente = v),
        ),
        if (_typeChoisi == 'absence') ...[
          Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: () => _choisirDate(true),
                  child: Text(
                    _debutAbsence == null
                        ? 'Date de début'
                        : _dateCourte(_debutAbsence!),
                  ),
                ),
              ),
              const SizedBox(width: Grille.tuile),
              Expanded(
                child: OutlinedButton(
                  onPressed: () => _choisirDate(false),
                  child: Text(
                    _finAbsence == null
                        ? 'Date de fin'
                        : _dateCourte(_finAbsence!),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: Grille.tuile),
        ],
        Row(
          children: [
            Expanded(
              child: OutlinedButton.icon(
                onPressed: _ajouterPiece,
                icon: const Icon(LucideIcons.paperclip, size: 18),
                label: Text('Joindre une pièce (${_pieces.length}/3)'),
              ),
            ),
          ],
        ),
        for (final piece in _pieces)
          ListTile(
            leading: const Icon(LucideIcons.fileText, size: 18),
            title: Text(piece.nom),
            trailing: IconButton(
              icon: const Icon(Icons.close, size: 18),
              onPressed: () => setState(() => _pieces.remove(piece)),
            ),
          ),
        const SizedBox(height: Grille.tuile),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton(
            onPressed: _occupe ? null : _deposer,
            child: const Text('Commencer une démarche'),
          ),
        ),
      ],
    );
  }

  Widget _ongletMesDemandes() {
    return ListView(
      padding: _margesOnglet(context),
      children: [
        const Text(
          'Vos demandes sont privées : vous seul et la structure les voyez.',
          style: TextStyle(color: Colors.black54),
        ),
        const SizedBox(height: Grille.tuile),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_demandes.isEmpty)
          const _Vide('Aucune demande pour le moment.')
        else
          for (final d in _demandes)
            _LigneDemande(
              demande: d,
              date: _dateLue((d['cree_le'] ?? '').toString()),
              onTelechargerPiece: (piece) => _telechargerPiece(d, piece),
            ),
      ],
    );
  }

  Widget _ongletDemandesRecues() {
    return ListView(
      padding: _margesOnglet(context),
      children: [
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_recues.isEmpty)
          const _Vide('Aucune demande reçue.')
        else
          for (final d in _recues)
            _LigneDemande(
              demande: d,
              date: _dateLue((d['cree_le'] ?? '').toString()),
              onTelechargerPiece: (piece) => _telechargerPiece(d, piece),
              onChangerStatut: () => _changerStatut(d),
            ),
      ],
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: ListTile(title: Text(texte)),
    );
  }
}

class _Erreur extends StatelessWidget {
  const _Erreur({required this.reessayer});
  final VoidCallback reessayer;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: ListTile(
        title: const Text('Chargement impossible.'),
        subtitle: const Text('Vérifiez votre connexion, puis réessayez.'),
        trailing: TextButton(
          onPressed: reessayer,
          child: const Text('Réessayer'),
        ),
      ),
    );
  }
}

class _CarteDemarche extends StatelessWidget {
  const _CarteDemarche({
    required this.titre,
    required this.pieces,
    required this.choisie,
    this.onTap,
  });
  final String titre;
  final List<String> pieces;
  final bool choisie;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: choisie ? const Color(0xFFFBF3D5) : Colors.white,
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(
          color: choisie ? PaletteNouvelle.or : const Color(0xFFE3E7EE),
        ),
      ),
      child: ListTile(
        leading: const Icon(LucideIcons.fileText,
            color: PaletteNouvelle.bleuNuit),
        title: Text(titre),
        subtitle: Text('Pièces : ${pieces.join(', ')}'),
        trailing: choisie
            ? const Icon(LucideIcons.circleCheck,
                color: PaletteNouvelle.orFonce)
            : const Icon(LucideIcons.chevronRight, color: Colors.grey),
        onTap: onTap,
      ),
    );
  }
}

class _LigneDemande extends StatelessWidget {
  const _LigneDemande({
    required this.demande,
    required this.date,
    required this.onTelechargerPiece,
    this.onChangerStatut,
  });
  final Map<String, dynamic> demande;
  final String date;
  final ValueChanged<Map<String, dynamic>> onTelechargerPiece;
  final VoidCallback? onChangerStatut;

  @override
  Widget build(BuildContext context) {
    final pieces = (demande['pieces'] as List?) ?? [];
    final reponse = (demande['reponse'] ?? '').toString();
    final debut = (demande['date_debut'] ?? '').toString();
    final fin = (demande['date_fin'] ?? '').toString();
    return Card(
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    (demande['objet'] ?? '').toString(),
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFBF3D5),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    (demande['statut'] ?? '').toString(),
                    style: const TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              [
                (demande['libelle'] ?? '').toString(),
                if (date.isNotEmpty) date,
                if (debut.isNotEmpty && fin.isNotEmpty) '$debut au $fin',
                if ((demande['urgente'] ?? false) == true) 'Urgente',
              ].join(' · '),
              style: const TextStyle(color: Colors.black54, fontSize: 13),
            ),
            if (reponse.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text('Réponse : $reponse'),
            ],
            if (pieces.isNotEmpty) ...[
              const SizedBox(height: 4),
              for (final piece in pieces)
                InkWell(
                  onTap: () => onTelechargerPiece(
                    Map<String, dynamic>.from(piece as Map),
                  ),
                  child: Row(
                    children: [
                      const Icon(LucideIcons.paperclip, size: 16),
                      const SizedBox(width: 4),
                      Expanded(
                        child: Text(
                          (piece['nom'] ?? 'pièce').toString(),
                          style: const TextStyle(fontSize: 13),
                        ),
                      ),
                    ],
                  ),
                ),
            ],
            if (onChangerStatut != null) ...[
              const SizedBox(height: Grille.tuile),
              OutlinedButton(
                onPressed: onChangerStatut,
                child: const Text('Changer le statut'),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
