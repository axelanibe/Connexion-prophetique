// Scan de carte à l'accueil, lot D, 11 déc. 2026, maquette
// scan-carte-hors-ligne validée. Rôle accueil seulement,
// l'entrée Plus et la coquille ferment la destination aux
// autres, le serveur refuse aussi le cache et la
// synchronisation hors de ce rôle.
//
// Événement choisi avant le scan. Vérification hors ligne de
// la signature Ed25519 du QR, fausse carte rejetée sur place.
// Résultat : photo, nom, matricule sur une ligne, cotisation
// en rappel doux, jamais de blocage d'entrée. Présence
// enregistrée sur l'appareil, jour, heure, événement, lieu,
// agent, doublon averti, file en attente comptée,
// synchronisation au retour du réseau, heure de réception
// posée par le serveur.
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:permission_handler/permission_handler.dart';

import '../api.dart';
import '../i18n.dart';
import 'carte_qr_accueil.dart';
import 'palette.dart';

class PageScanAccueil extends StatefulWidget {
  const PageScanAccueil({
    super.key,
    this.agent = '',
    this.avecCamera = true,
    this.stockage,
    this.chargerCacheDistant,
    this.synchroniserDistant,
  });

  /// Nom ou matricule de l'agent d'accueil, gardé avec chaque
  /// présence scannée.
  final String agent;

  /// Faux en test, la caméra n'y existe pas.
  final bool avecCamera;

  final StockageAccueil? stockage;
  final Future<Map<String, dynamic>> Function()? chargerCacheDistant;
  final Future<Map<String, dynamic>> Function(
      List<Map<String, dynamic>> presences)? synchroniserDistant;

  @override
  State<PageScanAccueil> createState() => _PageScanAccueilState();
}

class _PageScanAccueilState extends State<PageScanAccueil> {
  late final StockageAccueil _stockage = widget.stockage ?? StockageAccueil();
  MobileScannerController? _controleur;
  final _codeManuel = TextEditingController();
  final _lieu = TextEditingController();

  CacheAccueil? _cache;
  var _file = <PresenceAccueilLocale>[];
  EvenementAccueil? _evenement;
  ResultatScan? _dernier;
  String? _message;
  var _enCours = false;
  var _cameraAutorisee = true;

  @override
  void initState() {
    super.initState();
    if (widget.avecCamera) {
      _controleur = MobileScannerController(
        detectionSpeed: DetectionSpeed.noDuplicates,
      );
      if (!kIsWeb) _demanderCamera();
    }
    _demarrer();
  }

  @override
  void dispose() {
    _controleur?.dispose();
    _codeManuel.dispose();
    _lieu.dispose();
    super.dispose();
  }

  Future<void> _demanderCamera() async {
    var autorisee = false;
    try {
      autorisee = (await Permission.camera.request().timeout(
              const Duration(seconds: 3),
              onTimeout: () => PermissionStatus.denied))
          .isGranted;
    } catch (_) {
      autorisee = false;
    }
    if (mounted) setState(() => _cameraAutorisee = autorisee);
  }

  /// Cache local d'abord, utilisable tout de suite hors
  /// ligne, puis rafraîchissement en ligne et synchronisation
  /// de la file, au mieux, sans bloquer l'entrée.
  Future<void> _demarrer() async {
    final cache = await _stockage.lireCache();
    final file = await _stockage.lireFile();
    if (!mounted) return;
    setState(() {
      _cache = cache;
      _file = file;
    });
    await _rafraichirCache();
    await _synchroniser();
  }

  Future<void> _rafraichirCache() async {
    try {
      final json =
          await (widget.chargerCacheDistant ?? api.fetchCacheAccueil)();
      await _stockage.enregistrerCache(json);
      final cache = CacheAccueil.fromJson(json);
      if (!mounted) return;
      setState(() {
        _cache = cache;
        if (_evenement != null &&
            !cache.evenements.any((e) => e.id == _evenement!.id)) {
          _evenement = null;
        }
      });
    } catch (_) {
      // Hors ligne : le cache local reste la référence.
    }
  }

