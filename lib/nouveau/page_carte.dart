// Nouvelle page Ma carte, tranche T8, 26 nov. 2026, visuel
// refait 6 déc. 2026 d'après la maquette officielle validée
// par Axel, puis design ISO ID-1 du 9 déc. 2026 : carte
// bleu nuit et or, ratio 1,586, sigle CP, mention officielle
// centrée, filet or champagne, portrait 3:4, quatre
// rubriques numérotées, QR de vérification au recto, pied
// Émis et Exp., verso avec le QR remplacé par six cellules,
// Création, Expiration, Durée, Accès, Groupe sanguin et
// Membre depuis, retournement au toucher, au clic et au
// clavier. Nom entier et matricule entier, jamais tronqués,
// champ absent en points, jamais inventé. Visuel seul, le
// toucher ne mène à aucune modification, Mon profil reste
// atteint par la photo de l'en-tête ou l'entrée Mon profil
// du tiroir. Modèle Apple, 14 déc. 2026 : carte numérique
// et QR gratuits, actifs immédiatement, sans masque. La
// carte physique optionnelle suit une demande séparée,
// En attente, Prête puis Retirée, retrait au siège. Son
// paiement ne s'affiche que sur Android et le site web.
import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:image/image.dart' as img;
import 'package:qr_flutter/qr_flutter.dart';
import 'package:share_plus/share_plus.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../app_models.dart';
import '../gallery_save.dart';
import '../print_doc.dart';
import '../telechargement_image.dart';
import 'avatar_membre.dart';
import 'modeles_t15.dart';
import 'palette.dart';
import 'service_profil.dart';
import '../i18n.dart';

/// Adresse de vérification encodée par le QR du verso de la
/// carte et du badge de camp : GET /verify/<matricule>, page
/// publique en lecture seule, sans connexion.
String adresseVerificationCarte(String matricule) =>
    'https://connexionprophetique.com/verify/$matricule';

/// QR de carte, lot D, 11 déc. 2026 : le QR signé par le
/// serveur, Ed25519, vérifiable hors ligne par l'accueil,
/// remplace l'adresse de vérification dès qu'il est chargé.
/// Il est gardé sur l'appareil, avec son matricule, pour
/// rester présentable sans connexion. Sans QR signé, premier
/// lancement hors ligne ou serveur ancien, l'adresse
/// publique de vérification reste encodée, comme avant.
class QrCarteSigne extends StatefulWidget {
  const QrCarteSigne(
      {super.key, required this.matricule, required this.taille});
  final String matricule;
  final double taille;

  @override
  State<QrCarteSigne> createState() => _QrCarteSigneState();
}

class _QrCarteSigneState extends State<QrCarteSigne> {
  String? _qrSigne;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final garde = prefs.getString('carte_qr_signe') ?? '';
      final matriculeGarde = prefs.getString('carte_qr_matricule') ?? '';
      if (garde.startsWith('CP1.') && matriculeGarde == widget.matricule) {
        if (mounted) setState(() => _qrSigne = garde);
      }
      final frais = await api.fetchCarteQr();
      if (frais != null && frais.startsWith('CP1.')) {
        await prefs.setString('carte_qr_signe', frais);
        await prefs.setString('carte_qr_matricule', widget.matricule);
        if (mounted) setState(() => _qrSigne = frais);
      }
    } catch (_) {
      // Repli adresse publique, déjà affichée.
    }
  }

  @override
  Widget build(BuildContext context) {
    final data = _qrSigne ?? adresseVerificationCarte(widget.matricule);
    final rayon = widget.taille * 0.12;
    return SizedBox(
      key: const ValueKey('qrCarteNoirBlanc'),
      width: widget.taille,
      height: widget.taille,
      child: DecoratedBox(
        // Tuile encastrée dans la carte, sans ombre ni effet
        // autocollant. Le liseré or fin reprend le portrait et
        // le filet de la carte. Le blanc reste réservé au QR,
        // pour garder un scan net en clair comme en sombre.
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(rayon),
          border: Border.all(
            color: PaletteNouvelle.carteOr.withValues(alpha: 0.55),
            width: math.max(0.75, widget.taille * 0.012),
          ),
        ),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(rayon),
          child: Padding(
            padding: EdgeInsets.all(widget.taille * 0.04),
            child: QrImageView(
              data: data,
              size: widget.taille * 0.92,
              // qr_flutter ajoute 10 px par côté par défaut.
              // Sans ce zéro, les modules ne remplissent pas la tuile.
              padding: EdgeInsets.zero,
              backgroundColor: Colors.white,
              eyeStyle: const QrEyeStyle(
                eyeShape: QrEyeShape.square,
                color: Colors.black,
              ),
              dataModuleStyle: const QrDataModuleStyle(
                dataModuleShape: QrDataModuleShape.square,
                color: Colors.black,
              ),
              gapless: true,
              semanticsLabel: data,
            ),
          ),
        ),
      ),
    );
  }
}

/// Jours avant expiration, négatif quand elle est passée.
int joursAvantExpirationCarte(Member membre, {DateTime? maintenant}) {
  final jour = maintenant ?? DateTime.now();
  final debut = DateTime(jour.year, jour.month, jour.day);
  final fin = DateTime(
      membre.validUntil.year, membre.validUntil.month, membre.validUntil.day);
  return fin.difference(debut).inDays;
}

/// Rappel doux d'expiration, 60 jours avant, jamais de blocage.
bool rappelExpirationCarte(Member membre, {DateTime? maintenant}) =>
    joursAvantExpirationCarte(membre, maintenant: maintenant) <= 60;

/// PDF une page depuis le PNG recto et verso. Le JPEG est
/// intégré tel quel, aucun service externe. Nom entier sur
/// une ligne dans l'image, comme sur la carte.
Uint8List? pdfDepuisPngCarte(Uint8List png) {
  final image = img.decodePng(png);
  if (image == null) return null;
  final jpeg = img.encodeJpg(image, quality: 92);
  const largeurPage = 842;
  const hauteurPage = 595;
  final contenu = 'q $largeurPage 0 0 $hauteurPage 0 0 cm /Im1 Do Q';
  final objets = <List<int>>[];
  void objet(String texte) => objets.add(utf8.encode(texte));
  objet('<< /Type /Catalog /Pages 2 0 R >>');
  objet('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objet(
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 $largeurPage $hauteurPage] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>');
  objets.add([
    ...utf8.encode(
        '<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n'),
    ...jpeg,
    ...utf8.encode('\nendstream'),
  ]);
  objet('<< /Length ${contenu.length} >>\nstream\n$contenu\nendstream');
  final sortie = BytesBuilder();
  sortie.add(utf8.encode('%PDF-1.4\n'));
  final positions = <int>[];
  for (var i = 0; i < objets.length; i++) {
    positions.add(sortie.length);
    sortie.add(utf8.encode('${i + 1} 0 obj\n'));
    sortie.add(objets[i]);
    sortie.add(utf8.encode('\nendobj\n'));
  }
  final xref = sortie.length;
  sortie.add(utf8.encode('xref\n0 ${objets.length + 1}\n'));
  sortie.add(utf8.encode('0000000000 65535 f \n'));
  for (final position in positions) {
    sortie
        .add(utf8.encode('${position.toString().padLeft(10, '0')} 00000 n \n'));
  }
  sortie.add(utf8.encode(
      'trailer\n<< /Size ${objets.length + 1} /Root 1 0 R >>\nstartxref\n$xref\n%%EOF'));
  return sortie.toBytes();
}

