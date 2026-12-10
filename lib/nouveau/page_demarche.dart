// Page Démarche administrative, lot « tout conforme », 1er déc.
// 2026, maquette b8f783a : 3 onglets, feuille de choix du type,
// mêmes 2 pièces pour tous les types, champ Motif ou précision,
// bouton Envoyer la demande désactivé sans type, statuts dont
// Validée, bouton Valider sur les demandes reçues. Les demandes
// restent privées, visibles seulement par le membre et la
// structure. Le serveur reçoit l'objet (titre du type) et la
// description (motif), comme avant, sans champ nouveau.
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../i18n.dart';
import '../print_doc.dart';
import 'grille.dart';
import 'palette.dart';

/// Démarches, mêmes libellés, descriptions et exemples de motif
/// que la maquette. Les clés `type` sont celles du serveur.
const _demarches = [
  (
    type: 'attestation_membre',
    titre: 'Attestation de membre',
    description: "Justificatif d'appartenance à la structure",
    motif: "Précisez l’établissement concerné...",
  ),
  (
    type: 'certificat_etablissement',
    titre: "Certificat d'établissement",
    description: "Rattachement à un établissement de la structure",
    motif: "Précisez l’établissement concerné...",
  ),
  (
    type: 'absence',
    titre: 'Absence',
    description: 'Signaler une absence à un camp ou à un programme',
    motif: 'Précisez le camp ou le programme concerné...',
  ),
  (
    type: 'autre_secretariat',
    titre: 'Autre demande',
    description: 'Demande particulière à la structure',
    motif: 'Décrivez votre demande...',
  ),
];

/// Pièces requises, les mêmes pour tous les types, maquette.
final _piecesRequises = [
  tr('Carte de membre à jour'),
  tr('Justificatif de cotisation'),
];

/// Libellé d'affichage d'un statut brut du serveur.
String _libelleStatut(String brut) {
  switch (brut.toLowerCase()) {
    case 'validée':
    case 'validee':
    case 'terminée':
    case 'terminee':
      return tr('Validée');
    case 'reçue':
    case 'recue':
      return tr('Reçue');
    case 'en cours':
      return tr('En cours');
    default:
      if (brut.isEmpty) return tr('Reçue');
      return brut[0].toUpperCase() + brut.substring(1);
  }
}

({String type, String titre, String description, String motif}) _infoType(
  String type,
) =>
    _demarches.firstWhere(
      (d) => d.type == type,
      orElse: () => (
        type: type,
        titre: type,
        description: '',
        motif: 'Décrivez votre demande...',
      ),
    );

class PageDemarches extends StatefulWidget {
  const PageDemarches({super.key});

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
  final _motif = TextEditingController();

  /// Pièces jointes, par nom de pièce requise.
  final _piecesJointes = <String, PieceJointeDemarche>{};

  bool get _estAdmin =>
      api.role == 'admin_general' || api.role == 'admin_etablissement';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _motif.dispose();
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

  String _dateCourte(DateTime d) {
    final jj = d.day.toString().padLeft(2, '0');
    final mm = d.month.toString().padLeft(2, '0');
    return isEn ? '$mm/$jj/${d.year}' : '$jj/$mm/${d.year}';
  }

  String _dateLue(String brut) {
    final d = DateTime.tryParse(brut);
    if (d == null) return '';
    return _dateCourte(d);
  }