  Future<void> _synchroniser() async {
    if (_file.isEmpty || _enCours) return;
    setState(() => _enCours = true);
    try {
      final sortie =
          await (widget.synchroniserDistant ?? api.envoyerPresencesAccueil)(
        [for (final p in _file) p.versServeur()],
      );
      final acceptes = {
        for (final id in (sortie['acceptes'] as List?) ?? const [])
          id.toString(),
      };
      final restantes = [
        for (final p in _file)
          if (!acceptes.contains(p.idLocal)) p,
      ];
      await _stockage.enregistrerFile(restantes);
      if (!mounted) return;
      setState(() {
        _file = restantes;
        if (acceptes.isNotEmpty) {
          _message = tr('Présences synchronisées.');
        }
      });
    } catch (_) {
      // Toujours hors ligne : la file attend, compteur visible.
    } finally {
      if (mounted) setState(() => _enCours = false);
    }
  }

  String _texteRefus(RefusScan refus) => switch (refus) {
        RefusScan.formatInconnu =>
          tr('Ce code n’est pas une carte de membre signée.'),
        RefusScan.signatureInvalide =>
          tr('Carte rejetée : signature invalide, fausse carte possible.'),
        RefusScan.carteExpiree => tr('Carte expirée.'),
        RefusScan.carteRevoquee => tr('Carte révoquée.'),
        RefusScan.cacheAbsent => tr(
            'Cache d’accueil absent. Connectez-vous une fois en ligne pour le télécharger.'),
      };

