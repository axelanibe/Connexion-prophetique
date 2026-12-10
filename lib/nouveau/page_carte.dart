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
// du tiroir. Trois états, lus dans GET /moi/paiements et
// statut_adhesion : verrouillée, en attente de validation,
// validée. Les onglets segmentés montrent l'état réel venu
// du serveur, ils ne le changent pas.
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../app_models.dart';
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
  return switch (etat) {
    EtatCarte.verrouillee => (
        pastilleEtat: tr('Non payée'),
        pointEtat: PaletteNouvelle.or,
      ),
    EtatCarte.enAttente => (
        pastilleEtat: tr('En attente'),
        pointEtat: const Color(0xFFF59E0B),
      ),
    EtatCarte.validee => (
        pastilleEtat: tr('Validée'),
        pointEtat: const Color(0xFF10B981),
      ),
  };
}

/// Données du bloc contextuel sous la carte, par état.
typedef _DonneesContexte = ({
  IconData icone,
  String titre,
  String description,
  String? secondaire,
});

_DonneesContexte _donneesContexte(EtatCarte etat, bool verso) {
  return switch (etat) {
    EtatCarte.verrouillee => (
        icone: Icons.auto_awesome,
        titre: tr('Accès membre officiel Connexion Prophétique'),
        description:
            tr('Activation unique à 1 000 FCFA • Badge numérique & QR'),
        secondaire: verso ? tr('Voir le recto') : tr('Voir le verso'),
      ),
    EtatCarte.enAttente => (
        icone: Icons.badge,
        titre: tr('Dossier de carte en cours de validation'),
        description: tr('Votre reçu 1 000 FCFA est pris en compte'),
        secondaire: tr('Mes paiements'),
      ),
    EtatCarte.validee => (
        icone: Icons.verified,
        titre: tr('Avantages membre actifs'),
        description:
            tr('Identification rapide, événements & ressources exclusives'),
        secondaire: null,
      ),
  };
}

/// Pastille d'état en haut de la page : point coloré et
/// libellé, Non payée, En attente, Validée.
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

/// Onglets segmentés Non payée, En attente, Validée.
/// Ils montrent l'état réel venu du serveur, ils ne le
/// changent pas : aucun toucher ne change l'état.
class ControleSegmenteEtat extends StatelessWidget {
  const ControleSegmenteEtat({super.key, required this.etat});
  final EtatCarte etat;

