// Pointage par scan QR, correctif global 27 nov. 2026.
// Le QR de la carte porte le matricule. Deux gestes : marquer
// la présence sur une activité, ou régler en espèces la
// cotisation du mois, 1 000 FCFA, mois en cours côté serveur.
// Sans caméra, la saisie manuelle du matricule suffit.
// Lot scanner, 29 nov. 2026 : mode camp (versement de 2 500 FCFA
// ou reste à payer, en espèces, demande en attente) et mode
// carte (1 000 FCFA, en espèces, demande en attente), viseur
// dessiné sur la caméra, reçu de caisse après validation.
import 'dart:math' as math;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:permission_handler/permission_handler.dart';

import '../api.dart';
import '../print_doc.dart';
import 'modeles_t18.dart';
import 'palette.dart';
import 'service_t18.dart';

/// Mode d'ouverture du scanner : tous les modes espèces,
/// camp seul, ou carte seule.
enum ModeScanner { tous, camp, carte }

enum _ModeEspeces { cotisation, carte, camp }

class PageScannerPresence extends StatefulWidget {
  const PageScannerPresence({
    super.key,
    required this.service,
    this.activiteId,
    this.activiteNom,
    this.avecCamera = true,
    this.mode = ModeScanner.tous,
    this.evenementId,
    this.matriculeInitial,
    this.solderReste = false,
  });
  final ServiceT18 service;

  /// Activité pointée, null depuis la Comptabilité : seule la
  /// cotisation espèces est alors proposée.
  final String? activiteId;
  final String? activiteNom;

  /// Faux en test, la caméra n'y existe pas.
  final bool avecCamera;

  /// Mode imposé, camp depuis les inscriptions, carte seule sinon.
  final ModeScanner mode;

  /// Camp du mode camp, pré-rempli depuis les inscriptions.
  final String? evenementId;

  /// Matricule pré-rempli depuis les inscriptions au camp.
  final String? matriculeInitial;

  /// Vrai depuis « Encaisser » : le reste à payer est le montant
  /// pré-rempli, affiché sur la fiche et le bouton du solde.
  final bool solderReste;

  @override
  State<PageScannerPresence> createState() => _PageScannerPresenceState();
}

/// État de la caméra, maquette 29 nov. 2026 : l'autorisation
/// se demande à l'ouverture du scanner, jamais à l'avance, et
/// seulement hors web, le navigateur demande lui-même.
enum _EtatCamera { enAttente, autorisee, refusee }

class _PageScannerPresenceState extends State<PageScannerPresence> {
  MobileScannerController? _controleur;
  final _matricule = TextEditingController();
  var _scanne = false;
  var _enCours = false;
  String? _confirmation;
  var _etatCamera = _EtatCamera.autorisee;

  /// Référence du dernier paiement espèces, pour le reçu.
  String? _recuReference;

  /// Mode espèces affiché, camp ou carte quand il est imposé.
  late var _modeEspeces = switch (widget.mode) {
    ModeScanner.camp => _ModeEspeces.camp,
    ModeScanner.carte => _ModeEspeces.carte,
    ModeScanner.tous => _ModeEspeces.cotisation,
  };

  /// Fiche de l'inscrit, mode camp, après résolution du pass.
  FicheCampEspeces? _fiche;

