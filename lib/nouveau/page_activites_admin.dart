// Écran admin « Activités à venir », lot scanner 29 nov. 2026.
// L'écran n'existait pas : les routes serveur (POST et PUT
// /admin/evenements) et les méthodes client (createEvenement,
// updateEvenement) existaient, aucun écran ne les appelait, la
// liste des événements servait seulement à choisir le prochain
// camp. Liste, création et modification, sans nouvelle route
// serveur. Après l'enregistrement, les événements sont rechargés
// pour que l'accueil se mette à jour, et le compte à rebours
// apparaît sur la carte dès que la date de début existe.
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

import '../api.dart';
import 'grille.dart';
import 'modeles_profil.dart';
import 'modeles_t18.dart';
import 'page_espace_admin.dart';
import 'palette.dart';
import 'service_t18.dart';

/// Types d'événements, schéma serveur evenementS.
const _typesEvenement = <String, String>{
  'camp': 'Camp',
  'retraite': 'Retraite',
  'reunion': 'Réunion',
  'culte': 'Culte',
};

class PageActivitesAdmin extends StatefulWidget {
  const PageActivitesAdmin({
    super.key,
    required this.service,
    this.onEnregistre,
  });
  final ServiceT18 service;

  /// Rechargement de l'accueil après un enregistrement.
  final VoidCallback? onEnregistre;

  @override
  State<PageActivitesAdmin> createState() => _PageActivitesAdminState();
}