/// PNG recto et verso côte à côte, rendu hors écran comme le
/// badge de camp. Nom toujours une ligne, jamais coupé.
Future<Uint8List?> exporterCartePng(
  BuildContext context, {
  required Member membre,
  required EtatCarte etat,
}) async {
  final cle = GlobalKey();
  final entree = OverlayEntry(
    builder: (_) => Positioned(
      left: -10000,
      top: 0,
      child: RepaintBoundary(
        key: cle,
        child: Material(
          color: Colors.white,
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              SizedBox(
                width: 420,
                child: CartePremium(membre: membre, etat: etat),
              ),
              const SizedBox(width: 24),
              SizedBox(
                width: 420,
                child: CartePremium(membre: membre, etat: etat, verso: true),
              ),
            ],
          ),
        ),
      ),
    ),
  );
  Overlay.of(context, rootOverlay: true).insert(entree);
  try {
    await Future<void>.delayed(const Duration(milliseconds: 250));
    await WidgetsBinding.instance.endOfFrame;
    final limite =
        cle.currentContext?.findRenderObject() as RenderRepaintBoundary?;
    final image = await limite?.toImage(pixelRatio: 2);
    final octets = await image?.toByteData(format: ui.ImageByteFormat.png);
    return octets?.buffer.asUint8List();
  } catch (_) {
    return null;
  } finally {
    entree.remove();
  }
}

/// Valeur d'un champ, ou des points quand le profil ne
/// le renseigne pas : rien n'est jamais inventé.
String _valeurOuPoints(String valeur) => valeur.trim().isEmpty ? '...' : valeur;

/// Fonction affichée : 'Aucun' veut dire sans fonction
/// précise, la carte montre alors Membre.
String fonctionCarte(Member m) {
  final fonction = m.fonction.trim();
  if (fonction.isEmpty) return '...';
  if (fonction == 'Aucun') return 'Membre';
  return fonction;
}

/// Données d'affichage d'un état de carte : pastille et
/// point coloré, lus dans la page, jamais dans la carte.
typedef _DonneesEtatCarte = ({
  String pastilleEtat,
  Color pointEtat,
});

_DonneesEtatCarte _donneesPour(EtatCarte etat) {
  return (
    pastilleEtat: tr('Carte numérique active'),
    pointEtat: const Color(0xFF10B981),
  );
}

/// Données du bloc contextuel sous la carte, par état.
typedef _DonneesContexte = ({
  IconData icone,
  String titre,
  String description,
  String? secondaire,
});

_DonneesContexte _donneesContexte(EtatCarte etat, bool verso) {
  return (
    icone: Icons.verified,
    titre: tr('Carte numérique gratuite et active'),
    description: tr('Votre QR est disponible immédiatement.'),
    secondaire: verso ? tr('Voir le recto') : tr('Voir le verso'),
  );
}

/// Pastille d'état en haut de la page : carte numérique active.
class PastilleEtatCarte extends StatelessWidget {
  const PastilleEtatCarte({super.key, required this.etat});
  final EtatCarte etat;

  @override
  Widget build(BuildContext context) {
    final donnees = _donneesPour(etat);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        // Lot 5, diagnostic 10 déc. 2026 : pastille bleu nuit
        // sur fond sombre, 1,02 pour 1. Encre du thème, bleu
        // nuit en clair, claire en sombre.
        color: CouleursTheme.encre(context).withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 8,
            height: 8,
            decoration: BoxDecoration(
              color: donnees.pointEtat,
              shape: BoxShape.circle,
            ),
          ),
          const SizedBox(width: 6),
          Text(
            donnees.pastilleEtat,
            style: TextStyle(
              color: CouleursTheme.encre(context),
              fontSize: 11,
              fontWeight: FontWeight.w700,
            ),
          ),
        ],
      ),
    );
  }
}

/// Motif discret de la carte : micro trame de fines
/// lignes diagonales croisées, or et bleu nuit à très
/// faible opacité, et circuits fins dans les coins avec
/// de petits nœuds.
/// Mois et année, MM/AAAA, pour les dates Émis et Exp.
/// de la carte ISO ID-1 : 01/2024, jamais 1/2024.
String _moisAnnee(DateTime d) =>
    '${d.month.toString().padLeft(2, '0')}/${d.year}';

/// Guilloché subtil sur bleu nuit, maquette ISO ID-1 :
/// diagonales or très pâles et circuits dorés aux coins,
/// comme sur une carte d'identité.
class _PeintreMotifCarte extends CustomPainter {
  const _PeintreMotifCarte();

  @override
  void paint(Canvas canvas, Size size) {
    final traitOr = Paint()
      ..color = PaletteNouvelle.carteOr.withValues(alpha: 0.06)
      ..strokeWidth = 0.7;
    const pas = 26.0;
    for (var x = -size.height; x < size.width + size.height; x += pas) {
      canvas.drawLine(
          Offset(x, 0), Offset(x + size.height, size.height), traitOr);
    }
    final circuit = Paint()
      ..color = PaletteNouvelle.carteOr.withValues(alpha: 0.30)
      ..strokeWidth = 1.0
      ..style = PaintingStyle.stroke;
    final noeud = Paint()
      ..color = PaletteNouvelle.carteOr.withValues(alpha: 0.45)
      ..style = PaintingStyle.fill;
    void coin(Offset c, double sx, double sy) {
      final chemin = Path()
        ..moveTo(c.dx, c.dy + 26 * sy)
        ..lineTo(c.dx, c.dy + 10 * sy)
        ..lineTo(c.dx + 10 * sx, c.dy)
        ..lineTo(c.dx + 26 * sx, c.dy);
      canvas.drawPath(chemin, circuit);
      canvas.drawCircle(Offset(c.dx + 10 * sx, c.dy + 10 * sy), 2.2, noeud);
      canvas.drawCircle(Offset(c.dx, c.dy + 26 * sy), 1.6, noeud);
      canvas.drawCircle(Offset(c.dx + 26 * sx, c.dy), 1.6, noeud);
    }

    coin(const Offset(8, 8), 1, 1);
    coin(Offset(size.width - 8, 8), -1, 1);
    coin(Offset(8, size.height - 8), 1, -1);
    coin(Offset(size.width - 8, size.height - 8), -1, -1);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Champ numéroté de la carte ISO ID-1 : libellé gris
/// ardoise au-dessus de la valeur blanche, comme sur la
/// maquette. La valeur entière, jamais tronquée, se réduit
/// au besoin au lieu d'être coupée. Le libellé passe en
/// majuscules au rendu, la clé reste en casse normale
/// pour la traduction.
class _ChampIso extends StatelessWidget {
  const _ChampIso({
    required this.libelle,
    required this.valeur,
    required this.echelle,
    this.couleurValeur = Colors.white,
    this.tailleValeur = 13,
    this.poidsValeur = FontWeight.w700,
    this.onTap,
  });
  final String libelle;
  final String valeur;
  final double echelle;
  final Color couleurValeur;
  final double tailleValeur;
  final FontWeight poidsValeur;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final champ = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          libelle.toUpperCase(),
          maxLines: 1,
          style: TextStyle(
            fontFamily: 'Plus Jakarta Sans',
            color: const Color(0xFF94A3B8),
            fontSize: 10 * echelle,
            fontWeight: FontWeight.w600,
            letterSpacing: 0.5,
          ),
        ),
        SizedBox(height: 2 * echelle),
        FittedBox(
          fit: BoxFit.scaleDown,
          alignment: Alignment.centerLeft,
          child: Text(
            valeur,
            maxLines: 1,
            style: TextStyle(
              // Pas de famille : police par défaut, comme
              // l'ancienne carte pour le matricule.
              color: couleurValeur,
              fontSize: tailleValeur * echelle,
              fontWeight: poidsValeur,
              height: 1.2,
            ),
          ),
        ),
      ],
    );
    if (onTap == null) return champ;
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: onTap,
      child: champ,
    );
  }
}