  @override
  void initState() {
    super.initState();
    if (widget.avecCamera) {
      _controleur = MobileScannerController(
        detectionSpeed: DetectionSpeed.noDuplicates,
      );
      if (!kIsWeb) _demanderCamera();
    }
    final initial = widget.matriculeInitial;
    if (initial != null && initial.isNotEmpty) {
      _matricule.text = initial;
      if (widget.mode == ModeScanner.camp) {
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (mounted) _resoudreCamp();
        });
      }
    }
  }

  @override
  void dispose() {
    _controleur?.dispose();
    _matricule.dispose();
    super.dispose();
  }

  /// Autorisation caméra, hors web seulement : sur le web, le
  /// navigateur demande lui-même au démarrage de la caméra.
  /// Même motif que les appels, jamais une demande à l'avance.
  Future<void> _demanderCamera() async {
    setState(() => _etatCamera = _EtatCamera.enAttente);
    bool autorisee;
    try {
      // Délai de 3 secondes : une demande sans réponse ne
      // bloque jamais la page, la saisie manuelle reste là.
      autorisee = (await Permission.camera
              .request()
              .timeout(const Duration(seconds: 3),
                  onTimeout: () => PermissionStatus.denied))
          .isGranted;
    } catch (_) {
      autorisee = false;
    }
    if (!mounted) return;
    setState(() => _etatCamera =
        autorisee ? _EtatCamera.autorisee : _EtatCamera.refusee);
  }

  /// Nouvel essai après une erreur ou un refus : la caméra
  /// redémarre, un refus redemande l'autorisation.
  Future<void> _reessayerCamera() async {
    setState(() => _scanne = false);
    if (_etatCamera == _EtatCamera.refusee && !kIsWeb) {
      await _demanderCamera();
      return;
    }
    try {
      await _controleur?.start();
    } catch (_) {
      if (mounted) {
        _message('La caméra ne démarre pas. Saisis le matricule.');
      }
    }
  }

  /// Message clair en français pour une erreur de caméra, à la
  /// place du texte anglais du lecteur par défaut.
  static String _messageErreurCamera(MobileScannerException erreur) {
    return switch (erreur.errorCode) {
      MobileScannerErrorCode.permissionDenied =>
        'L’accès à la caméra est refusé. Autorise la caméra dans les réglages, ou saisis le matricule.',
      MobileScannerErrorCode.unsupported =>
        'Le scan n’est pas possible sur cet appareil. Saisis le matricule.',
      _ =>
        'La caméra ne démarre pas. Vérifie qu’aucune autre application ne l’utilise, puis réessaie.',
    };
  }

  void _surDetection(BarcodeCapture capture) {
    final code = capture.barcodes.firstOrNull?.rawValue;
    if (code == null || code.isEmpty || _scanne) return;
    _controleur?.stop();
    setState(() {
      _scanne = true;
      _matricule.text = code;
      _confirmation = null;
      _recuReference = null;
      _fiche = null;
    });
    if (_modeEspeces == _ModeEspeces.camp) _resoudreCamp();
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  Future<void> _agir(Future<bool> Function() action, String succes) async {
    final matricule = _matricule.text.trim();
    if (matricule.isEmpty) {
      _message('Scanne un QR ou saisis un matricule.');
      return;
    }
    if (_enCours) return;
    setState(() => _enCours = true);
    final ok = await action();
    if (!mounted) return;
    setState(() {
      _enCours = false;
      _confirmation = ok ? succes : null;
    });
    if (!ok) _message('Impossible pour le moment.');
  }

  /// Résolution du pass en mode camp, lecture seule.
  Future<void> _resoudreCamp({bool garderConfirmation = false}) async {
    final code = _matricule.text.trim();
    if (code.isEmpty) {
      _message('Scanne le pass ou saisis un matricule.');
      return;
    }
    if (_enCours) return;
    setState(() => _enCours = true);
    final fiche = await widget.service.resoudreCampEspeces(
      code,
      evenementId: widget.evenementId,
    );
    if (!mounted) return;
    setState(() {
      _enCours = false;
      _fiche = fiche;
      if (!garderConfirmation) {
        _confirmation = null;
        _recuReference = null;
      }
    });
    if (fiche == null) _message('Pass introuvable.');
  }

  /// Encaissement d'un versement de camp, en espèces.
  Future<void> _encaisserCamp(bool total) async {
    final code = _matricule.text.trim();
    if (code.isEmpty || _fiche == null || _enCours) return;
    setState(() => _enCours = true);
    final reponse = await widget.service.encaisserCampEspeces(
      code: code,
      evenementId: widget.evenementId,
      total: total,
    );
    if (!mounted) return;
    setState(() => _enCours = false);
    if (reponse == null) {
      _message('Impossible pour le moment.');
      return;
    }
    final reference = (reponse['reference'] ?? '').toString();
    final montant = (reponse['montant_fcfa'] as num?)?.toInt() ?? 0;
    setState(() {
      _confirmation =
          'Versement enregistré, ${formaterFcfa(montant)}, en attente de validation.';
      _recuReference = reference.isEmpty ? null : reference;
    });
    _resoudreCamp(garderConfirmation: true);
  }

  /// Encaissement de la carte de membre, en espèces, 1 000 FCFA.
  Future<void> _encaisserCarte() async {
    final matricule = _matricule.text.trim();
    if (matricule.isEmpty || _enCours) {
      if (matricule.isEmpty) _message('Scanne un QR ou saisis un matricule.');
      return;
    }
    setState(() => _enCours = true);
    final reponse = await widget.service.encaisserCarteEspeces(matricule);
    if (!mounted) return;
    setState(() => _enCours = false);
    if (reponse == null) {
      _message('Impossible pour le moment.');
      return;
    }
    final reference = (reponse['reference'] ?? '').toString();
    final nom = (reponse['nom_complet'] ?? '').toString();
    setState(() {
      _confirmation = nom.isEmpty
          ? 'Carte enregistrée, 1 000 FCFA, en attente de validation.'
          : 'Carte enregistrée pour $nom, 1 000 FCFA, en attente de validation.';
      _recuReference = reference.isEmpty ? null : reference;
    });
  }

  /// Reçu de caisse : la facture du serveur, après validation.
  Future<void> _telechargerRecu() async {
    final reference = _recuReference;
    if (reference == null || _enCours) return;
    setState(() => _enCours = true);
    try {
      final octets = await widget.service.telechargerRecu(reference);
      await downloadBytesFile(
        'F-$reference.pdf',
        octets,
        'application/pdf',
      );
      if (mounted) _message('Reçu téléchargé.');
    } on ApiException catch (e) {
      if (mounted) {
        _message(e.status == 409
            ? 'Reçu disponible après validation par la structure.'
            : 'Reçu indisponible pour le moment.');
      }
    } catch (_) {
      if (mounted) _message('Reçu indisponible pour le moment.');
    } finally {
      if (mounted) setState(() => _enCours = false);
    }
  }

  void _autre() {
    setState(() {
      _scanne = false;
      _matricule.clear();
      _confirmation = null;
      _recuReference = null;
      _fiche = null;
    });
    _controleur?.start();
  }

  String get _titre {
    if (widget.activiteNom != null) return 'Scanner : ${widget.activiteNom}';
    return switch (_modeEspeces) {
      _ModeEspeces.camp => 'Scanner camp',
      _ModeEspeces.carte => 'Scanner carte',
      _ModeEspeces.cotisation => 'Scanner un QR',
    };
  }

  @override
  Widget build(BuildContext context) {
    final controleur = _controleur;
    final fiche = _fiche;
    final avecChoixMode =
        widget.mode == ModeScanner.tous && widget.activiteId == null;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: Text(_titre),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        children: [
          if (controleur != null)
            AspectRatio(
              aspectRatio: 1,
              child: ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: Stack(
                  fit: StackFit.expand,
                  children: [
                    if (_etatCamera == _EtatCamera.autorisee)
                      MobileScanner(
                        controller: controleur,
                        onDetect: _surDetection,
                        placeholderBuilder: (context, _) =>
                            const _ChargementCamera(),
                        errorBuilder: (context, erreur, _) =>
                            _ErreurCamera(
                          message:
                              _messageErreurCamera(erreur),
                          onReessayer: _reessayerCamera,
                        ),
                      )
                    else if (_etatCamera == _EtatCamera.enAttente)
                      const _ChargementCamera()
                    else
                      _ErreurCamera(
                        message:
                            'L’accès à la caméra est refusé. Autorise la caméra dans les réglages, ou saisis le matricule.',
                        onReessayer: _reessayerCamera,
                        ouvrirReglages: true,
                      ),
                    const IgnorePointer(child: _ViseurScanner()),
                  ],
                ),
              ),
            ),
          const SizedBox(height: 16),
          if (avecChoixMode) ...[
            SegmentedButton<_ModeEspeces>(
              segments: const [
                ButtonSegment(
                  value: _ModeEspeces.cotisation,
                  label: Text('Cotisation'),
                ),
                ButtonSegment(
                  value: _ModeEspeces.carte,
                  label: Text('Carte'),
                ),
                ButtonSegment(
                  value: _ModeEspeces.camp,
                  label: Text('Camp'),
                ),
              ],
              selected: {_modeEspeces},
              onSelectionChanged: (v) => setState(() {
                _modeEspeces = v.first;
                _confirmation = null;
                _recuReference = null;
                _fiche = null;
              }),
            ),
            const SizedBox(height: 16),
          ],
          TextField(
            controller: _matricule,
            decoration: InputDecoration(
              labelText: _modeEspeces == _ModeEspeces.camp
                  ? 'Pass ou matricule'
                  : 'Matricule',
              border: const OutlineInputBorder(),
            ),
            onChanged: (_) {
              if (_confirmation != null || _fiche != null) {
                setState(() {
                  _confirmation = null;
                  _recuReference = null;
                  _fiche = null;
                });
              }
            },
          ),
          const SizedBox(height: 12),
          if (_confirmation != null)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Text(
                _confirmation!,
                style: const TextStyle(
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF15803D),
                ),
              ),
            ),
          if (_recuReference != null) ...[
            OutlinedButton.icon(
              onPressed: _enCours ? null : _telechargerRecu,
              icon: const Icon(Icons.receipt_long_outlined),
              label: const Text('Télécharger le reçu'),
            ),
            const SizedBox(height: 8),
          ],
          if (widget.activiteId != null)
            FilledButton.icon(
              onPressed: _enCours
                  ? null
                  : () => _agir(
                        () => widget.service.scannerPresence(
                          widget.activiteId!,
                          _matricule.text.trim(),
                        ),
                        'Présence marquée.',
                      ),
              icon: const Icon(Icons.check_circle_outlined),
              label: const Text('Marquer la présence'),
            ),
          if (widget.activiteId != null) const SizedBox(height: 8),
          if (_modeEspeces == _ModeEspeces.camp) ...[
            if (fiche == null)
              OutlinedButton.icon(
                onPressed: _enCours ? null : _resoudreCamp,
                icon: const Icon(Icons.search),
                label: const Text('Rechercher l’inscrit'),
              )
            else ...[
              _CarteFicheCamp(fiche: fiche),
              const SizedBox(height: 12),
              _BoutonsEncaisserCamp(
                fiche: fiche,
                solderReste: widget.solderReste,
                enCours: _enCours,
                onEncaisser: _encaisserCamp,
              ),
              if (fiche.versementEnAttente) ...[
                const SizedBox(height: 8),
                const Text(
                  'Un versement est déjà en attente de validation.',
                  style: TextStyle(color: Colors.black54),
                ),
              ],
            ],
          ] else if (_modeEspeces == _ModeEspeces.carte) ...[
            OutlinedButton.icon(
              onPressed: _enCours ? null : _encaisserCarte,
              icon: const Icon(Icons.badge_outlined),
              label: const Text('Encaisser la carte · 1 000 FCFA'),
            ),
          ] else ...[
            OutlinedButton.icon(
              onPressed: _enCours
                  ? null
                  : () => _agir(
                        () => widget.service.marquerEspeces(
                          _matricule.text.trim(),
                        ),
                        'Cotisation espèces enregistrée, 1 000 FCFA.',
                      ),
              icon: const Icon(Icons.payments_outlined),
              label: const Text('Cotisation espèces · 1 000 FCFA'),
            ),
          ],
          const SizedBox(height: 8),
          TextButton.icon(
            onPressed: _autre,
            icon: const Icon(Icons.qr_code_scanner_outlined),
            label: const Text('Scanner un autre'),
          ),
        ],
      ),
    );
  }
}