class _PageActivitesAdminState extends State<PageActivitesAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _ouvrirFormulaire(EvenementAdmin? evenement) async {
    final enregistre = await Navigator.of(context).push<bool>(
      MaterialPageRoute(
        builder: (_) => _FormulaireEvenement(evenement: evenement),
      ),
    );
    if (enregistre == true && mounted) {
      await _charger();
      widget.onEnregistre?.call();
    }
  }

  /// Retirer une activité, maquette appliquée 29 nov. 2026 :
  /// dépublication par PUT, publie false, rien n'est effacé
  /// en base, l'activité disparaît de la liste publique.
  Future<void> _retirer(EvenementAdmin e) async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Retirer « ${e.nom} » ?'),
        content: const Text(
          'L’activité ne sera plus visible, sans rien effacer.',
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
      await api.updateEvenement(e.id, publie: false);
      if (!mounted) return;
      await _charger();
      widget.onEnregistre?.call();
    } on ApiException catch (err) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(err.message)),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Retrait impossible.')),
        );
      }
    }
  }

  String _ligneDates(EvenementAdmin e) {
    if (e.dateDebut == null)
      return e.datesTexte.isEmpty ? 'À confirmer' : e.datesTexte;
    final debut = afficherDate(e.dateDebut!);
    if (e.dateFin == null) return debut;
    return '$debut – ${afficherDate(e.dateFin!)}';
  }

  @override
  Widget build(BuildContext context) {
    final evenements = widget.service.evenements;
    return PageAdmin(
      titre: 'Activités à venir',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                20,
                16,
                20,
                32 + MediaQuery.paddingOf(context).bottom,
              ),
              children: [
                FilledButton.icon(
                  onPressed: () => _ouvrirFormulaire(null),
                  icon: const Icon(Icons.add),
                  label: const Text('Créer une activité'),
                ),
                const SizedBox(height: 8),
                if (evenements.isEmpty)
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 12),
                    child: Text(
                      'Aucune activité pour le moment.',
                      style: TextStyle(fontSize: 14, color: Colors.black54),
                    ),
                  )
                else
                  for (final e in evenements)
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
                              e.nom,
                              style: const TextStyle(
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            subtitle: Text(
                              [
                                _typesEvenement[e.type] ?? e.type,
                                if (e.lieu.isNotEmpty)
                                  [e.lieu, e.pays]
                                      .where((s) => s.isNotEmpty)
                                      .join(', '),
                                _ligneDates(e),
                              ].join(' · '),
                            ),
                          ),
                          Padding(
                            padding: const EdgeInsets.fromLTRB(8, 0, 8, 8),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                TextButton.icon(
                                  onPressed: () => _retirer(e),
                                  icon: const Icon(
                                    Icons.visibility_off_outlined,
                                    size: 18,
                                  ),
                                  label: const Text('Retirer'),
                                ),
                                TextButton.icon(
                                  onPressed: () => _ouvrirFormulaire(e),
                                  icon: const Icon(
                                    Icons.edit_outlined,
                                    size: 18,
                                  ),
                                  label: const Text('Modifier'),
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

/// Formulaire de création ou de modification d'une activité.
class _FormulaireEvenement extends StatefulWidget {
  const _FormulaireEvenement({this.evenement});
  final EvenementAdmin? evenement;

  @override
  State<_FormulaireEvenement> createState() => _FormulaireEvenementState();
}

class _FormulaireEvenementState extends State<_FormulaireEvenement> {
  late final _nom = TextEditingController(text: widget.evenement?.nom ?? '');
  late final _lieu = TextEditingController(text: widget.evenement?.lieu ?? '');
  late final _pays = TextEditingController(text: widget.evenement?.pays ?? '');
  late final _description =
      TextEditingController(text: widget.evenement?.description ?? '');
  late final _datesTexte =
      TextEditingController(text: widget.evenement?.datesTexte ?? '');
  late var _type = widget.evenement?.type ?? 'camp';
  late DateTime? _debut = widget.evenement?.dateDebut;
  late DateTime? _fin = widget.evenement?.dateFin;
  late String _imageId = widget.evenement?.imageId ?? '';
  Uint8List? _imageOctets;
  String? _imageNom;
  var _enCours = false;

  @override
  void dispose() {
    _nom.dispose();
    _lieu.dispose();
    _pays.dispose();
    _description.dispose();
    _datesTexte.dispose();
    super.dispose();
  }

  String _aaaammjj(DateTime d) =>
      '${d.year}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  Future<void> _choisirDate(bool debut) async {
    final choisie = await showDatePicker(
      context: context,
      initialDate: (debut ? _debut : _fin) ?? DateTime.now(),
      firstDate: DateTime(2019),
      lastDate: DateTime(2100),
    );
    if (choisie == null) return;
    setState(() {
      if (debut) {
        _debut = choisie;
        if (_fin != null && _fin!.isBefore(choisie)) _fin = choisie;
      } else {
        _fin = choisie;
      }
    });
  }

  Future<void> _choisirImage() async {
    final choix = await ImagePicker().pickImage(
      source: ImageSource.gallery,
      maxWidth: 1280,
      imageQuality: 80,
    );
    if (choix == null) return;
    final octets = await choix.readAsBytes();
    setState(() {
      _imageOctets = octets;
      _imageNom = choix.name;
    });
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  Future<void> _enregistrer() async {
    if (_nom.text.trim().isEmpty) {
      _message('Indiquez le nom de l’activité.');
      return;
    }
    if (_enCours) return;
    setState(() => _enCours = true);
    try {
      var imageId = _imageId;
      if (_imageOctets != null) {
        imageId = await api.uploadImageBytes(
          _imageOctets!,
          _imageNom ?? 'activite.jpg',
        );
      }
      final datesTexte = _datesTexte.text.trim();
      final description = _description.text.trim();
      final lieu = _lieu.text.trim();
      final pays = _pays.text.trim();
      final existant = widget.evenement;
      if (existant == null) {
        await api.createEvenement(
          nom: _nom.text.trim(),
          type: _type,
          lieu: lieu.isEmpty ? null : lieu,
          pays: pays.isEmpty ? null : pays,
          description: description.isEmpty ? null : description,
          datesTexte: datesTexte.isEmpty ? null : datesTexte,
          dateDebut: _debut == null ? null : _aaaammjj(_debut!),
          dateFin: _fin == null ? null : _aaaammjj(_fin!),
          imageId: imageId.isEmpty ? null : imageId,
        );
      } else {
        await api.updateEvenement(
          existant.id,
          nom: _nom.text.trim(),
          type: _type,
          lieu: lieu.isEmpty ? null : lieu,
          pays: pays.isEmpty ? null : pays,
          effacerPays: pays.isEmpty,
          description: description.isEmpty ? null : description,
          datesTexte: datesTexte.isEmpty ? null : datesTexte,
          dateDebut: _debut == null ? null : _aaaammjj(_debut!),
          dateFin: _fin == null ? null : _aaaammjj(_fin!),
          imageId: imageId.isEmpty ? null : imageId,
        );
      }
      if (!mounted) return;
      Navigator.of(context).pop(true);
    } on ApiException catch (e) {
      if (mounted) {
        setState(() => _enCours = false);
        _message(e.message);
      }
    } catch (_) {
      if (mounted) {
        setState(() => _enCours = false);
        _message('Enregistrement impossible.');
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final existant = widget.evenement;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: Text(existant == null ? 'Créer une activité' : 'Modifier'),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
          Grille.margePage,
          Grille.margePage,
          Grille.margePage,
          Grille.basPage + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          TextField(
            controller: _nom,
            decoration: const InputDecoration(
              labelText: 'Nom *',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String>(
            value: _type,
            decoration: const InputDecoration(
              labelText: 'Type',
              border: OutlineInputBorder(),
            ),
            items: [
              for (final entree in _typesEvenement.entries)
                DropdownMenuItem(
                  value: entree.key,
                  child: Text(entree.value),
                ),
            ],
            onChanged: (v) => setState(() => _type = v ?? 'camp'),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _lieu,
            decoration: const InputDecoration(
              labelText: 'Lieu',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _pays,
            decoration: const InputDecoration(
              labelText: 'Pays',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _description,
            maxLines: 3,
            decoration: const InputDecoration(
              labelText: 'Description',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: _enCours ? null : () => _choisirDate(true),
                  icon: const Icon(Icons.event_outlined),
                  label: Text(
                    _debut == null
                        ? 'Début : choisir'
                        : 'Début : ${afficherDate(_debut!)}',
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: _enCours ? null : () => _choisirDate(false),
                  icon: const Icon(Icons.event_outlined),
                  label: Text(
                    _fin == null
                        ? 'Fin : choisir'
                        : 'Fin : ${afficherDate(_fin!)}',
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _datesTexte,
            decoration: const InputDecoration(
              labelText: 'Dates (texte libre)',
              hintText: 'Ex. À confirmer',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          if (_imageOctets != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: Image.memory(
                _imageOctets!,
                height: 160,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            )
          else if (_imageId.isNotEmpty)
            ClipRRect(
              borderRadius: BorderRadius.circular(12),
              child: Image.network(
                '$kApiBaseUrl/fichiers/$_imageId',
                height: 160,
                width: double.infinity,
                fit: BoxFit.cover,
                errorBuilder: (_, __, ___) => const SizedBox.shrink(),
              ),
            ),
          OutlinedButton.icon(
            onPressed: _enCours ? null : _choisirImage,
            icon: const Icon(Icons.photo_outlined),
            label: Text(
              _imageId.isEmpty && _imageOctets == null
                  ? 'Ajouter une image'
                  : 'Changer l’image',
            ),
          ),
          const SizedBox(height: 16),
          FilledButton(
            onPressed: _enCours ? null : _enregistrer,
            child: Text(_enCours ? 'Enregistrement…' : 'Enregistrer'),
          ),
        ],
      ),
    );
  }
}
