// Nouvelle page Ma carte, tranche T8, 26 nov. 2026, visuel
// refait 6 déc. 2026 d'après la maquette officielle validée
// par Axel : carte blanche horizontale, ratio 1,586, bleu
// nuit et or, monogramme CP, carré des initiales, champs
// NOM, DATE DE NAISSANCE, FONCTION, STRUCTURE, bandeau
// MATRICULE, verso avec le QR de vérification, Contact et
// Groupe sanguin, retournement au toucher, au clic et au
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
import 'modeles_profil.dart';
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
String _valeurOuPoints(String valeur) =>
    valeur.trim().isEmpty ? '...' : valeur;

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
        description: tr('Activation unique à 1 000 FCFA • Badge numérique & QR'),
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
        color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.08),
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
            style: const TextStyle(
              color: PaletteNouvelle.bleuNuit,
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
        color: Colors.white,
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
                    color: i == index ? Colors.white : Colors.grey,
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
class _PeintreMotifCarte extends CustomPainter {
  const _PeintreMotifCarte();

  @override
  void paint(Canvas canvas, Size size) {
    final traitOr = Paint()
      ..color = PaletteNouvelle.or.withValues(alpha: 0.05)
      ..strokeWidth = 0.7;
    final traitNuit = Paint()
      ..color = PaletteNouvelle.bleuNuit.withValues(alpha: 0.04)
      ..strokeWidth = 0.7;
    const pas = 26.0;
    for (var x = -size.height; x < size.width + size.height; x += pas) {
      canvas.drawLine(
          Offset(x, 0), Offset(x + size.height, size.height), traitOr);
      canvas.drawLine(
          Offset(x + size.height, 0), Offset(x, size.height), traitNuit);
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

/// Une ligne de champ de la carte : libellé à gauche,
/// valeur à droite, valeur entière, jamais tronquée, le
/// texte se réduit au besoin au lieu d'être coupé.
/// Plus Jakarta Sans partout, libellés or #B47B17 en 700,
/// valeurs bleu nuit en 800. Le libellé du matricule est
/// gris #64748B.
class _ChampCarte extends StatelessWidget {
  const _ChampCarte({
    required this.libelle,
    required this.valeur,
    required this.echelle,
    this.couleurLibelle = const Color(0xFFB47B17),
  });
  final String libelle;
  final String valeur;
  final double echelle;
  final Color couleurLibelle;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        SizedBox(
          width: 150 * echelle,
          child: Text(
            libelle,
            maxLines: 1,
            style: TextStyle(
              fontFamily: 'Plus Jakarta Sans',
              color: couleurLibelle,
              fontSize: 13.5 * echelle,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        SizedBox(width: 6 * echelle),
        Expanded(
          child: FittedBox(
            fit: BoxFit.scaleDown,
            alignment: Alignment.centerLeft,
            child: Text(
              valeur,
              maxLines: 1,
              style: TextStyle(
                fontFamily: 'Plus Jakarta Sans',
                color: PaletteNouvelle.bleuNuit,
                fontSize: 18 * echelle,
                fontWeight: FontWeight.w800,
                height: 1.35,
              ),
            ),
          ),
        ),
      ],
    );
  }
}

/// Champ de carte en colonne, libellé au-dessus de la
/// valeur, pour deux champs côte à côte sur le recto,
/// Naissance et Fonction, maquette du 8 déc. 2026.
/// Même style que [_ChampCarte], libellé or et valeur
/// bleu nuit, la valeur se réduit pour ne pas déborder.
class _ChampCarteColonne extends StatelessWidget {
  const _ChampCarteColonne({
    required this.libelle,
    required this.valeur,
    required this.echelle,
  });
  final String libelle;
  final String valeur;
  final double echelle;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          libelle,
          maxLines: 1,
          style: TextStyle(
            fontFamily: 'Plus Jakarta Sans',
            color: const Color(0xFFB47B17),
            fontSize: 13.5 * echelle,
            fontWeight: FontWeight.w700,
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
              fontFamily: 'Plus Jakarta Sans',
              color: PaletteNouvelle.bleuNuit,
              fontSize: 18 * echelle,
              fontWeight: FontWeight.w800,
              height: 1.35,
            ),
          ),
        ),
      ],
    );
  }
}