/// Boutons d'encaissement du camp : versement suivant ou reste.
/// Depuis « Encaisser », le reste à payer passe en premier.
class _BoutonsEncaisserCamp extends StatelessWidget {
  const _BoutonsEncaisserCamp({
    required this.fiche,
    required this.solderReste,
    required this.enCours,
    required this.onEncaisser,
  });
  final FicheCampEspeces fiche;
  final bool solderReste;
  final bool enCours;
  final Future<void> Function(bool total) onEncaisser;

  @override
  Widget build(BuildContext context) {
    final boutons = <Widget>[];
    if (fiche.prochainVersementNumero != null &&
        fiche.prochainVersementMontant != null) {
      boutons.add(
        FilledButton.icon(
          onPressed: enCours ? null : () => onEncaisser(false),
          icon: const Icon(Icons.payments_outlined),
          label: Text(
            'Encaisser le versement ${fiche.prochainVersementNumero} · ${formaterFcfa(fiche.prochainVersementMontant!)}',
          ),
        ),
      );
    }
    if (fiche.montantRestant > 0 &&
        fiche.montantRestant != fiche.prochainVersementMontant) {
      boutons.add(
        FilledButton.icon(
          onPressed: enCours ? null : () => onEncaisser(true),
          icon: const Icon(Icons.payments_outlined),
          label: Text(
            'Encaisser le reste · ${formaterFcfa(fiche.montantRestant)}',
          ),
        ),
      );
    }
    if (solderReste && boutons.length == 2) {
      final reste = boutons.removeLast();
      boutons.insert(0, reste);
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (var i = 0; i < boutons.length; i++) ...[
          if (i > 0) const SizedBox(height: 8),
          boutons[i],
        ],
      ],
    );
  }
}