/// Pastille Groupe sanguin non renseigné, verso de la
/// carte, maquette ISO ID-1 : pastille or cliquable, Non
/// renseigné avec un crayon, qui ouvre Mon profil pour
/// compléter. Le toucher de la pastille ne retourne pas
/// la carte, le détecteur interne gagne le geste.
class _PastilleGroupeSanguin extends StatelessWidget {
  const _PastilleGroupeSanguin({
    required this.onTap,
    required this.echelle,
  });
  final VoidCallback onTap;
  final double echelle;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: 8 * echelle,
          vertical: 3 * echelle,
        ),
        decoration: BoxDecoration(
          color: PaletteNouvelle.carteOr.withValues(alpha: 0.20),
          borderRadius: BorderRadius.circular(8 * echelle),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              tr('Non renseigné'),
              style: TextStyle(
                fontFamily: 'Plus Jakarta Sans',
                color: const Color(0xFFF7D47A),
                fontSize: 12 * echelle,
                fontWeight: FontWeight.w700,
              ),
            ),
            SizedBox(width: 4 * echelle),
            Icon(
              Icons.edit,
              size: 12 * echelle,
              color: const Color(0xFFF7D47A),
            ),
          ],
        ),
      ),
    );
  }
}

/// Pastille en haut du recto, maquette ISO ID-1 :
/// carte numérique active, gratuite et immédiate.
class _PastilleCotisation extends StatelessWidget {
  const _PastilleCotisation({required this.etat, required this.echelle});
  final EtatCarte etat;
  final double echelle;

  @override
  Widget build(BuildContext context) {
    final libelle = tr('Carte numérique active');
    const couleur = Color(0xFF34D399);
    final fond = const Color(0xFF10B981).withValues(alpha: 0.15);
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: 10 * echelle,
        vertical: 4 * echelle,
      ),
      decoration: BoxDecoration(
        color: fond,
        borderRadius: BorderRadius.circular(20 * echelle),
        border: Border.all(color: couleur.withValues(alpha: 0.40)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 6 * echelle,
            height: 6 * echelle,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: couleur,
            ),
          ),
          SizedBox(width: 6 * echelle),
          Text(
            libelle,
            style: TextStyle(
              fontFamily: 'Plus Jakarta Sans',
              color: couleur,
              fontSize: 10 * echelle,
              fontWeight: FontWeight.w700,
            ),
          ),
        ],
      ),
    );
  }
}

/// Carte officielle de membre, maquette ISO ID-1 du
/// 9 déc. 2026 : fond bleu nuit et or, ratio 1,586, recto
/// et verso, retournement au toucher, au clic et au clavier,
/// une seule face à la fois. Visuel seul, le toucher est
/// géré par la page, jamais une modification.
class CartePremium extends StatefulWidget {
  const CartePremium({
    super.key,
    required this.membre,
    this.verso = false,
    this.onTap,
    this.onOuvrirProfil,
    this.onCopierMatricule,
    this.etat = EtatCarte.active,
  });
  final Member membre;
  final bool verso;
  final VoidCallback? onTap;

  /// Ouvre Mon profil, pour compléter le groupe sanguin
  /// depuis le verso quand il n'est pas renseigné,
  /// maquette du 8 déc. 2026. Null : la pastille
  /// Non renseigné ne s'affiche pas comme cliquable.
  final VoidCallback? onOuvrirProfil;

  /// Copie du matricule au toucher, sans retourner la carte.
  final VoidCallback? onCopierMatricule;

  /// État de la carte numérique, toujours active.
  final EtatCarte etat;

  @override
  State<CartePremium> createState() => _CartePremiumState();
}

class _CartePremiumState extends State<CartePremium>
    with SingleTickerProviderStateMixin {
  late final AnimationController _rotation = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 380),
  );
  final _noeud = FocusNode();

  @override
  void initState() {
    super.initState();
    if (widget.verso) _rotation.value = 1;
  }

  @override
  void didUpdateWidget(CartePremium oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.verso != oldWidget.verso) {
      if (widget.verso) {
        _rotation.forward();
      } else {
        _rotation.reverse();
      }
    }
  }

  @override
  void dispose() {
    _rotation.dispose();
    _noeud.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: widget.verso
          ? 'Verso de la carte de membre, toucher pour voir le recto'
          : 'Recto de la carte de membre, toucher pour voir le verso',
      child: Focus(
        focusNode: _noeud,
        onKeyEvent: (noeud, evenement) {
          if (evenement is KeyDownEvent &&
              (evenement.logicalKey == LogicalKeyboardKey.enter ||
                  evenement.logicalKey == LogicalKeyboardKey.space)) {
            widget.onTap?.call();
            return KeyEventResult.handled;
          }
          return KeyEventResult.ignored;
        },
        child: GestureDetector(
          onTap: () {
            _noeud.requestFocus();
            widget.onTap?.call();
          },
          behavior: HitTestBehavior.opaque,
          child: AspectRatio(
            aspectRatio: 1.586,
            child: AnimatedBuilder(
              animation: _rotation,
              builder: (context, _) {
                final angle = _rotation.value * math.pi;
                final montreVerso = angle >= math.pi / 2;
                return Transform(
                  transform: Matrix4.identity()
                    ..setEntry(3, 2, 0.001)
                    ..rotateY(angle),
                  alignment: Alignment.center,
                  child: montreVerso
                      ? Transform(
                          transform: Matrix4.identity()..rotateY(math.pi),
                          alignment: Alignment.center,
                          child: _VersoCarte(
                            membre: widget.membre,
                            onOuvrirProfil: widget.onOuvrirProfil,
                            onCopierMatricule: widget.onCopierMatricule,
                          ),
                        )
                      : _RectoCarte(
                          membre: widget.membre,
                          etat: widget.etat,
                          onCopierMatricule: widget.onCopierMatricule,
                        ),
                );
              },
            ),
          ),
        ),
      ),
    );
  }
}