  @override
  Widget build(BuildContext context) {
    final labels = [tr('Non payée'), tr('En attente'), tr('Validée')];
    final index = switch (etat) {
      EtatCarte.verrouillee => 0,
      EtatCarte.enAttente => 1,
      EtatCarte.validee => 2,
    };
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        // Lot 5, diagnostic 10 déc. 2026 : conteneur blanc codé
        // en dur. Carte du thème, segment actif bleu nuit à
        // texte blanc, gardé, lisible dans les deux modes.
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.06),
            blurRadius: 20,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Row(
        children: [
          for (var i = 0; i < 3; i++)
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 8),
                decoration: BoxDecoration(
                  color: i == index
                      ? PaletteNouvelle.bleuNuit
                      : Colors.transparent,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  labels[i],
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color:
                        i == index ? Colors.white : CouleursTheme.doux(context),
                  ),
                ),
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
      ..color = PaletteNouvelle.or.withValues(alpha: 0.06)
      ..strokeWidth = 0.7;
    const pas = 26.0;
    for (var x = -size.height; x < size.width + size.height; x += pas) {
      canvas.drawLine(
          Offset(x, 0), Offset(x + size.height, size.height), traitOr);
    }
    final circuit = Paint()
      ..color = PaletteNouvelle.or.withValues(alpha: 0.30)
      ..strokeWidth = 1.0
      ..style = PaintingStyle.stroke;
    final noeud = Paint()
      ..color = PaletteNouvelle.or.withValues(alpha: 0.45)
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
  });
  final String libelle;
  final String valeur;
  final double echelle;
  final Color couleurValeur;
  final double tailleValeur;
  final FontWeight poidsValeur;

  @override
  Widget build(BuildContext context) {
    return Column(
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
          color: PaletteNouvelle.or.withValues(alpha: 0.20),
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

/// Pastille de cotisation en haut du recto, maquette ISO
/// ID-1 : Cotisation à jour en vert quand la carte est
/// validée, En attente en ambre, Non payée en ardoise.
class _PastilleCotisation extends StatelessWidget {
  const _PastilleCotisation({required this.etat, required this.echelle});
  final EtatCarte etat;
  final double echelle;

  @override
  Widget build(BuildContext context) {
    final (libelle, couleur, fond) = switch (etat) {
      EtatCarte.validee => (
          tr('Cotisation à jour'),
          const Color(0xFF34D399),
          const Color(0xFF10B981).withValues(alpha: 0.15),
        ),
      EtatCarte.enAttente => (
          tr('En attente'),
          const Color(0xFFFBBF24),
          const Color(0xFFF59E0B).withValues(alpha: 0.15),
        ),
      EtatCarte.verrouillee => (
          tr('Non payée'),
          const Color(0xFF94A3B8),
          Colors.white.withValues(alpha: 0.08),
        ),
    };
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
    this.etat = EtatCarte.validee,
  });
  final Member membre;
  final bool verso;
  final VoidCallback? onTap;

  /// Ouvre Mon profil, pour compléter le groupe sanguin
  /// depuis le verso quand il n'est pas renseigné,
  /// maquette du 8 déc. 2026. Null : la pastille
  /// Non renseigné ne s'affiche pas comme cliquable.
  final VoidCallback? onOuvrirProfil;

  /// État de la carte, pour la pastille de cotisation du
  /// recto : validée montre Cotisation à jour, en attente
  /// et verrouillée montrent leur état. Défaut validée,
  /// pour les usages sans état connu.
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
                          ),
                        )
                      : _RectoCarte(
                          membre: widget.membre,
                          etat: widget.etat,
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
  const _RectoCarte({required this.membre, required this.etat});
  final Member membre;
  final EtatCarte etat;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        // Lot 7, diagnostic 10 déc. 2026 : plancher 0,64 au
        // lieu de 0,72. À 320 px, largeur 280 px, le contenu
        // mesurait environ 179 px pour 177 px de haut et
        // touchait le pied. À 0,64, il tient avec marge.
        final e = (largeur / 420).clamp(0.64, 1.0);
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
              colors: [Color(0xFF162136), PaletteNouvelle.bleuNuit],
            ),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.or.withValues(alpha: 0.45),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.35),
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
                        color: PaletteNouvelle.or.withValues(alpha: 0.07),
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
                        color: PaletteNouvelle.or.withValues(alpha: 0.12),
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
                                    color: PaletteNouvelle.or
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(8 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.or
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
                                    PaletteNouvelle.or,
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
                                      color: PaletteNouvelle.or,
                                      width: 1.5,
                                    ),
                                    boxShadow: [
                                      BoxShadow(
                                        color: PaletteNouvelle.or
                                            .withValues(alpha: 0.20),
                                        blurRadius: 10,
                                      ),
                                    ],
                                    gradient: photo == null
                                        ? RadialGradient(
                                            center: const Alignment(0, -0.3),
                                            colors: [
                                              PaletteNouvelle.or
                                                  .withValues(alpha: 0.24),
                                              PaletteNouvelle.or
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
                                              color: PaletteNouvelle.or,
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
                                        libelle: '1. ${tr('N° membre')}',
                                        valeur: _valeurOuPoints(m.matricule),
                                        echelle: e,
                                        couleurValeur: PaletteNouvelle.or,
                                        tailleValeur: 15,
                                        poidsValeur: FontWeight.w800,
                                      ),
                                      SizedBox(height: 5 * e),
                                      _ChampIso(
                                        libelle: '2. ${tr('Nom complet')}',
                                        valeur: _valeurOuPoints(m.name),
                                        echelle: e,
                                        tailleValeur: 16,
                                        poidsValeur: FontWeight.w800,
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
                                      padding: EdgeInsets.all(4 * e),
                                      decoration: BoxDecoration(
                                        color: Colors.white,
                                        borderRadius:
                                            BorderRadius.circular(10 * e),
                                      ),
                                      child: adresse.isEmpty
                                          ? const Center(child: Text('...'))
                                          : QrImageView(
                                              data: adresse,
                                              size: 52 * e,
                                              semanticsLabel: adresse,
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
  const _VersoCarte({required this.membre, this.onOuvrirProfil});
  final Member membre;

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
        // Lot 7, diagnostic 10 déc. 2026 : plancher 0,64 au
        // lieu de 0,72. À 320 px, largeur 280 px, le contenu
        // mesurait environ 179 px pour 177 px de haut et
        // touchait le pied. À 0,64, il tient avec marge.
        final e = (largeur / 420).clamp(0.64, 1.0);
        final m = membre;
        return Container(
          key: const ValueKey('versoCarte'),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [Color(0xFF162136), PaletteNouvelle.bleuNuit],
            ),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.or.withValues(alpha: 0.45),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.35),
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
                        color: PaletteNouvelle.or.withValues(alpha: 0.07),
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
                        color: PaletteNouvelle.or.withValues(alpha: 0.12),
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
                                    color: PaletteNouvelle.or
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(7 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.or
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
                                    color: PaletteNouvelle.or
                                        .withValues(alpha: 0.15),
                                    borderRadius: BorderRadius.circular(20 * e),
                                    border: Border.all(
                                      color: PaletteNouvelle.or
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
                              childAspectRatio: 3.6,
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
                            Flexible(
                              child: FittedBox(
                                fit: BoxFit.scaleDown,
                                alignment: Alignment.centerLeft,
                                child: Text(
                                  _valeurOuPoints(m.matricule),
                                  maxLines: 1,
                                  // Police de l'ancienne carte :
                                  // police par défaut, or, gras 800.
                                  style: TextStyle(
                                    color: PaletteNouvelle.or,
                                    fontSize: 13 * e,
                                    fontWeight: FontWeight.w800,
                                  ),
                                ),
                              ),
                            ),
                            const Spacer(),
                            Flexible(
                              child: FittedBox(
                                fit: BoxFit.scaleDown,
                                alignment: Alignment.centerRight,
                                child: Text(
                                  tr('Touchez pour le recto ↺'),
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
          color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.06),
        ),
      ),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            decoration: BoxDecoration(
              color: PaletteNouvelle.or.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(donnees.icone, color: PaletteNouvelle.or, size: 18),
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
            PaletteNouvelle.or,
            Color(0xFFDDB34E),
            Color(0xFFC5962E),
          ],
        ),
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.or.withValues(alpha: 0.52),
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
                Icon(icone, color: PaletteNouvelle.bleuNuit, size: 18),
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
                      color: PaletteNouvelle.bleuNuit,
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

class PageCarteNouvelle extends StatefulWidget {
  const PageCarteNouvelle({
    super.key,
    this.service,
    this.onCreerCarte,
    this.onVoirPaiements,
    this.onOuvrirProfil,
  });
  final ServiceProfil? service;

  /// Paiement Wave de 1 000 FCFA, branché à la bascule T11,
  /// par la feuille de paiement.
  final VoidCallback? onCreerCarte;

  /// Mes paiements, depuis le bloc contextuel en attente.
  final VoidCallback? onVoirPaiements;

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

  Widget _boutonPrincipal(EtatCarte etat, Member m) {
    return switch (etat) {
      EtatCarte.verrouillee => _service.carteEnAttente
          ? Text(
              tr('Création en attente'),
              textAlign: TextAlign.center,
              style: TextStyle(
                color: CouleursTheme.doux(context),
                fontSize: 13,
                fontWeight: FontWeight.w600,
              ),
            )
          : _BoutonOr(
              label: tr('Créer ma carte • 1 000 FCFA'),
              icone: Icons.credit_card,
              onPressed: widget.onCreerCarte,
            ),
      EtatCarte.enAttente => OutlinedButton(
          onPressed: null,
          child: Text(tr('Création en attente')),
        ),
      EtatCarte.validee => _BoutonOr(
          label: tr('Partager mon identifiant membre'),
          icone: Icons.share,
          onPressed: () => _partagerIdentifiant(m.matricule),
        ),
    };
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
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(
          20, 20, 20, 24 + MediaQuery.paddingOf(context).bottom),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                tr('Ma carte'),
                style: TextStyle(
                  color: CouleursTheme.encre(context),
                  fontSize: 24,
                  fontWeight: FontWeight.w800,
                ),
              ),
              PastilleEtatCarte(etat: etat),
            ],
          ),
          const SizedBox(height: 14),
          ControleSegmenteEtat(etat: etat),
          const SizedBox(height: 20),
          CartePremium(
            membre: m,
            verso: _verso,
            onTap: _basculerVerso,
            onOuvrirProfil: widget.onOuvrirProfil,
            etat: etat,
          ),
          const SizedBox(height: 10),
          Text(
            _verso
                ? tr('Touchez la carte pour voir le recto')
                : tr('Touchez la carte pour voir le verso'),
            textAlign: TextAlign.center,
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
          ),
          const SizedBox(height: 16),
          BlocContexteCarte(
            etat: etat,
            verso: _verso,
            onSecondaire: switch (etat) {
              EtatCarte.verrouillee => _basculerVerso,
              EtatCarte.enAttente => widget.onVoirPaiements,
              EtatCarte.validee => null,
            },
          ),
          const SizedBox(height: 16),
          _boutonPrincipal(etat, m),
          const SizedBox(height: 12),
          Text(
            tr('Visuel seul, la carte ne se modifie pas ici. Pour changer vos informations, ouvrez Mon profil depuis l’en-tête.'),
            textAlign: TextAlign.center,
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
          ),
        ],
      ),
    );
  }
}