/// Fiche de l'inscrit au camp, après résolution du pass.
class _CarteFicheCamp extends StatelessWidget {
  const _CarteFicheCamp({required this.fiche});
  final FicheCampEspeces fiche;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: PaletteNouvelle.or),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            fiche.nomComplet,
            style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 16),
          ),
          if (fiche.matricule.isNotEmpty) Text(fiche.matricule),
          if (fiche.badgeId.isNotEmpty) Text('Badge : ${fiche.badgeId}'),
          if (fiche.campNom.isNotEmpty) Text(fiche.campNom),
          const Divider(),
          Text('Versements validés : ${fiche.versementsValides} sur 6'),
          Text('Payé : ${formaterFcfa(fiche.montantPaye)}'),
          Text(
            'Reste à payer : ${formaterFcfa(fiche.montantRestant)}',
            style: const TextStyle(fontWeight: FontWeight.w700),
          ),
          if (fiche.prochainVersementNumero != null)
            Text(
              'Versement suivant : ${fiche.prochainVersementNumero}, ${formaterFcfa(fiche.prochainVersementMontant ?? 0)}',
            )
          else
            const Text('Versement suivant : aucun, total payé'),
        ],
      ),
    );
  }
}

/// Chargement de la caméra, maquette 29 nov. 2026 : un fond
/// sombre avec un indicateur, pas une zone noire muette.
class _ChargementCamera extends StatelessWidget {
  const _ChargementCamera();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: PaletteNouvelle.bleuNuit,
      alignment: Alignment.center,
      child: const Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CircularProgressIndicator(color: PaletteNouvelle.or),
          SizedBox(height: 12),
          Text(
            'Ouverture de la caméra…',
            style: TextStyle(color: Colors.white),
          ),
        ],
      ),
    );
  }
}