  /// Feuille « Choisir une démarche », maquette : 4 lignes
  /// titre et description, coche sur le type choisi, Fermer.
  Future<void> _choisirType() async {
    final choisi = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (ctx) => SingleChildScrollView(
        child: Padding(
          padding: EdgeInsets.fromLTRB(
            16,
            10,
            16,
            18 + MediaQuery.paddingOf(ctx).bottom,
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
              tr('Choisir une démarche'),
              style: TextStyle(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 8),
            for (final d in _demarches)
              Card(
                color: _typeChoisi == d.type
                    ? CouleursTheme.fondDoux(context)
                    : CouleursTheme.carte(context),
                margin: const EdgeInsets.only(bottom: 8),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: BorderSide(
                    color: _typeChoisi == d.type
                        ? CouleursTheme.orIcone(context)
                        : CouleursTheme.ligne(context),
                  ),
                ),
                child: ListTile(
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 8,
                  ),
                  leading: _Pastille(_iconeType(d.type)),
                  title: Text(
                    tr(d.titre),
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  subtitle: Text(tr(d.description)),
                  trailing: _typeChoisi == d.type
                      ? Icon(
                          Icons.check_circle,
                          color: CouleursTheme.orIcone(context),
                          size: 18,
                        )
                      : null,
                  onTap: () => Navigator.of(ctx).pop(d.type),
                ),
              ),
            const SizedBox(height: 2),
            Center(
              child: TextButton(
                onPressed: () => Navigator.of(ctx).pop(),
                style: TextButton.styleFrom(
                  foregroundColor: CouleursTheme.orIcone(context),
                  minimumSize: const Size(0, 40),
                  padding: const EdgeInsets.symmetric(
                    horizontal: 18,
                    vertical: 10,
                  ),
                  shape: const StadiumBorder(),
                  textStyle: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                child: Text(tr('Fermer')),
              ),
            ),
          ],
        ),
      ),
      ),
    );
    if (choisi == null || !mounted) return;
    setState(() => _typeChoisi = choisi);
  }

  Future<void> _ajouterPiece(String piece) async {
    final choix = await FilePicker.platform.pickFiles(
      withData: true,
    );
    final fichier = choix?.files.single;
    final octets = fichier?.bytes;
    if (fichier == null || octets == null) return;
    if (octets.length > 5 * 1024 * 1024) {
      _dire(tr('Pièce trop volumineuse : 5 Mo au plus.'));
      return;
    }
    setState(() {
      _piecesJointes[piece] =
          PieceJointeDemarche(nom: fichier.name, octets: octets);
    });
  }

  Future<void> _deposer() async {
    final type = _typeChoisi;
    if (type == null) return;
    if (_motif.text.trim().isEmpty) {
      _dire(tr('Indiquez le motif ou la précision.'));
      return;
    }
    if (!api.isConnected) {
      _dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      await api.creerDemandeAdministrative(
        type: type,
        objet: _infoType(type).titre,
        description: _motif.text.trim(),
        pieces: _piecesJointes.values.toList(),
      );
      if (!mounted) return;
      setState(() {
        _occupe = false;
        _typeChoisi = null;
        _motif.clear();
        _piecesJointes.clear();
      });
      _dire(tr('Demande envoyée à la structure.'));
      await _charger();
    } catch (e) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(
          e is ApiException
              ? e.message
              : tr('Envoi impossible pour le moment. Réessaie plus tard.'),
        );
      }
    }
  }

  /// Bouton « Valider » des demandes reçues, maquette : le
  /// statut serveur passe à « terminée », affichée « Validée ».
  /// Le serveur n'accepte que reçue, en cours, terminée :
  /// envoyer « validée » donnait toujours une erreur 400.
  Future<void> _valider(Map<String, dynamic> demande) async {
    try {
      await api.modifierStatutDemandeAdministrative(
        (demande['id'] ?? '').toString(),
        'terminée',
      );
      _dire(tr('Demande validée.'));
      await _charger();
    } catch (_) {
      _dire(tr('Validation impossible pour le moment.'));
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
      _dire(tr('Pièce indisponible pour le moment.'));
    }
  }

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 3,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: EdgeInsets.fromLTRB(
              Grille.margePage,
              Grille.margePage,
              Grille.margePage,
              0,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Démarche administrative'),
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 12),
                _OngletsPilule(
                  onglets: [
                    Tab(text: tr('Nouvelle demande')),
                    Tab(text: tr('Mes demandes')),
                    Tab(text: tr('Demandes reçues')),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Expanded(
            child: TabBarView(
              children: [
                _panneauNouvelle(),
                _panneauMesDemandes(),
                _panneauRecues(),
              ],
            ),
          ),
        ],
      ),
    );
  }

  EdgeInsets get _margesPanneau => EdgeInsets.fromLTRB(
        Grille.margePage,
        0,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      );

  /// Onglet « Nouvelle demande », maquette : carte du type,
  /// carte des pièces, motif, Envoyer la demande.
  Widget _panneauNouvelle() {
    final info = _typeChoisi == null ? null : _infoType(_typeChoisi!);
    final jointes = _piecesJointes.length;
    return ListView(
      padding: _margesPanneau,
      children: [
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(Grille.carte),
            child: Row(
              children: [
                const _Pastille(LucideIcons.fileText),
                const SizedBox(width: 11),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tr('Type de démarche'),
                        style: TextStyle(
                          color: CouleursTheme.doux(context),
                          fontSize: 13,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        info == null
                            ? tr('Aucun type choisi')
                            : tr(info.titre),
                        style: TextStyle(
                          fontWeight: info == null
                              ? FontWeight.w600
                              : FontWeight.w700,
                          color: info == null
                              ? CouleursTheme.doux(context)
                              : CouleursTheme.encre(context),
                        ),
                      ),
                    ],
                  ),
                ),
                OutlinedButton(
                  onPressed: _choisirType,
                  style: OutlinedButton.styleFrom(
                    foregroundColor: CouleursTheme.orIcone(context),
                    minimumSize: const Size(0, 38),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 7,
                    ),
                  ),
                  child: Text(
                    info == null ? tr('Choisir ▾') : tr('Changer ▾'),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(Grille.carte),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        tr('Pièces justificatives requises'),
                        style: const TextStyle(fontWeight: FontWeight.w800),
                      ),
                    ),
                    _PastilleAmbre(
                      info == null
                          ? tr('En attente du type')
                          : '$jointes / 2 ${tr('jointes')}',
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  info == null
                      ? tr('Choisis un type de démarche, les pièces requises s’affichent aussitôt.')
                      : '${tr('Pièces pour :')} ${tr(info.titre)}',
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
                if (info != null) ...[
                  const SizedBox(height: 8),
                  for (final piece in _piecesRequises)
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      leading: Icon(
                        _piecesJointes.containsKey(piece)
                            ? LucideIcons.circleCheck
                            : LucideIcons.paperclip,
                        size: 18,
                        color: _piecesJointes.containsKey(piece)
                            ? CouleursTheme.orIcone(context)
                            : CouleursTheme.encre(context),
                      ),
                      title: Text(tr(piece)),
                      subtitle: _piecesJointes.containsKey(piece)
                          ? Text(_piecesJointes[piece]!.nom)
                          : null,
                      trailing: _piecesJointes.containsKey(piece)
                          ? IconButton(
                              icon: const Icon(Icons.close, size: 18),
                              onPressed: () => setState(
                                () => _piecesJointes.remove(piece),
                              ),
                            )
                          : TextButton(
                              onPressed: () => _ajouterPiece(piece),
                              child: Text(tr('Joindre')),
                            ),
                      onTap: _piecesJointes.containsKey(piece)
                          ? null
                          : () => _ajouterPiece(piece),
                    ),
                ],
                const SizedBox(height: 10),
                TextField(
                  controller: _motif,
                  maxLines: 3,
                  decoration: InputDecoration(
                    labelText: tr('Motif ou précision'),
                    hintText: info == null
                        ? tr('Choisis d’abord un type de démarche...')
                        : tr(info.motif),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: CouleursTheme.carte(context),
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: FilledButton(
                    onPressed:
                        (_typeChoisi == null || _occupe) ? null : _deposer,
                    child: Text(tr('Envoyer la demande')),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _panneauMesDemandes() {
    return ListView(
      padding: _margesPanneau,
      children: [
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_demandes.isEmpty)
          _Vide(tr('Aucune demande pour le moment.'))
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

  Widget _panneauRecues() {
    return ListView(
      padding: _margesPanneau,
      children: [
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_recues.isEmpty)
          _Vide(tr('Aucune demande reçue.'))
        else
          for (final d in _recues)
            _LigneRecue(
              demande: d,
              onValider: _libelleStatut((d['statut'] ?? '').toString()) ==
                      tr('Validée')
                  ? null
                  : () => _valider(d),
            ),
      ],
    );
  }
}

/// Onglets en pilules, maquette : conteneur blanc à bordure,
/// rayon 999, padding 4 ; boutons 32 px, rayon 999, actif fond
/// or #B47B17, texte blanc, poids 700, sans ombre.
class _OngletsPilule extends StatelessWidget {
  const _OngletsPilule({required this.onglets});
  final List<Tab> onglets;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(999),
      ),
      padding: const EdgeInsets.all(4),
      child: TabBar(
        dividerColor: Colors.transparent,
        indicator: BoxDecoration(
          color: CouleursTheme.orIcone(context),
          borderRadius: BorderRadius.circular(999),
        ),
        indicatorSize: TabBarIndicatorSize.tab,
        // Lot 4, diagnostic 10 déc. 2026 : blanc sur or, 2,0
        // pour 1 en clair. Bleu nuit sur or, 8,10 pour 1 en
        // sombre et 5,00 pour 1 en clair, dans les deux modes.
        labelColor: PaletteNouvelle.bleuNuit,
        unselectedLabelColor: CouleursTheme.doux(context),
        labelStyle: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w700,
        ),
        unselectedLabelStyle: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
        ),
        labelPadding: const EdgeInsets.symmetric(horizontal: 6, vertical: 9),
        tabs: onglets,
      ),
    );
  }
}