  Future<void> _traiterCode(String code) async {
    final evenement = _evenement;
    if (evenement == null) {
      setState(() => _message = tr('Choisissez l’événement avant de scanner.'));
      return;
    }
    final maintenant = DateTime.now();
    final resultat = verifierScanCarte(code, _cache, maintenant: maintenant);
    if (!resultat.accepte) {
      setState(() {
        _dernier = resultat;
        _message = _texteRefus(resultat.refus!);
      });
      return;
    }
    final charge = resultat.charge!;
    if (presenceDejaScannee(
        _file, charge.matricule, evenement.id, maintenant)) {
      final continuer = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Déjà scanné aujourd’hui')),
          content: Text(tr(
              'Cette carte a déjà été scannée pour cet événement aujourd’hui. Enregistrer quand même ?')),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Enregistrer quand même')),
            ),
          ],
        ),
      );
      if (continuer != true || !mounted) return;
    }
    final presence = PresenceAccueilLocale(
      idLocal: nouvelIdLocal(),
      matricule: charge.matricule,
      nom: charge.nom,
      evenementId: evenement.id,
      evenementNom: evenement.nom,
      lieu: _lieu.text.trim().isEmpty ? evenement.lieu : _lieu.text.trim(),
      appareil: defaultTargetPlatform.name,
      agent: widget.agent,
      scanneLe: maintenant,
    );
    final file = [..._file, presence];
    await _stockage.enregistrerFile(file);
    if (!mounted) return;
    setState(() {
      _file = file;
      _dernier = resultat;
      _message = tr('Présence enregistrée sur l’appareil.');
      _codeManuel.clear();
    });
    await _synchroniser();
  }

  void _surDetection(BarcodeCapture capture) {
    final code = capture.barcodes.firstOrNull?.rawValue;
    if (code == null || code.isEmpty) return;
    _controleur?.stop();
    _traiterCode(code).whenComplete(() {
      if (mounted) _controleur?.start();
    });
  }

  Widget _resultat() {
    final resultat = _dernier;
    if (resultat == null || !resultat.accepte) {
      return const SizedBox.shrink();
    }
    final charge = resultat.charge!;
    final membre = resultat.membreCache;
    final photo = membre?.photo;
    ImageProvider? image;
    if (photo != null && photo.contains(',')) {
      try {
        image = MemoryImage(base64Decode(photo.split(',').last));
      } catch (_) {
        image = null;
      }
    }
    final initiales = charge.nom
        .trim()
        .split(RegExp(r'\s+'))
        .where((m) => m.isNotEmpty)
        .take(2)
        .map((m) => m[0])
        .join()
        .toUpperCase();
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            CircleAvatar(
              radius: 30,
              backgroundColor: PaletteNouvelle.bleuNuit,
              backgroundImage: image,
              child: image == null
                  ? Text(initiales.isEmpty ? '?' : initiales,
                      style: const TextStyle(
                          color: Colors.white, fontWeight: FontWeight.w800))
                  : null,
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    charge.nom,
                    style: const TextStyle(
                        fontSize: 17, fontWeight: FontWeight.w800),
                  ),
                  Text(
                    '${charge.matricule} · ${charge.etablissement}',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 4),
                  Text(
                    membre == null
                        ? tr('Carte signée valide.')
                        : membre.cotisationAJour == null
                            ? tr(
                                'Présence visiteur. Cotisation et encadrement restent dans sa cellule.')
                            : membre.cotisationAJour!
                                ? tr('Cotisation du mois à jour.')
                                : tr(
                                    'Cotisation du mois en attente. Bienvenue quand même, pensez à la régler.'),
                    style: TextStyle(
                      color: membre != null && membre.cotisationAJour == false
                          ? PaletteNouvelle.orFonce
                          : null,
                    ),
                  ),
                ],
              ),
            ),
            const Icon(Icons.check_circle_outline, color: Color(0xFF1B7F3B)),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final evenements = _cache?.evenements ?? const <EvenementAccueil>[];
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 16, 16, 16 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(
          tr('Scan accueil'),
          style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 4),
        Text(tr(
            'Choisissez l’événement, puis scannez la carte. Tout marche sans connexion, la synchronisation suit au retour du réseau.')),
        const SizedBox(height: 16),
        if (_cache == null)
          Card(
            child: ListTile(
              leading: const Icon(Icons.cloud_off_outlined),
              title: Text(tr('Cache d’accueil absent')),
              subtitle: Text(tr(
                  'Connectez-vous une fois en ligne pour télécharger la clé publique, les membres et les révocations.')),
            ),
          ),
        DropdownButtonFormField<EvenementAccueil>(
          value: _evenement,
          isExpanded: true,
          decoration: InputDecoration(
            labelText: tr('Événement'),
            border: const OutlineInputBorder(),
          ),
          items: [
            for (final e in evenements)
              DropdownMenuItem(
                value: e,
                child: Text(e.nom, overflow: TextOverflow.ellipsis),
              ),
          ],
          onChanged: (e) => setState(() {
            _evenement = e;
            if (e != null && _lieu.text.trim().isEmpty) {
              _lieu.text = e.lieu;
            }
          }),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _lieu,
          decoration: InputDecoration(
            labelText: tr('Lieu'),
            border: const OutlineInputBorder(),
          ),
        ),
        const SizedBox(height: 16),
        if (widget.avecCamera && _controleur != null)
          ClipRRect(
            borderRadius: BorderRadius.circular(16),
            child: SizedBox(
              height: 260,
              child: _evenement == null
                  ? ColoredBox(
                      color: PaletteNouvelle.bleuNuit,
                      child: Center(
                        child: Text(
                          tr('Choisissez l’événement avant de scanner.'),
                          style: const TextStyle(color: Colors.white),
                          textAlign: TextAlign.center,
                        ),
                      ),
                    )
                  : !_cameraAutorisee
                      ? ColoredBox(
                          color: PaletteNouvelle.bleuNuit,
                          child: Center(
                            child: Text(
                              tr('Caméra non autorisée. Collez le code de la carte ci-dessous.'),
                              style: const TextStyle(color: Colors.white),
                              textAlign: TextAlign.center,
                            ),
                          ),
                        )
                      : MobileScanner(
                          controller: _controleur,
                          onDetect: _surDetection,
                        ),
            ),
          ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: _codeManuel,
                decoration: InputDecoration(
                  labelText: tr('Code de la carte'),
                  border: const OutlineInputBorder(),
                ),
              ),
            ),
            const SizedBox(width: 8),
            FilledButton(
              onPressed: () => _traiterCode(_codeManuel.text),
              child: Text(tr('Vérifier')),
            ),
          ],
        ),
        if (_message != null) ...[
          const SizedBox(height: 12),
          Text(_message!),
        ],
        const SizedBox(height: 12),
        _resultat(),
        const SizedBox(height: 16),
        Card(
          child: ListTile(
            leading: const Icon(Icons.sync_outlined),
            title: Text('${tr('Présences en attente')} : ${_file.length}'),
            subtitle: Text(_cache == null
                ? tr('Aucun cache téléchargé.')
                : '${tr('Cache du')} ${_cache!.genereLe}'),
            trailing: FilledButton(
              onPressed: _enCours || _file.isEmpty ? null : _synchroniser,
              child: Text(tr('Synchroniser')),
            ),
          ),
        ),
        for (final p in _file.reversed.take(20))
          ListTile(
            dense: true,
            leading: const Icon(Icons.schedule_outlined),
            title: Text('${p.nom} · ${p.matricule}'),
            subtitle:
                Text('${p.evenementNom} · ${p.scanneLe.toLocal()} · ${p.lieu}'),
          ),
      ],
    );
  }
}