/// Erreur de caméra en français, maquette 29 nov. 2026, à la
/// place du texte anglais du lecteur par défaut, avec un
/// bouton Réessayer. La saisie manuelle reste en dessous.
class _ErreurCamera extends StatelessWidget {
  const _ErreurCamera({
    required this.message,
    required this.onReessayer,
    this.ouvrirReglages = false,
  });
  final String message;
  final VoidCallback onReessayer;
  final bool ouvrirReglages;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: PaletteNouvelle.bleuNuit,
      padding: const EdgeInsets.all(20),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(
            Icons.videocam_off_outlined,
            color: PaletteNouvelle.or,
            size: 40,
          ),
          const SizedBox(height: 12),
          Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(color: Colors.white, height: 1.4),
          ),
          const SizedBox(height: 12),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Flexible(
                child: OutlinedButton(
                  onPressed: onReessayer,
                  style: OutlinedButton.styleFrom(
                    foregroundColor: Colors.white,
                    side: const BorderSide(color: Colors.white),
                  ),
                  child: const Text('Réessayer',
                      overflow: TextOverflow.ellipsis),
                ),
              ),
              if (ouvrirReglages) ...[
                const SizedBox(width: 8),
                Flexible(
                  child: OutlinedButton(
                    onPressed: openAppSettings,
                    style: OutlinedButton.styleFrom(
                      foregroundColor: Colors.white,
                      side: const BorderSide(color: Colors.white),
                    ),
                    child: const Text('Réglages',
                        overflow: TextOverflow.ellipsis),
                  ),
                ),
              ],
            ],
          ),
        ],
      ),
    );
  }
}