/// Pastille Groupe sanguin non renseigné, verso de la
/// carte, maquette du 8 déc. 2026 : libellé or comme un
/// champ, puis une pastille ambre cliquable, Non renseigné
/// avec un crayon, qui ouvre Mon profil pour compléter.
/// Le toucher de la pastille ne retourne pas la carte,
/// le détecteur interne gagne le geste.
class _PastilleGroupeSanguin extends StatelessWidget {
  const _PastilleGroupeSanguin({
    required this.onTap,
    required this.echelle,
  });
  final VoidCallback onTap;
  final double echelle;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        SizedBox(
          width: 150 * echelle,
          child: Text(
            'GROUPE SANGUIN',
            maxLines: 1,
            style: TextStyle(
              fontFamily: 'Plus Jakarta Sans',
              color: const Color(0xFFB47B17),
              fontSize: 13.5 * echelle,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        SizedBox(width: 6 * echelle),
        GestureDetector(
          onTap: onTap,
          child: Container(
            padding: EdgeInsets.symmetric(
              horizontal: 8 * echelle,
              vertical: 3 * echelle,
            ),
            decoration: BoxDecoration(
              color: PaletteNouvelle.or.withValues(alpha: 0.16),
              borderRadius: BorderRadius.circular(8 * echelle),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  tr('Non renseigné'),
                  style: TextStyle(
                    fontFamily: 'Plus Jakarta Sans',
                    color: PaletteNouvelle.orFonce,
                    fontSize: 13.5 * echelle,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                SizedBox(width: 4 * echelle),
                Icon(
                  Icons.edit,
                  size: 13 * echelle,
                  color: PaletteNouvelle.orFonce,
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

/// Carte officielle de membre, d'après la maquette
/// validée par Axel : fond blanc, bleu nuit et or, ratio
/// 1,586, recto et verso, retournement au toucher, au
/// clic et au clavier, une seule face à la fois. Visuel
/// seul, le toucher est géré par la page, jamais une
/// modification.
class CartePremium extends StatefulWidget {
  const CartePremium({
    super.key,
    required this.membre,
    this.verso = false,
    this.onTap,
    this.onOuvrirProfil,
  });
  final Member membre;
  final bool verso;
  final VoidCallback? onTap;

  /// Ouvre Mon profil, pour compléter le groupe sanguin
  /// depuis le verso quand il n'est pas renseigné,
  /// maquette du 8 déc. 2026. Null : la pastille
  /// Non renseigné ne s'affiche pas comme cliquable.
  final VoidCallback? onOuvrirProfil;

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
                      : _RectoCarte(membre: widget.membre),
                );
              },
            ),
          ),
        ),
      ),
    );
  }
}

/// Recto : monogramme CP, nom de la structure, titre
/// centré, carré des initiales et champs à droite, puis
/// le bandeau MATRICULE en bas. Tailles de la maquette,
/// adaptées à la largeur réelle par l'échelle.
class _RectoCarte extends StatelessWidget {
  const _RectoCarte({required this.membre});
  final Member membre;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        final e = (largeur / 420).clamp(0.72, 1.0);
        final m = membre;
        final initiales = initialesDe(m.name);
        return Container(
          key: const ValueKey('rectoCarte'),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.or.withValues(alpha: 0.55),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.18),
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
                Positioned.fill(
                  child: Column(
                    children: [
                      Padding(
                        padding: EdgeInsets.fromLTRB(14 * e, 12 * e, 14 * e, 0),
                        child: Column(
                          children: [
                            Row(
                              children: [
                                Container(
                                  width: 34 * e,
                                  height: 34 * e,
                                  decoration: const BoxDecoration(
                                    color: PaletteNouvelle.bleuNuit,
                                    shape: BoxShape.circle,
                                  ),
                                  child: Center(
                                    child: Text(
                                      'CP',
                                      style: TextStyle(
                                        fontFamily: 'Plus Jakarta Sans',
                                        color: PaletteNouvelle.or,
                                        fontSize: 13 * e,
                                        fontWeight: FontWeight.w800,
                                        letterSpacing: 0.5,
                                      ),
                                    ),
                                  ),
                                ),
                                SizedBox(width: 10 * e),
                                Expanded(
                                  child: FittedBox(
                                    fit: BoxFit.scaleDown,
                                    alignment: Alignment.centerLeft,
                                    child: RichText(
                                      maxLines: 1,
                                      text: TextSpan(
                                        style: TextStyle(
                                          fontFamily: 'Plus Jakarta Sans',
                                          color: PaletteNouvelle.bleuNuit,
                                          fontSize: 15 * e,
                                          fontWeight: FontWeight.w800,
                                          letterSpacing: 1.0,
                                        ),
                                        children: const [
                                          TextSpan(text: 'CONNEXION '),
                                          TextSpan(
                                            text: 'PROPHÉTIQUE',
                                            style: TextStyle(
                                              color: Color(0xFFB47B17),
                                            ),
                                          ),
                                        ],
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            SizedBox(height: 6 * e),
                            Text(
                              'CARTE OFFICIELLE DE MEMBRE',
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: PaletteNouvelle.or,
                                fontSize: 11.5 * e,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 2.4,
                              ),
                            ),
                            SizedBox(height: 8 * e),
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                // Photo du membre quand elle existe,
                                // même cadre avec bordure or que le
                                // carré des initiales, sinon le carré.
                                // Même fournisseur que l'en-tête.
                                if (memberPhotoProvider(m) != null)
                                  Container(
                                    width: 56 * e,
                                    height: 56 * e,
                                    decoration: BoxDecoration(
                                      border: Border.all(
                                        color: PaletteNouvelle.or,
                                        width: 1.5,
                                      ),
                                      image: DecorationImage(
                                        image: memberPhotoProvider(m)!,
                                        fit: BoxFit.cover,
                                      ),
                                    ),
                                  )
                                else
                                  Container(
                                    width: 56 * e,
                                    height: 56 * e,
                                    decoration: BoxDecoration(
                                      color: PaletteNouvelle.bleuNuit,
                                      border: Border.all(
                                        color: PaletteNouvelle.or,
                                        width: 1.5,
                                      ),
                                    ),
                                    child: Center(
                                      child: Text(
                                        initiales.isEmpty ? '...' : initiales,
                                        style: TextStyle(
                                          fontFamily: 'Plus Jakarta Sans',
                                          color: PaletteNouvelle.or,
                                          fontSize: 17 * e,
                                          fontWeight: FontWeight.w800,
                                        ),
                                      ),
                                    ),
                                  ),
                                SizedBox(width: 12 * e),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      _ChampCarte(
                                        libelle: 'NOM & PRÉNOMS',
                                        valeur: _valeurOuPoints(m.name),
                                        echelle: e,
                                      ),
                                      SizedBox(height: 7 * e),
                                      Row(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Expanded(
                                            child: _ChampCarteColonne(
                                              libelle: 'NAISSANCE',
                                              valeur:
                                                  m.dateNaissance == null
                                                      ? '...'
                                                      : afficherDate(
                                                          m.dateNaissance!),
                                              echelle: e,
                                            ),
                                          ),
                                          SizedBox(width: 12 * e),
                                          Expanded(
                                            child: _ChampCarteColonne(
                                              libelle: 'FONCTION',
                                              valeur: fonctionCarte(m),
                                              echelle: e,
                                            ),
                                          ),
                                        ],
                                      ),
                                      SizedBox(height: 7 * e),
                                      _ChampCarte(
                                        libelle: 'STRUCTURE',
                                        valeur: _valeurOuPoints(m.etab),
                                        echelle: e,
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            SizedBox(height: 10 * e),
                          ],
                        ),
                      ),
                      const Spacer(),
                      Container(
                        width: double.infinity,
                        padding: EdgeInsets.symmetric(
                          horizontal: 14 * e,
                          vertical: 8 * e,
                        ),
                        decoration: BoxDecoration(
                          color:
                              PaletteNouvelle.or.withValues(alpha: 0.08),
                          border: Border(
                            top: BorderSide(
                              color: PaletteNouvelle.or
                                  .withValues(alpha: 0.35),
                            ),
                          ),
                        ),
                        child: Row(
                          children: [
                            Text(
                              'MATRICULE',
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFF64748B),
                                fontSize: 11.5 * e,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 2.0,
                              ),
                            ),
                            const Spacer(),
                            Flexible(
                              child: FittedBox(
                                fit: BoxFit.scaleDown,
                                alignment: Alignment.centerRight,
                                child: Text(
                                  _valeurOuPoints(m.matricule),
                                  maxLines: 1,
                                  // Police de l'ancienne carte, modèle
                                  // web du 27 oct. 2026 : police par
                                  // défaut, or, 22, gras 800.
                                  style: TextStyle(
                                    color: PaletteNouvelle.or,
                                    fontSize: 22 * e,
                                    fontWeight: FontWeight.w800,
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

/// Verso, maquette officielle : titre Vérification, QR de
/// vérification à gauche, panneau Matricule, Nom, Contact
/// et Groupe sanguin à droite, note de vérification, puis
/// bandeau MEMBRE DEPUIS avec l'année d'adhésion. Le groupe
/// sanguin vient du membre, servi par GET /moi, il s'affiche
/// en points quand il n'est pas renseigné.
class _VersoCarte extends StatelessWidget {
  const _VersoCarte({required this.membre, this.onOuvrirProfil});
  final Member membre;

  /// Ouvre Mon profil, pour compléter le groupe sanguin
  /// depuis la pastille Non renseigné, maquette du
  /// 8 déc. 2026. Null : la pastille n'est pas cliquable.
  final VoidCallback? onOuvrirProfil;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        final e = (largeur / 420).clamp(0.72, 1.0);
        final m = membre;
        final adresse = m.matricule.trim().isEmpty
            ? ''
            : adresseVerificationCarte(m.matricule);
        return Container(
          key: const ValueKey('versoCarte'),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: PaletteNouvelle.or.withValues(alpha: 0.55),
            ),
            boxShadow: [
              BoxShadow(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.18),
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
                Positioned.fill(
                  child: Column(
                    children: [
                      Padding(
                        padding:
                            EdgeInsets.fromLTRB(14 * e, 12 * e, 14 * e, 0),
                        child: Column(
                          children: [
                            Text(
                              'Vérification',
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: PaletteNouvelle.bleuNuit,
                                fontSize: 15 * e,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 1.0,
                              ),
                            ),
                            SizedBox(height: 8 * e),
                            Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                Container(
                                  padding: EdgeInsets.all(4 * e),
                                  decoration: BoxDecoration(
                                    color: Colors.white,
                                    border: Border.all(
                                      color: PaletteNouvelle.or
                                          .withValues(alpha: 0.55),
                                    ),
                                  ),
                                  child: adresse.isEmpty
                                      ? SizedBox(
                                          width: 72 * e,
                                          height: 72 * e,
                                          child: const Center(
                                            child: Text('...'),
                                          ),
                                        )
                                      : QrImageView(
                                          data: adresse,
                                          size: 72 * e,
                                          semanticsLabel: adresse,
                                        ),
                                ),
                                SizedBox(width: 14 * e),
                                Expanded(
                                  child: Column(
                                    mainAxisAlignment:
                                        MainAxisAlignment.center,
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      _ChampCarte(
                                        libelle: 'MATRICULE',
                                        valeur:
                                            _valeurOuPoints(m.matricule),
                                        echelle: e,
                                        couleurLibelle:
                                            const Color(0xFF64748B),
                                      ),
                                      SizedBox(height: 7 * e),
                                      _ChampCarte(
                                        libelle: 'NOM',
                                        valeur: _valeurOuPoints(m.name),
                                        echelle: e,
                                      ),
                                      SizedBox(height: 7 * e),
                                      _ChampCarte(
                                        libelle: 'CONTACT',
                                        valeur:
                                            _valeurOuPoints(m.telephone),
                                        echelle: e,
                                      ),
                                      SizedBox(height: 7 * e),
                                      if (m.groupeSanguin.isEmpty &&
                                          onOuvrirProfil != null)
                                        _PastilleGroupeSanguin(
                                          onTap: onOuvrirProfil!,
                                          echelle: e,
                                        )
                                      else
                                        _ChampCarte(
                                          libelle: 'GROUPE SANGUIN',
                                          valeur: m.groupeSanguin.isEmpty
                                              ? '...'
                                              : m.groupeSanguin,
                                          echelle: e,
                                        ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            SizedBox(height: 6 * e),
                            Text(
                              'Scannez le code pour vérifier la carte.',
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: Colors.grey,
                                fontSize: 11 * e,
                              ),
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
                          vertical: 8 * e,
                        ),
                        decoration: BoxDecoration(
                          color:
                              PaletteNouvelle.or.withValues(alpha: 0.08),
                          border: Border(
                            top: BorderSide(
                              color: PaletteNouvelle.or
                                  .withValues(alpha: 0.35),
                            ),
                          ),
                        ),
                        child: Row(
                          children: [
                            Text(
                              'MEMBRE DEPUIS',
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: const Color(0xFFB47B17),
                                fontSize: 11.5 * e,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 2.0,
                              ),
                            ),
                            const Spacer(),
                            Text(
                              '${m.anneeAffichee}',
                              style: TextStyle(
                                fontFamily: 'Plus Jakarta Sans',
                                color: PaletteNouvelle.bleuNuit,
                                fontSize: 14.5 * e,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 1.0,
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
        color: Colors.white,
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
            child: Icon(donnees.icone,
                color: PaletteNouvelle.or, size: 18),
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
                  style: const TextStyle(
                    color: PaletteNouvelle.bleuNuit,
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  donnees.description,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    color: Colors.grey,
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
                backgroundColor: PaletteNouvelle.papier,
                padding:
                    const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                ),
              ),
              child: Text(
                donnees.secondaire!,
                style: const TextStyle(
                  color: PaletteNouvelle.bleuNuit,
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
            padding:
                const EdgeInsets.symmetric(vertical: 16, horizontal: 20),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(icone, color: PaletteNouvelle.bleuNuit, size: 18),
                const SizedBox(width: 8),
                Text(
                  label,
                  style: const TextStyle(
                    color: PaletteNouvelle.bleuNuit,
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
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
          ? OutlinedButton(
              onPressed: null,
              child: Text(tr('Création en attente')),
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
      return Center(
          child: Text(tr('Connectez-vous pour voir votre carte.')));
    }
    final etat = _service.etatCarte;
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(20, 20, 20, 24 + MediaQuery.paddingOf(context).bottom),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(tr('Ma carte'),
                style: TextStyle(
                  color: PaletteNouvelle.bleuNuit,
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
          ),
          const SizedBox(height: 10),
          Text(
            _verso
                ? tr('Touchez la carte pour voir le recto')
                : tr('Touchez la carte pour voir le verso'),
            textAlign: TextAlign.center,
            style: const TextStyle(color: Colors.grey, fontSize: 12),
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
          Text(tr('Visuel seul, la carte ne se modifie pas ici. Pour changer vos informations, ouvrez Mon profil depuis l’en-tête.'),
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.grey, fontSize: 12),
          ),
        ],
      ),
    );
  }
}