/// Recto ISO ID-1, maquette du 9 déc. 2026 : fond bleu nuit
/// en dégradé, sigle CP, nom de la structure, mention
/// officielle centrée, filet or champagne, portrait 3:4,
/// quatre rubriques numérotées, QR de vérification en bas
/// à droite, pied Émis et Exp. Tailles de la maquette,
/// adaptées à la largeur réelle par l'échelle. Le matricule
/// suit la décision du 9 déc. 2026, police par défaut, or,
/// gras 800, sans espacement, à la taille de la maquette.
class _RectoCarte extends StatelessWidget {
  const _RectoCarte(
      {required this.membre, required this.etat, this.onCopierMatricule});
  final Member membre;
  final EtatCarte etat;
  final VoidCallback? onCopierMatricule;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        // Échelle, lot D 12 déc. 2026 : à 320 px de page,
        // carte 280 px, l'ancien diviseur 420 donnait 0,667
        // et le recto débordait de 3,6 px. Diviseur 438,
        // échelle 0,639 à 280 px, le contenu tient.
        final e = (largeur / 438).clamp(0.58, 1.56);
        final m = membre;
        final initiales = initialesDe(m.name);
        final photo = memberPhotoProvider(m);
        final adresse = m.matricule.trim().isEmpty
            ? ''
            : adresseVerificationCarte(m.matricule);
        return Container(
          key: const ValueKey('rectoCarte'),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [Color(0xFF162136), PaletteNouvelle.carteBleuNuit],
            ),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.carteOr.withValues(alpha: 0.45),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.carteBleuNuit.withValues(alpha: 0.35),
                blurRadius: 24,
                offset: const Offset(0, 10),
              ),
            ],
          ),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(16),
            child: Stack(
              children: [
                const Positioned.fill(
                  child: CustomPaint(painter: _PeintreMotifCarte()),
                ),
                // Filigrane CP pâle et incliné, maquette ISO ID-1.
                Positioned(
                  right: -14 * e,
                  bottom: 8 * e,
                  child: Transform.rotate(
                    angle: -0.18,
                    child: Text(
                      'CP',
                      style: TextStyle(
                        fontFamily: 'Plus Jakarta Sans',
                        color: PaletteNouvelle.carteOr.withValues(alpha: 0.07),
                        fontSize: 110 * e,
                        fontWeight: FontWeight.w800,
                        height: 1,
                      ),
                    ),
                  ),
                ),
                // Liseré intérieur or très pâle, maquette.
                Positioned.fill(
                  child: Container(
                    margin: const EdgeInsets.all(5),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(11),
                      border: Border.all(
                        color: PaletteNouvelle.carteOr.withValues(alpha: 0.12),
                      ),
                    ),
                  ),
                ),
                Positioned.fill(
                  child: Column(
                    children: [
                      Padding(
                        padding: EdgeInsets.fromLTRB(14 * e, 10 * e, 14 * e, 0),
                        child: Column(
                          children: [
                            Row(
                              children: [
                                Container(
                                  width: 34 * e,
                                  height: 34 * e,
                                  decoration: BoxDecoration(
                                    color: PaletteNouvelle.carteOr
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(8 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.carteOr
                                          .withValues(alpha: 0.55),
                                    ),
                                  ),
                                  child: Center(
                                    child: Text(
                                      'CP',
                                      style: TextStyle(
                                        fontFamily: 'Plus Jakarta Sans',
                                        color: const Color(0xFFF7D47A),
                                        fontSize: 13 * e,
                                        fontWeight: FontWeight.w800,
                                      ),
                                    ),
                                  ),
                                ),
                                SizedBox(width: 10 * e),
                                Expanded(
                                  child: FittedBox(
                                    fit: BoxFit.scaleDown,
                                    alignment: Alignment.centerLeft,
                                    child: Text(
                                      'Connexion Prophétique',
                                      maxLines: 1,
                                      style: TextStyle(
                                        fontFamily: 'Plus Jakarta Sans',
                                        color: Colors.white,
                                        fontSize: 16 * e,
                                        fontWeight: FontWeight.w800,
                                      ),
                                    ),
                                  ),
                                ),
                                SizedBox(width: 8 * e),
                                _PastilleCotisation(etat: etat, echelle: e),
                              ],
                            ),
                            SizedBox(height: 2 * e),
                            // Mention officielle centrée, seule
                            // ligne centrée de la carte, maquette.
                            Text(
                              tr('Carte officielle de membre'),
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFFF7D47A),
                                fontSize: 12 * e,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            SizedBox(height: 4 * e),
                            // Filet or champagne sous l'en-tête.
                            Container(
                              height: 1.5,
                              decoration: const BoxDecoration(
                                gradient: LinearGradient(
                                  colors: [
                                    PaletteNouvelle.carteOr,
                                    Color(0xFFF2CE6B),
                                  ],
                                ),
                              ),
                            ),
                            SizedBox(height: 8 * e),
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                // Portrait 3:4, photo quand elle
                                // existe, initiales sinon, même
                                // fournisseur que l'en-tête.
                                Container(
                                  width: 64 * e,
                                  height: 85 * e,
                                  decoration: BoxDecoration(
                                    borderRadius: BorderRadius.circular(12 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.carteOr,
                                      width: 1.5,
                                    ),
                                    boxShadow: [
                                      BoxShadow(
                                        color: PaletteNouvelle.carteOr
                                            .withValues(alpha: 0.20),
                                        blurRadius: 10,
                                      ),
                                    ],
                                    gradient: photo == null
                                        ? RadialGradient(
                                            center: const Alignment(0, -0.3),
                                            colors: [
                                              PaletteNouvelle.carteOr
                                                  .withValues(alpha: 0.24),
                                              PaletteNouvelle.carteOr
                                                  .withValues(alpha: 0.04),
                                            ],
                                          )
                                        : null,
                                    image: photo == null
                                        ? null
                                        : DecorationImage(
                                            image: photo,
                                            fit: BoxFit.cover,
                                            alignment: const Alignment(0, -0.6),
                                          ),
                                  ),
                                  child: photo == null
                                      ? Center(
                                          child: Text(
                                            initiales.isEmpty
                                                ? '...'
                                                : initiales,
                                            style: TextStyle(
                                              fontFamily: 'Plus Jakarta Sans',
                                              color: PaletteNouvelle.carteOr,
                                              fontSize: 17 * e,
                                              fontWeight: FontWeight.w800,
                                            ),
                                          ),
                                        )
                                      : null,
                                ),
                                SizedBox(width: 12 * e),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      _ChampIso(
                                        libelle: '1. ${tr('Nom complet')}',
                                        valeur: _valeurOuPoints(m.name),
                                        echelle: e,
                                        tailleValeur: 17,
                                        poidsValeur: FontWeight.w800,
                                      ),
                                      SizedBox(height: 5 * e),
                                      _ChampIso(
                                        libelle: '2. ${tr('N° membre')}',
                                        valeur: _valeurOuPoints(m.matricule),
                                        echelle: e,
                                        couleurValeur: PaletteNouvelle.carteOr,
                                        tailleValeur: 15,
                                        poidsValeur: FontWeight.w800,
                                        onTap: onCopierMatricule,
                                      ),
                                      SizedBox(height: 5 * e),
                                      _ChampIso(
                                        libelle: '3. ${tr('Fonction')}',
                                        valeur: fonctionCarte(m),
                                        echelle: e,
                                      ),
                                      SizedBox(height: 5 * e),
                                      _ChampIso(
                                        libelle: '4. ${tr('Établissement')}',
                                        valeur: _valeurOuPoints(m.etab),
                                        echelle: e,
                                      ),
                                    ],
                                  ),
                                ),
                                SizedBox(width: 12 * e),
                                // QR de vérification en bas à droite.
                                Column(
                                  mainAxisAlignment: MainAxisAlignment.end,
                                  children: [
                                    Container(
                                      width: 60 * e,
                                      height: 60 * e,
                                      child: adresse.isEmpty
                                          ? const Center(child: Text('...'))
                                          : QrCarteSigne(
                                              matricule: m.matricule,
                                              taille: 60 * e,
                                            ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                            SizedBox(height: 8 * e),
                          ],
                        ),
                      ),
                      const Spacer(),
                      Container(
                        width: double.infinity,
                        padding: EdgeInsets.symmetric(
                          horizontal: 14 * e,
                          vertical: 7 * e,
                        ),
                        decoration: BoxDecoration(
                          border: Border(
                            top: BorderSide(
                              color: Colors.white.withValues(alpha: 0.15),
                            ),
                          ),
                        ),
                        child: Row(
                          children: [
                            Text(
                              tr('ÉMIS :'),
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFF94A3B8),
                                fontSize: 11 * e,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            SizedBox(width: 4 * e),
                            Text(
                              _moisAnnee(m.since),
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: Colors.white,
                                fontSize: 11 * e,
                                fontWeight: FontWeight.w800,
                              ),
                            ),
                            SizedBox(width: 12 * e),
                            Text(
                              tr('EXP. :'),
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFF94A3B8),
                                fontSize: 11 * e,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            SizedBox(width: 4 * e),
                            Text(
                              _moisAnnee(m.validUntil),
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFFF7D47A),
                                fontSize: 11 * e,
                                fontWeight: FontWeight.w800,
                              ),
                            ),
                            const Spacer(),
                            Flexible(
                              child: FittedBox(
                                fit: BoxFit.scaleDown,
                                alignment: Alignment.centerRight,
                                child: Text(
                                  tr('Touchez pour le verso ↻'),
                                  style: TextStyle(
                                    fontFamily: 'Plus Jakarta Sans',
                                    color: const Color(0xFFCBD5E1),
                                    fontSize: 11 * e,
                                    fontWeight: FontWeight.w500,
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

/// Verso ISO ID-1, maquette du 9 déc. 2026 : en-tête
/// Détails de validité et cotisation, grille de six
/// cellules, Création, Expiration, Durée, Accès, Groupe
/// sanguin et Membre depuis, puis pied avec le matricule.
/// Le groupe sanguin vient du membre, servi par GET /moi,
/// il s'affiche en points quand il n'est pas renseigné,
/// avec une pastille cliquable vers Mon profil quand elle
/// est branchée. La ligne Accès tient sur une seule ligne.
class _VersoCarte extends StatelessWidget {
  const _VersoCarte(
      {required this.membre, this.onOuvrirProfil, this.onCopierMatricule});
  final Member membre;
  final VoidCallback? onCopierMatricule;

  /// Ouvre Mon profil, pour compléter le groupe sanguin
  /// depuis la pastille Non renseigné, maquette du
  /// 8 déc. 2026. Null : la pastille n'est pas cliquable.
  final VoidCallback? onOuvrirProfil;

  Widget _cellule({
    required String libelle,
    required Widget valeur,
    required double e,
  }) {
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 10 * e, vertical: 7 * e),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.04),
        borderRadius: BorderRadius.circular(12 * e),
        border: Border.all(
          color: Colors.white.withValues(alpha: 0.10),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(
            libelle.toUpperCase(),
            maxLines: 1,
            style: TextStyle(
              fontFamily: 'Plus Jakarta Sans',
              color: const Color(0xFF94A3B8),
              fontSize: 9 * e,
              fontWeight: FontWeight.w600,
              letterSpacing: 0.5,
            ),
          ),
          SizedBox(height: 2 * e),
          valeur,
        ],
      ),
    );
  }

  Widget _valeurCellule(
    String valeur,
    double e, {
    Color couleur = Colors.white,
    double taille = 13,
  }) {
    return FittedBox(
      fit: BoxFit.scaleDown,
      alignment: Alignment.centerLeft,
      child: Text(
        valeur,
        maxLines: 1,
        style: TextStyle(
          fontFamily: 'Plus Jakarta Sans',
          color: couleur,
          fontSize: taille * e,
          fontWeight: FontWeight.w800,
          height: 1.2,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        // Échelle, lot D 12 déc. 2026 : à 320 px de page,
        // carte 280 px, l'ancien diviseur 420 donnait 0,667
        // et le recto débordait de 3,6 px. Diviseur 438,
        // échelle 0,639 à 280 px, le contenu tient.
        final e = (largeur / 438).clamp(0.58, 1.56);
        final m = membre;
        return Container(
          key: const ValueKey('versoCarte'),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [Color(0xFF162136), PaletteNouvelle.carteBleuNuit],
            ),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.carteOr.withValues(alpha: 0.45),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.carteBleuNuit.withValues(alpha: 0.35),
                blurRadius: 24,
                offset: const Offset(0, 10),
              ),
            ],
          ),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(16),
            child: Stack(
              children: [
                const Positioned.fill(
                  child: CustomPaint(painter: _PeintreMotifCarte()),
                ),
                Positioned(
                  right: -14 * e,
                  bottom: 8 * e,
                  child: Transform.rotate(
                    angle: -0.18,
                    child: Text(
                      'CP',
                      style: TextStyle(
                        fontFamily: 'Plus Jakarta Sans',
                        color: PaletteNouvelle.carteOr.withValues(alpha: 0.07),
                        fontSize: 110 * e,
                        fontWeight: FontWeight.w800,
                        height: 1,
                      ),
                    ),
                  ),
                ),
                Positioned.fill(
                  child: Container(
                    margin: const EdgeInsets.all(5),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(11),
                      border: Border.all(
                        color: PaletteNouvelle.carteOr.withValues(alpha: 0.12),
                      ),
                    ),
                  ),
                ),
                Positioned.fill(
                  child: Column(
                    children: [
                      Padding(
                        padding: EdgeInsets.fromLTRB(14 * e, 10 * e, 14 * e, 0),
                        child: Column(
                          children: [
                            Row(
                              children: [
                                Container(
                                  width: 28 * e,
                                  height: 28 * e,
                                  decoration: BoxDecoration(
                                    color: PaletteNouvelle.carteOr
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(7 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.carteOr
                                          .withValues(alpha: 0.55),
                                    ),
                                  ),
                                  child: Center(
                                    child: Text(
                                      'CP',
                                      style: TextStyle(
                                        fontFamily: 'Plus Jakarta Sans',
                                        color: const Color(0xFFF7D47A),
                                        fontSize: 11 * e,
                                        fontWeight: FontWeight.w800,
                                      ),
                                    ),
                                  ),
                                ),
                                SizedBox(width: 8 * e),
                                Expanded(
                                  child: FittedBox(
                                    fit: BoxFit.scaleDown,
                                    alignment: Alignment.centerLeft,
                                    child: Text(
                                      tr('Détails de validité & cotisation'),
                                      maxLines: 1,
                                      style: TextStyle(
                                        fontFamily: 'Plus Jakarta Sans',
                                        color: Colors.white,
                                        fontSize: 15 * e,
                                        fontWeight: FontWeight.w800,
                                      ),
                                    ),
                                  ),
                                ),
                                SizedBox(width: 8 * e),
                                Container(
                                  padding: EdgeInsets.symmetric(
                                    horizontal: 10 * e,
                                    vertical: 4 * e,
                                  ),
                                  decoration: BoxDecoration(
                                    color: PaletteNouvelle.carteOr
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(20 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.carteOr
                                          .withValues(alpha: 0.45),
                                    ),
                                  ),
                                  child: Text(
                                    tr('12 mois'),
                                    style: TextStyle(
                                      fontFamily: 'Plus Jakarta Sans',
                                      color: const Color(0xFFF7D47A),
                                      fontSize: 10 * e,
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            SizedBox(height: 8 * e),
                            GridView.count(
                              crossAxisCount: 2,
                              shrinkWrap: true,
                              physics: const NeverScrollableScrollPhysics(),
                              mainAxisSpacing: 8 * e,
                              crossAxisSpacing: 8 * e,
                              childAspectRatio: 4.15,
                              children: [
                                _cellule(
                                  libelle: tr('Création'),
                                  valeur:
                                      _valeurCellule(_moisAnnee(m.since), e),
                                  e: e,
                                ),
                                _cellule(
                                  libelle: tr('Expiration'),
                                  valeur: _valeurCellule(
                                    _moisAnnee(m.validUntil),
                                    e,
                                    couleur: const Color(0xFFF7D47A),
                                  ),
                                  e: e,
                                ),
                                _cellule(
                                  libelle: tr('Durée'),
                                  valeur: _valeurCellule(
                                    tr('12 mois'),
                                    e,
                                    couleur: const Color(0xFF34D399),
                                  ),
                                  e: e,
                                ),
                                _cellule(
                                  libelle: tr('Accès'),
                                  valeur: _valeurCellule(
                                    tr('Cultes, camps & retraites'),
                                    e,
                                    taille: 11,
                                  ),
                                  e: e,
                                ),
                                _cellule(
                                  libelle: tr('Groupe sanguin'),
                                  valeur: m.groupeSanguin.isEmpty &&
                                          onOuvrirProfil != null
                                      ? _PastilleGroupeSanguin(
                                          onTap: onOuvrirProfil!,
                                          echelle: e,
                                        )
                                      : _valeurCellule(
                                          m.groupeSanguin.isEmpty
                                              ? '...'
                                              : m.groupeSanguin,
                                          e,
                                        ),
                                  e: e,
                                ),
                                _cellule(
                                  libelle: tr('Membre depuis'),
                                  valeur:
                                      _valeurCellule('${m.anneeAffichee}', e),
                                  e: e,
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                      const Spacer(),
                      Container(
                        width: double.infinity,
                        padding: EdgeInsets.symmetric(
                          horizontal: 14 * e,
                          vertical: 7 * e,
                        ),
                        decoration: BoxDecoration(
                          border: Border(
                            top: BorderSide(
                              color: Colors.white.withValues(alpha: 0.15),
                            ),
                          ),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              flex: 3,
                              child: FittedBox(
                                fit: BoxFit.scaleDown,
                                alignment: Alignment.centerLeft,
                                child: Text(
                                  _valeurOuPoints(m.name),
                                  maxLines: 1,
                                  style: TextStyle(
                                    fontFamily: 'Plus Jakarta Sans',
                                    color: Colors.white,
                                    fontSize: 13 * e,
                                    fontWeight: FontWeight.w800,
                                  ),
                                ),
                              ),
                            ),
                            SizedBox(width: 10 * e),
                            if (m.matricule.isNotEmpty)
                              QrCarteSigne(
                                matricule: m.matricule,
                                taille: 38 * e,
                              ),
                            SizedBox(width: 10 * e),
                            Expanded(
                              flex: 2,
                              child: GestureDetector(
                                behavior: HitTestBehavior.opaque,
                                onTap: onCopierMatricule,
                                child: FittedBox(
                                  fit: BoxFit.scaleDown,
                                  alignment: Alignment.centerRight,
                                  child: Text(
                                    _valeurOuPoints(m.matricule),
                                    maxLines: 1,
                                    style: TextStyle(
                                      color: PaletteNouvelle.carteOr,
                                      fontSize: 13 * e,
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

/// Bloc contextuel sous la carte, par état, avec son bouton
/// secondaire quand il a une vraie action.
class BlocContexteCarte extends StatelessWidget {
  const BlocContexteCarte({
    super.key,
    required this.etat,
    required this.verso,
    this.onSecondaire,
  });
  final EtatCarte etat;
  final bool verso;
  final VoidCallback? onSecondaire;

  @override
  Widget build(BuildContext context) {
    final donnees = _donneesContexte(etat, verso);
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        // Lot 5, diagnostic 10 déc. 2026 : carte blanche codée
        // en dur. Carte du thème, textes du thème.
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: PaletteNouvelle.carteBleuNuit.withValues(alpha: 0.06),
        ),
      ),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            decoration: BoxDecoration(
              color: PaletteNouvelle.carteOr.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(12),
            ),
            child:
                Icon(donnees.icone, color: PaletteNouvelle.carteOr, size: 18),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  donnees.titre,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: CouleursTheme.encre(context),
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  donnees.description,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: CouleursTheme.doux(context),
                    fontSize: 11,
                  ),
                ),
              ],
            ),
          ),
          if (donnees.secondaire != null) ...[
            const SizedBox(width: 8),
            TextButton(
              onPressed: onSecondaire,
              style: TextButton.styleFrom(
                backgroundColor: CouleursTheme.pastille(context),
                padding:
                    const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                ),
              ),
              child: Text(
                donnees.secondaire!,
                style: TextStyle(
                  color: CouleursTheme.encre(context),
                  fontSize: 11,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

/// Carte physique optionnelle, retrait au siège.
/// Android et site web : prix et paiement visibles.
/// iOS : demande de retrait seule, aucun prix, aucun
/// bouton de paiement.
class BlocCartePhysique extends StatelessWidget {
  const BlocCartePhysique({
    super.key,
    required this.demande,
    required this.paiementVisible,
    required this.paiementConfirme,
    required this.paiementEnAttente,
    required this.enCours,
    required this.onDemander,
    required this.onPayer,
    required this.onVoirPaiements,
  });

  final DemandeCartePhysique? demande;
  final bool paiementVisible;
  final bool paiementConfirme;
  final bool paiementEnAttente;
  final bool enCours;
  final VoidCallback? onDemander;
  final VoidCallback? onPayer;
  final VoidCallback? onVoirPaiements;

  String get _statut {
    return switch (demande?.statut ?? StatutCartePhysique.aucune) {
      StatutCartePhysique.aucune => tr('Optionnelle'),
      StatutCartePhysique.enAttente => tr('En attente'),
      StatutCartePhysique.prete => tr('Prête'),
      StatutCartePhysique.retiree => tr('Retirée'),
    };
  }

  String get _description {
    final statut = demande?.statut ?? StatutCartePhysique.aucune;
    if (statut == StatutCartePhysique.prete) {
      return tr('Votre carte physique est prête à retirer au siège.');
    }
    if (statut == StatutCartePhysique.retiree) {
      return tr('Votre carte physique a été retirée au siège.');
    }
    if (statut == StatutCartePhysique.enAttente) {
      if (paiementVisible && paiementEnAttente) {
        return tr(
            'Demande reçue. Paiement en attente de validation par la structure.');
      }
      if (paiementVisible && paiementConfirme) {
        return tr(
            'Demande reçue. La structure prépare votre carte pour le retrait au siège.');
      }
      return tr(
          'Demande reçue. La structure prépare votre carte pour le retrait au siège.');
    }
    if (paiementVisible && paiementConfirme) {
      return tr(
          'Paiement confirmé. Demandez le retrait de votre carte physique au siège.');
    }
    if (paiementVisible && paiementEnAttente) {
      return tr('Paiement en attente de validation par la structure.');
    }
    return paiementVisible
        ? tr('Carte physique optionnelle, retrait au siège : 1 000 FCFA.')
        : tr('Carte physique optionnelle, demande de retrait au siège.');
  }

  @override
  Widget build(BuildContext context) {
    final statut = demande?.statut ?? StatutCartePhysique.aucune;
    final peutDemander = statut == StatutCartePhysique.aucune ||
        statut == StatutCartePhysique.retiree;
    final peutPayer = paiementVisible &&
        !paiementConfirme &&
        !paiementEnAttente &&
        statut != StatutCartePhysique.prete;
    return Container(
      key: const ValueKey('blocCartePhysique'),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: PaletteNouvelle.carteBleuNuit.withValues(alpha: 0.06),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.carteOr.withValues(alpha: 0.15),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(
                  Icons.badge_outlined,
                  color: PaletteNouvelle.carteOr,
                  size: 18,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Text(
                  tr('Carte physique'),
                  style: TextStyle(
                    color: CouleursTheme.encre(context),
                    fontSize: 14,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              Chip(
                label: Text(_statut),
                visualDensity: VisualDensity.compact,
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            _description,
            style: TextStyle(
              color: CouleursTheme.doux(context),
              fontSize: 12,
            ),
          ),
          if (peutDemander ||
              peutPayer ||
              (paiementVisible && paiementEnAttente)) ...[
            const SizedBox(height: 12),
            if (peutDemander)
              FilledButton.icon(
                key: const ValueKey('demanderCartePhysique'),
                onPressed: enCours ? null : onDemander,
                icon: const Icon(Icons.storefront_outlined, size: 18),
                label: Text(
                  paiementVisible
                      ? tr('Demander ma carte physique')
                      : tr('Demander le retrait au siège'),
                ),
              ),
            if (peutDemander && peutPayer) const SizedBox(height: 8),
            if (peutPayer)
              OutlinedButton.icon(
                key: const ValueKey('payerCartePhysique'),
                onPressed: enCours ? null : onPayer,
                icon: const Icon(Icons.credit_card, size: 18),
                label: Text(tr('Payer la carte physique • 1 000 FCFA')),
              ),
            if (paiementVisible && paiementEnAttente)
              OutlinedButton.icon(
                onPressed: enCours ? null : onVoirPaiements,
                icon: const Icon(Icons.receipt_long_outlined, size: 18),
                label: Text(tr('Mes paiements')),
              ),
          ],
        ],
      ),
    );
  }
}

/// Bouton principal doré, dégradé or comme dans le fichier
/// d'Axel.
class _BoutonOr extends StatelessWidget {
  const _BoutonOr({
    required this.label,
    required this.icone,
    required this.onPressed,
  });
  final String label;
  final IconData icone;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [
            PaletteNouvelle.carteOr,
            Color(0xFFDDB34E),
            Color(0xFFC5962E),
          ],
        ),
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.carteOr.withValues(alpha: 0.52),
            blurRadius: 26,
            offset: const Offset(0, 12),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onPressed,
          borderRadius: BorderRadius.circular(16),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 20),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(icone, color: PaletteNouvelle.carteBleuNuit, size: 18),
                const SizedBox(width: 8),
                // Lot 7, diagnostic 10 déc. 2026 : « Créer ma
                // carte, 1 000 FCFA » dépassait de 16 px à 320 px.
                // Le libellé tronque avec ellipsis au lieu de
                // déborder.
                Flexible(
                  child: Text(
                    label,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      color: PaletteNouvelle.carteBleuNuit,
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Présenter ma carte, plein écran blanc, QR grand pour
/// l'accueil. Le QR encode l'adresse de vérification et se
/// présente sans connexion. La luminosité du téléphone reste
/// réglée par le membre, aucun réglage forcé sans permission.
class PagePresentationCarte extends StatelessWidget {
  const PagePresentationCarte({
    super.key,
    required this.membre,
    required this.etat,
  });
  final Member membre;
  final EtatCarte etat;

  @override
  Widget build(BuildContext context) {
    final adresse = membre.matricule.trim().isEmpty
        ? ''
        : adresseVerificationCarte(membre.matricule);
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      tr('Présenter ma carte'),
                      style: const TextStyle(
                        color: PaletteNouvelle.carteBleuNuit,
                        fontSize: 20,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.close,
                        color: PaletteNouvelle.carteBleuNuit),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(
                  _valeurOuPoints(membre.name),
                  maxLines: 1,
                  style: const TextStyle(
                    color: PaletteNouvelle.carteBleuNuit,
                    fontSize: 28,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              const SizedBox(height: 6),
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(
                  _valeurOuPoints(membre.matricule),
                  maxLines: 1,
                  style: const TextStyle(
                    color: PaletteNouvelle.carteOrFonce,
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              const SizedBox(height: 10),
              Center(child: PastilleEtatCarte(etat: etat)),
              const SizedBox(height: 24),
              Center(
                child: adresse.isEmpty
                    ? const Text('...')
                    : QrCarteSigne(
                        matricule: membre.matricule,
                        taille: 260,
                      ),
              ),
              const SizedBox(height: 18),
              Text(
                tr('Vérification hors ligne : présentez ce QR même sans connexion. Augmentez la luminosité si le QR se scanne mal.'),
                textAlign: TextAlign.center,
                style: const TextStyle(color: Color(0xFF54626F), fontSize: 13),
              ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}

class PageCarteNouvelle extends StatefulWidget {
  const PageCarteNouvelle({
    super.key,
    this.service,
    this.onPayerCartePhysique,
    this.onVoirPaiements,
    this.onOuvrirProfil,
    this.paiementPhysiqueVisible,
  });
  final ServiceProfil? service;

  /// Paiement de la carte physique optionnelle, Android et
  /// site web seulement. Renvoie la référence créée, ou null
  /// si le membre annule avant la création.
  final Future<String?> Function()? onPayerCartePhysique;

  /// Mes paiements, depuis le bloc physique en attente.
  final VoidCallback? onVoirPaiements;

  /// Injection pour les tests. Null : règle plateforme,
  /// Android et site web seulement, jamais iOS.
  final bool? paiementPhysiqueVisible;

  /// Mon profil, pour compléter le groupe sanguin depuis
  /// la pastille Non renseigné du verso, maquette du
  /// 8 déc. 2026. Null : la pastille n'est pas cliquable.
  final VoidCallback? onOuvrirProfil;

  @override
  State<PageCarteNouvelle> createState() => _PageCarteNouvelleState();
}

class _PageCarteNouvelleState extends State<PageCarteNouvelle> {
  late final ServiceProfil _service;
  var _charge = false;
  var _verso = false;
  var _physiqueEnCours = false;

  bool get _paiementPhysiqueVisible =>
      widget.paiementPhysiqueVisible ?? paiementCartePhysiqueVisible();

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceProfilReel();
    _charger();
  }

  Future<void> _charger() async {
    await _service.charger();
    if (mounted) setState(() => _charge = true);
  }

  void _basculerVerso() => setState(() => _verso = !_verso);

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  Future<void> _demanderCartePhysique() async {
    if (_physiqueEnCours) return;
    setState(() => _physiqueEnCours = true);
    final ok = await _service.demanderCartePhysique();
    if (!mounted) return;
    setState(() => _physiqueEnCours = false);
    _dire(ok
        ? tr('Demande de carte physique reçue. Retrait au siège.')
        : tr('Demande impossible pour le moment. Réessaie plus tard.'));
  }

  Future<void> _payerCartePhysique() async {
    final payer = widget.onPayerCartePhysique;
    if (payer == null || _physiqueEnCours || !_paiementPhysiqueVisible) {
      return;
    }
    setState(() => _physiqueEnCours = true);
    final reference = await payer();
    if (!mounted) return;
    if (reference != null && reference.isNotEmpty) {
      // La demande rattache le paiement côté serveur. Si elle
      // existe déjà, le même appel la renvoie avec le paiement.
      await _service.demanderCartePhysique();
    } else {
      await _service.charger();
    }
    if (!mounted) return;
    setState(() => _physiqueEnCours = false);
  }

  void _partagerIdentifiant(String matricule) {
    _copierIdentifiant(matricule);
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('${tr('Identifiant')} $matricule ${tr('copié')}')),
    );
  }

  /// Copie lancée sans attendre : dans les tests, le canal
  /// presse-papiers ne répond jamais, le toast ne doit pas
  /// attendre derrière. L'erreur est avalée ici, jamais
  /// remontée sans gestion.
  Future<void> _copierIdentifiant(String matricule) async {
    try {
      await Clipboard.setData(ClipboardData(text: matricule));
    } catch (_) {
      // Presse-papiers indisponible, le matricule reste
      // visible sur la carte.
    }
  }

  Future<void> _presenter(Member m, EtatCarte etat) async {
    await Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PagePresentationCarte(membre: m, etat: etat),
      ),
    );
  }

  Future<void> _exporter(Member m, EtatCarte etat, String format) async {
    final png = await exporterCartePng(context, membre: m, etat: etat);
    if (!mounted) return;
    if (png == null || png.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Export de la carte impossible.'))),
      );
      return;
    }
    final base =
        'carte-membre-${m.matricule.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]+'), '-')}';
    try {
      if (format == 'pdf') {
        final pdf = pdfDepuisPngCarte(png);
        if (pdf == null) throw StateError('pdf');
        await downloadBytesFile('$base.pdf', pdf, 'application/pdf');
      } else if (format == 'partage') {
        await SharePlus.instance.share(
          ShareParams(
            files: [
              XFile.fromData(png, name: '$base.png', mimeType: 'image/png')
            ],
            text: '${tr('Carte de membre')} ${m.matricule}',
          ),
        );
        return;
      } else if (!await saveToGallery(png, base)) {
        await telechargerImage(png, '$base.png', 'image/png');
      }
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Carte exportée.'))),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Export de la carte impossible.'))),
        );
      }
    }
  }

  Widget _actionsCarte(Member m, EtatCarte etat, {bool grandEcran = false}) {
    final actions = <(IconData, String, VoidCallback?)>[
      (Icons.qr_code_2, tr('Présenter ma carte'), () => _presenter(m, etat)),
      (
        Icons.image_outlined,
        tr('Télécharger PNG'),
        () => _exporter(m, etat, 'png')
      ),
      (
        Icons.picture_as_pdf_outlined,
        tr('Télécharger PDF'),
        () => _exporter(m, etat, 'pdf')
      ),
      (
        Icons.share_outlined,
        tr('Partager'),
        () => _exporter(m, etat, 'partage')
      ),
      if (_paiementPhysiqueVisible)
        (
          Icons.receipt_long_outlined,
          tr('Reçus et historique'),
          widget.onVoirPaiements
        ),
      if (!grandEcran)
        (Icons.account_balance_wallet_outlined, tr('Wallet'), null),
    ];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Présenter ma carte pleine largeur, lot D 12 déc.
        // 2026 : en demi-largeur à 320 px, le libellé était
        // coupé. Les autres actions restent en grille.
        OutlinedButton.icon(
          key: const ValueKey('boutonPresenterCarte'),
          onPressed: actions.first.$3,
          style: OutlinedButton.styleFrom(
            minimumSize: const Size.fromHeight(48),
          ),
          icon: Icon(actions.first.$1, size: 18),
          label: Text(
            actions.first.$2,
            maxLines: 1,
            textAlign: TextAlign.center,
          ),
        ),
        const SizedBox(height: 8),
        GridView.count(
          crossAxisCount: grandEcran ? 4 : 2,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          mainAxisSpacing: 8,
          crossAxisSpacing: 8,
          childAspectRatio: grandEcran ? 2.4 : 2.9,
          children: [
            for (final action in actions.skip(1))
              OutlinedButton.icon(
                onPressed: action.$3,
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                  textStyle: const TextStyle(fontSize: 13),
                ),
                icon: Icon(action.$1, size: 16),
                label: Text(
                  action.$2,
                  maxLines: 2,
                  textAlign: TextAlign.center,
                ),
              ),
          ],
        ),
        if (!grandEcran) const SizedBox(height: 6),
        if (!grandEcran)
          Text(
            tr('Apple Wallet et Google Wallet ne sont pas disponibles. Ils exigent un service signé payant. Le PNG et le PDF restent utilisables.'),
            textAlign: TextAlign.center,
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 11),
          ),
      ],
    );
  }

  Widget _banniere(String texte, IconData icone) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: PaletteNouvelle.carteOr.withValues(alpha: 0.14),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: PaletteNouvelle.carteOr),
      ),
      child: Row(
        children: [
          Icon(icone, color: CouleursTheme.orTexte(context)),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              texte,
              style:
                  TextStyle(color: CouleursTheme.encre(context), fontSize: 12),
            ),
          ),
        ],
      ),
    );
  }

  Widget _aideCarte(Member m) {
    return ExpansionTile(
      title: Text(tr('Aide carte')),
      children: [
        ListTile(
          leading: const Icon(Icons.phonelink_erase_outlined),
          title: Text(tr('Carte perdue ou téléphone volé')),
          subtitle: Text(tr(
              'Prévenez la structure pour bloquer l’ancien QR. Votre matricule reste le même.')),
        ),
        ListTile(
          leading: const Icon(Icons.photo_camera_outlined),
          title: Text(tr('Changer ma photo')),
          subtitle: Text(tr('La photo se change dans Mon profil.')),
          trailing: const Icon(Icons.chevron_right),
          onTap: widget.onOuvrirProfil,
        ),
        ListTile(
          leading: const Icon(Icons.qr_code_scanner),
          title: Text(tr('Le QR ne se scanne pas')),
          subtitle: Text(tr(
              'Ouvrez Présenter ma carte, augmentez la luminosité, ou donnez le matricule.')),
        ),
      ],
    );
  }

  Widget _boutonPrincipal(EtatCarte etat, Member m) {
    return _BoutonOr(
      label: tr('Partager mon identifiant membre'),
      icone: Icons.share,
      onPressed: () => _partagerIdentifiant(m.matricule),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    final m = _service.membre;
    if (m == null) {
      return Center(child: Text(tr('Connectez-vous pour voir votre carte.')));
    }
    final etat = _service.etatCarte;
    final grandEcran = MediaQuery.sizeOf(context).width >= 600;
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(grandEcran ? 10 : 20, 20,
          grandEcran ? 10 : 20, 24 + MediaQuery.paddingOf(context).bottom),
      child: Center(
        child: ConstrainedBox(
          constraints:
              BoxConstraints(maxWidth: grandEcran ? 900 : double.infinity),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      tr('Ma carte'),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                        fontSize: 24,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  // Pastille réductible à 320 px, lot D 12 déc.
                  // 2026 : la ligne débordait de 27 px.
                  Flexible(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.centerRight,
                      child: PastilleEtatCarte(etat: etat),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              if (rappelExpirationCarte(m)) ...[
                _banniere(
                  joursAvantExpirationCarte(m) < 0
                      ? tr(
                          'Carte expirée. Contactez la structure. Aucun blocage pour cotisation impayée.')
                      : '${tr('Expiration proche')} : ${_moisAnnee(m.validUntil)}. ${tr('Aucun blocage pour cotisation impayée.')}',
                  Icons.event_busy_outlined,
                ),
                const SizedBox(height: 12),
              ],
              Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 680),
                  child: CartePremium(
                    membre: m,
                    verso: _verso,
                    onTap: _basculerVerso,
                    onOuvrirProfil: widget.onOuvrirProfil,
                    onCopierMatricule: () => _partagerIdentifiant(m.matricule),
                    etat: etat,
                  ),
                ),
              ),
              const SizedBox(height: 10),
              Text(
                _verso
                    ? tr('Touchez la carte pour voir le recto')
                    : tr('Touchez la carte pour voir le verso'),
                textAlign: TextAlign.center,
                style:
                    TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
              ),
              const SizedBox(height: 16),
              BlocContexteCarte(
                etat: etat,
                verso: _verso,
                onSecondaire: _basculerVerso,
              ),
              const SizedBox(height: 12),
              BlocCartePhysique(
                demande: _service.demandeCartePhysique,
                paiementVisible: _paiementPhysiqueVisible,
                paiementConfirme: _service.cartePhysiquePayee,
                paiementEnAttente: _service.paiementCartePhysiqueEnAttente,
                enCours: _physiqueEnCours,
                onDemander: _demanderCartePhysique,
                onPayer: _payerCartePhysique,
                onVoirPaiements: widget.onVoirPaiements,
              ),
              const SizedBox(height: 16),
              _boutonPrincipal(etat, m),
              const SizedBox(height: 14),
              _actionsCarte(m, etat, grandEcran: grandEcran),
              const SizedBox(height: 8),
              _aideCarte(m),
              if (!grandEcran) const SizedBox(height: 12),
              if (!grandEcran)
                Text(
                  tr('Visuel seul, la carte ne se modifie pas ici. Pour changer vos informations, ouvrez Mon profil depuis l’en-tête.'),
                  textAlign: TextAlign.center,
                  style: TextStyle(
                      color: CouleursTheme.doux(context), fontSize: 12),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