/// Viseur dessiné sur la caméra, coins et laser animé, maquette.
/// La caméra reste réelle, le viseur ne change rien au fonctionnement.
class _ViseurScanner extends StatefulWidget {
  const _ViseurScanner();

  @override
  State<_ViseurScanner> createState() => _ViseurScannerState();
}

class _ViseurScannerState extends State<_ViseurScanner>
    with SingleTickerProviderStateMixin {
  late final _controleur = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 2200),
  )..repeat(reverse: true);

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controleur,
      builder: (context, _) => CustomPaint(
        painter: _PeintreViseur(_controleur.value),
      ),
    );
  }
}

class _PeintreViseur extends CustomPainter {
  const _PeintreViseur(this.progression);
  final double progression;

  @override
  void paint(Canvas canvas, Size taille) {
    final cote = math.min(taille.width, taille.height);
    final marge = cote * 0.12;
    final gauche = (taille.width - cote) / 2 + marge;
    final droite = (taille.width + cote) / 2 - marge;
    final haut = (taille.height - cote) / 2 + marge;
    final bas = (taille.height + cote) / 2 - marge;
    final longueur = cote * 0.08;
    final peinture = Paint()
      ..color = PaletteNouvelle.or
      ..strokeWidth = 4
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
    // Coins du viseur.
    for (final (x, y, dx, dy) in [
      (gauche, haut, 1.0, 1.0),
      (droite, haut, -1.0, 1.0),
      (gauche, bas, 1.0, -1.0),
      (droite, bas, -1.0, -1.0),
    ]) {
      final chemin = Path()
        ..moveTo(x + dx * longueur, y)
        ..lineTo(x, y)
        ..lineTo(x, y + dy * longueur);
      canvas.drawPath(chemin, peinture);
    }
    // Laser animé, de haut en bas du viseur.
    final laserY = haut + (bas - haut) * progression;
    final laser = Paint()
      ..color = PaletteNouvelle.or
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;
    canvas.drawLine(
      Offset(gauche + 8, laserY),
      Offset(droite - 8, laserY),
      laser,
    );
  }

  @override
  bool shouldRepaint(covariant _PeintreViseur ancien) =>
      ancien.progression != progression;
}