/// Pastille maquette, comme les lignes de l'Espace structure :
/// 36 px, fond gris bleu #EEF2F9, bordure #E5E9F0, rayon 10,
/// icône or #B47B17, 18 px.
class _Pastille extends StatelessWidget {
  const _Pastille(this.icone);
  final IconData icone;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 36,
      height: 36,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: CouleursTheme.pastille(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Icon(icone, color: CouleursTheme.orIcone(context), size: 18),
    );
  }
}

/// Icône de la feuille, maquette : document, bâtiment,
/// calendrier, bulle.
IconData _iconeType(String type) {
  switch (type) {
    case 'certificat_etablissement':
      return LucideIcons.building;
    case 'absence':
      return LucideIcons.calendar;
    case 'autre_secretariat':
      return LucideIcons.messageCircle;
    case 'attestation_membre':
    default:
      return LucideIcons.fileText;
  }
}

class _PastilleAmbre extends StatelessWidget {
  const _PastilleAmbre(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: const Color(0xFFFEF3C7),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        texte,
        style: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w700,
          color: Color(0xFFB45309),
        ),
      ),
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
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
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(
        title: Text(tr('Chargement impossible.')),
        subtitle: Text(tr('Vérifiez votre connexion, puis réessayez.')),
        trailing: TextButton(
          onPressed: reessayer,
          child: Text(tr('Réessayer')),
        ),
      ),
    );
  }
}

