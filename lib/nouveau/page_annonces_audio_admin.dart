// Liste de gestion des annonces audio, maquette appliquée
// 29 nov. 2026. La publication reste par le studio Publier,
// mode Audio. Ici, la structure retire une annonce (actif
// false, rien d'effacé) ou la reprogramme. Les méthodes
// existaient dans api.dart, aucune page ne les appelait.
// Aucune route serveur nouvelle.
import 'package:flutter/material.dart';

import '../api.dart';
import 'modeles_profil.dart';
import 'page_espace_admin.dart';

/// Une annonce audio, liste administrateur.
class AnnonceAudioAdmin {
  const AnnonceAudioAdmin({
    required this.id,
    required this.titre,
    this.programmeeLe,
    this.publieeLe,
    this.actif = true,
    this.brouillon = false,
  });
  final String id;
  final String titre;
  final DateTime? programmeeLe;
  final DateTime? publieeLe;
  final bool actif;

  /// Brouillon du studio, 29 nov. 2026 : visible ici, avec un
  /// bouton Publier, comme les actualités.
  final bool brouillon;

  factory AnnonceAudioAdmin.depuisJson(Map<String, dynamic> j) =>
      AnnonceAudioAdmin(
        id: (j['id'] ?? '').toString(),
        titre: (j['titre'] ?? '').toString(),
        programmeeLe: DateTime.tryParse((j['programmee_le'] ?? '').toString()),
        publieeLe: DateTime.tryParse((j['publiee_le'] ?? '').toString()),
        actif: j['actif'] != false,
        brouillon: j['brouillon'] == true,
      );
}

class PageAnnoncesAudioAdmin extends StatefulWidget {
  const PageAnnoncesAudioAdmin({super.key, this.client});

  /// Client injecté pour les tests, le client global sinon.
  final ApiClient? client;

  @override
  State<PageAnnoncesAudioAdmin> createState() => _PageAnnoncesAudioAdminState();
}

class _PageAnnoncesAudioAdminState extends State<PageAnnoncesAudioAdmin> {
  var _charge = false;
  var _annonces = <AnnonceAudioAdmin>[];

  ApiClient get _client => widget.client ?? api;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final lignes = await _client.fetchAnnoncesAudioAdmin();
      if (!mounted) return;
      setState(() {
        _annonces = [
          for (final l in lignes) AnnonceAudioAdmin.depuisJson(l),
        ];
        _charge = true;
      });
    } catch (_) {
      if (mounted) setState(() => _charge = true);
    }
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  String _etat(AnnonceAudioAdmin a) {
    if (!a.actif) return 'Retirée';
    if (a.brouillon) return 'Brouillon';
    if (a.programmeeLe != null) {
      return 'Programmée le ${afficherDate(a.programmeeLe!)}';
    }
    if (a.publieeLe != null) return 'Publiée le ${afficherDate(a.publieeLe!)}';
    return 'Publiée';
  }

  Future<void> _retirer(AnnonceAudioAdmin a) async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Retirer « ${a.titre} » ?'),
        content: const Text(
          'L’annonce ne sera plus visible, sans rien effacer.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(false),
            child: const Text('Annuler'),
          ),
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(true),
            child: const Text('Retirer'),
          ),
        ],
      ),
    );
    if (confirmer != true || !mounted) return;
    try {
      await _client.deleteAnnonceAudio(a.id);
      if (!mounted) return;
      await _charger();
    } on ApiException catch (e) {
      if (mounted) _message(e.message);
    } catch (_) {
      if (mounted) _message('Retrait impossible.');
    }
  }

  /// Publication d'un brouillon, comme les actualités : la
  /// sortie du brouillon sonne côté serveur, sauf sans
  /// notification ou programmée.
  Future<void> _publier(AnnonceAudioAdmin a) async {
    try {
      await _client.updateAnnonceAudio(a.id, brouillon: false);
      if (!mounted) return;
      _message('Annonce audio publiée.');
      await _charger();
    } on ApiException catch (e) {
      if (mounted) _message(e.message);
    } catch (_) {
      if (mounted) _message('Publication impossible.');
    }
  }

  Future<void> _reprogrammer(AnnonceAudioAdmin a) async {
    final choisie = await showDatePicker(
      context: context,
      initialDate: a.programmeeLe ?? DateTime.now(),
      firstDate: DateTime.now(),
      lastDate: DateTime(2100),
    );
    if (choisie == null || !mounted) return;
    try {
      await _client.updateAnnonceAudio(a.id, programmeeLe: choisie);
      if (!mounted) return;
      await _charger();
    } on ApiException catch (e) {
      if (mounted) _message(e.message);
    } catch (_) {
      if (mounted) _message('Reprogrammation impossible.');
    }
  }

  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: 'Annonces audio',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _annonces.isEmpty
              ? const Center(
                  child: Padding(
                    padding: EdgeInsets.all(24),
                    child: Text('Aucune annonce audio pour le moment.'),
                  ),
                )
              : ListView(
                  padding: EdgeInsets.fromLTRB(
                    20,
                    16,
                    20,
                    32 + MediaQuery.paddingOf(context).bottom,
                  ),
                  children: [
                    for (final a in _annonces)
                      Card(
                        elevation: 0,
                        color: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            ListTile(
                              title: Text(
                                a.titre,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                              subtitle: Text(_etat(a)),
                            ),
                            if (a.actif)
                              Padding(
                                padding: const EdgeInsets.fromLTRB(8, 0, 8, 8),
                                child: Row(
                                  mainAxisAlignment: MainAxisAlignment.end,
                                  children: [
                                    if (a.brouillon)
                                      TextButton.icon(
                                        onPressed: () => _publier(a),
                                        icon: const Icon(
                                          Icons.publish_outlined,
                                          size: 18,
                                        ),
                                        label: const Text('Publier'),
                                      ),
                                    TextButton.icon(
                                      onPressed: () => _reprogrammer(a),
                                      icon: const Icon(
                                        Icons.event_outlined,
                                        size: 18,
                                      ),
                                      label: const Text('Reprogrammer'),
                                    ),
                                    TextButton.icon(
                                      onPressed: () => _retirer(a),
                                      icon: const Icon(
                                        Icons.visibility_off_outlined,
                                        size: 18,
                                      ),
                                      label: const Text('Retirer'),
                                    ),
                                  ],
                                ),
                              ),
                          ],
                        ),
                      ),
                  ],
                ),
    );
  }
}