class _LigneDemande extends StatelessWidget {
  const _LigneDemande({
    required this.demande,
    required this.date,
    required this.onTelechargerPiece,
  });
  final Map<String, dynamic> demande;
  final String date;
  final ValueChanged<Map<String, dynamic>> onTelechargerPiece;

  @override
  Widget build(BuildContext context) {
    final pieces = (demande['pieces'] as List?) ?? [];
    final reponse = (demande['reponse'] ?? '').toString();
    final libelle = (demande['libelle'] ?? '').toString();
    final titre = libelle.isNotEmpty
        ? libelle
        : _infoType((demande['type'] ?? '').toString()).titre;
    final statut = _libelleStatut((demande['statut'] ?? '').toString());
    final validee = statut == tr('Validée');
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const _Pastille(LucideIcons.fileText),
                const SizedBox(width: 11),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tr(titre),
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                      if (date.isNotEmpty) ...[
                        const SizedBox(height: 2),
                        Text(
                          '${tr('Soumise le')} $date',
                          style: TextStyle(
                            color: CouleursTheme.doux(context),
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: validee
                        ? const Color(0xFFCCFBF1)
                        : const Color(0xFFFEF3C7),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    tr(statut),
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: validee
                          ? const Color(0xFF0F766E)
                          : const Color(0xFFB45309),
                    ),
                  ),
                ),
              ],
            ),
            if (reponse.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text('${tr('Réponse :')} $reponse'),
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
                          (piece['nom'] ?? tr('pièce')).toString(),
                          style: const TextStyle(fontSize: 13),
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ],
        ),
      ),
    );
  }
}

/// Ligne nominative des demandes reçues, maquette : nom du
/// demandeur, type et établissement, bouton « Valider ».
/// Le serveur ne renvoie pas toujours le nom ni
/// l'établissement : on lit plusieurs clés possibles et on
/// replie sur le libellé et l'objet quand elles manquent.
class _LigneRecue extends StatelessWidget {
  const _LigneRecue({required this.demande, this.onValider});
  final Map<String, dynamic> demande;
  final VoidCallback? onValider;

  static String _premier(
    Map<String, dynamic> demande,
    List<String> cles,
  ) {
    for (final cle in cles) {
      final valeur = (demande[cle] ?? '').toString().trim();
      if (valeur.isNotEmpty) return valeur;
    }
    return '';
  }

  @override
  Widget build(BuildContext context) {
    final libelle = (demande['libelle'] ?? '').toString();
    final titre = libelle.isNotEmpty
        ? libelle
        : _infoType((demande['type'] ?? '').toString()).titre;
    final nom = _premier(demande, [
      'demandeur_nom',
      'nom_demandeur',
      'membre_nom',
      'demandeur',
      'nom',
    ]);
    final etablissement = _premier(demande, [
      'etablissement',
      'etablissement_nom',
      'nom_etablissement',
    ]);
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    nom.isNotEmpty
                        ? nom
                        : (demande['objet'] ?? '').toString(),
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 2),
                  Text.rich(
                    TextSpan(
                      children: [
                        TextSpan(text: tr(titre)),
                        if (etablissement.isNotEmpty)
                          TextSpan(text: ' · $etablissement'),
                      ],
                    ),
                    style: TextStyle(
                      color: CouleursTheme.doux(context),
                      fontSize: 13,
                    ),
                  ),
                ],
              ),
            ),
            if (onValider != null)
              FilledButton(
                onPressed: onValider,
                child: Text(tr('Valider')),
              ),
          ],
        ),
      ),
    );
  }
}
