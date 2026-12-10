// Carte de membre d'exemple sur la page d'accueil du site,
// 9 déc. 2026, décision d'Axel : la carte montrée reprend
// l'ancienne carte en ligne, bleu nuit et or, avec des données
// d'exemple neutres, aucun nom réel, aucun matricule réel.
// Pastille « Exemple » visible, pour que personne ne la
// prenne pour la carte d'un membre réel. Nouveau widget,
// la carte actuelle de page_carte.dart est blanche, l'ancienne
// est bleu nuit : pas de réutilisation de CartePremium.
// Échelle comme _RectoCarte, ratio 1,586.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../i18n.dart';
import 'page_carte.dart' show adresseVerificationCarte;
import 'palette.dart';

/// Matricule d'exemple, neutre, jamais un matricule réel.
const _matriculeExemple = 'CP-2026-000';

/// Rouge du logo de l'ancienne carte, barre, X et flamme.
const _rougeLogo = Color(0xFFE53935);

/// Carte d'exemple bleu nuit, ancienne carte en ligne.
class CarteMembreExemple extends StatelessWidget {
  const CarteMembreExemple({super.key});

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            contraintes.maxWidth.isFinite ? contraintes.maxWidth : 380;
        final e = (largeur / 420).clamp(0.72, 1.0);
        return AspectRatio(
          aspectRatio: 1.586,
          child: Container(
            key: const ValueKey('carteMembreExemple'),
            decoration: BoxDecoration(
              color: PaletteNouvelle.bleuNuit,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: PaletteNouvelle.or, width: 1),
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
                  // Cercles décoratifs à droite, comme
                  // l'ancienne carte, discrets sur bleu nuit.
                  Positioned(
                    right: -70 * e,
                    top: -60 * e,
                    child: Container(
                      width: 180 * e,
                      height: 180 * e,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: Colors.white.withValues(alpha: 0.04),
                      ),
                    ),
                  ),
                  Positioned(
                    right: -30 * e,
                    bottom: -90 * e,
                    child: Container(
                      width: 170 * e,
                      height: 170 * e,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color:
                            PaletteNouvelle.or.withValues(alpha: 0.07),
                      ),
                    ),
                  ),
                  Positioned.fill(
                    child: Padding(
                      padding:
                          EdgeInsets.fromLTRB(14 * e, 10 * e, 14 * e, 10 * e),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              _LogoConnexion(echelle: e),
                              const Spacer(),
                              _PastilleExemple(echelle: e),
                            ],
                          ),
                          SizedBox(height: 8 * e),
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.center,
                            children: [
                              // Carré neutre, pas de photo réelle.
                              Container(
                                width: 52 * e,
                                height: 52 * e,
                                decoration: BoxDecoration(
                                  color: Colors.white.withValues(alpha: 0.08),
                                  border: Border.all(
                                    color: PaletteNouvelle.or,
                                    width: 1.5,
                                  ),
                                ),
                                child: Icon(
                                  LucideIcons.user,
                                  color: PaletteNouvelle.or,
                                  size: 26 * e,
                                ),
                              ),
                              SizedBox(width: 12 * e),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment:
                                      CrossAxisAlignment.start,
                                  children: [
                                    _ChampExemple(
                                      libelle: tr('MEMBRE NUMÉRO'),
                                      valeur: _matriculeExemple,
                                      echelle: e,
                                      valeurOr: true,
                                    ),
                                    SizedBox(height: 5 * e),
                                    Row(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Expanded(
                                          child: _ChampExemple(
                                            libelle: tr('NOM COMPLET'),
                                            valeur: tr('Prénom Nom'),
                                            echelle: e,
                                          ),
                                        ),
                                        SizedBox(width: 12 * e),
                                        Expanded(
                                          child: _ChampExemple(
                                            libelle: tr('FONCTION'),
                                            valeur: tr('Membre'),
                                            echelle: e,
                                          ),
                                        ),
                                      ],
                                    ),
                                    SizedBox(height: 5 * e),
                                    _ChampExemple(
                                      libelle: tr('ÉTABLISSEMENT'),
                                      valeur:
                                          tr("Nom de l'établissement"),
                                      echelle: e,
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const Spacer(),
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.end,
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment:
                                      CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Expanded(
                                          child: _ChampExemple(
                                            libelle: tr('VALIDE JUSQU\'AU'),
                                            valeur: '10/2027',
                                            echelle: e,
                                          ),
                                        ),
                                        SizedBox(width: 12 * e),
                                        Expanded(
                                          child: _ChampExemple(
                                            libelle: tr('DURÉE'),
                                            valeur: tr('1 an'),
                                            echelle: e,
                                          ),
                                        ),
                                      ],
                                    ),
                                    SizedBox(height: 5 * e),
                                    Container(
                                      padding: EdgeInsets.symmetric(
                                        horizontal: 8 * e,
                                        vertical: 3 * e,
                                      ),
                                      decoration: BoxDecoration(
                                        border: Border.all(
                                          color: const Color(0xFF4ADE80),
                                        ),
                                        borderRadius:
                                            BorderRadius.circular(20),
                                      ),
                                      child: Text(
                                        tr('Cotisation à jour'),
                                        style: TextStyle(
                                          fontFamily: 'Plus Jakarta Sans',
                                          color: const Color(0xFF4ADE80),
                                          fontSize: 10 * e,
                                          fontWeight: FontWeight.w700,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              SizedBox(width: 12 * e),
                              Container(
                                padding: EdgeInsets.all(4 * e),
                                color: Colors.white,
                                child: QrImageView(
                                  data: adresseVerificationCarte(
                                      _matriculeExemple),
                                  size: 56 * e,
                                  semanticsLabel:
                                      adresseVerificationCarte(
                                          _matriculeExemple),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

/// Logo « Connexion Prophétique » dessiné en code : aucun
/// asset blanc sur bleu nuit n'existe, le logo de l'en-tête
/// est bleu et rouge sur fond blanc.
class _LogoConnexion extends StatelessWidget {
  const _LogoConnexion({required this.echelle});
  final double echelle;

  @override
  Widget build(BuildContext context) {
    final e = echelle;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(
          'C',
          style: TextStyle(
            fontFamily: 'Plus Jakarta Sans',
            color: Colors.white,
            fontSize: 24 * e,
            fontWeight: FontWeight.w800,
          ),
        ),
        SizedBox(width: 6 * e),
        Container(width: 2.5 * e, height: 26 * e, color: _rougeLogo),
        SizedBox(width: 8 * e),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            RichText(
              text: TextSpan(
                style: TextStyle(
                  fontFamily: 'Plus Jakarta Sans',
                  color: Colors.white,
                  fontSize: 13 * e,
                  fontWeight: FontWeight.w700,
                ),
                children: const [
                  TextSpan(text: 'Conne'),
                  TextSpan(text: 'x', style: TextStyle(color: _rougeLogo)),
                  TextSpan(text: 'ion'),
                ],
              ),
            ),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Prophétique',
                  style: TextStyle(
                    fontFamily: 'Plus Jakarta Sans',
                    color: Colors.white,
                    fontSize: 13 * e,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                SizedBox(width: 3 * e),
                Icon(LucideIcons.flame, color: _rougeLogo, size: 12 * e),
              ],
            ),
          ],
        ),
      ],
    );
  }
}

/// Pastille « Exemple », pour que personne ne prenne la
/// carte pour celle d'un membre réel.
class _PastilleExemple extends StatelessWidget {
  const _PastilleExemple({required this.echelle});
  final double echelle;

  @override
  Widget build(BuildContext context) {
    final e = echelle;
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 8 * e, vertical: 3 * e),
      decoration: BoxDecoration(
        border: Border.all(color: PaletteNouvelle.or),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        tr('Exemple'),
        style: TextStyle(
          fontFamily: 'Plus Jakarta Sans',
          color: PaletteNouvelle.or,
          fontSize: 10 * e,
          fontWeight: FontWeight.w800,
          letterSpacing: 1,
        ),
      ),
    );
  }
}

/// Champ de la carte d'exemple : libellé or, valeur blanche,
/// sauf le matricule, or, grand et gras, comme l'ancienne
/// carte et comme la police du matricule décidée le 9 déc. 2026.
class _ChampExemple extends StatelessWidget {
  const _ChampExemple({
    required this.libelle,
    required this.valeur,
    required this.echelle,
    this.valeurOr = false,
  });
  final String libelle;
  final String valeur;
  final double echelle;
  final bool valeurOr;

  @override
  Widget build(BuildContext context) {
    final e = echelle;
    final valeurWidget = Text(
      valeur,
      maxLines: 1,
      overflow: TextOverflow.ellipsis,
      style: TextStyle(
        // Police par défaut, comme le matricule de
        // l'ancienne carte, jamais Plus Jakarta Sans ici.
        color: valeurOr ? PaletteNouvelle.or : Colors.white,
        fontSize: valeurOr ? 18 * e : 12.5 * e,
        fontWeight: valeurOr ? FontWeight.w800 : FontWeight.w600,
      ),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          libelle,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: TextStyle(
            fontFamily: 'Plus Jakarta Sans',
            color: PaletteNouvelle.or,
            fontSize: 9 * e,
            fontWeight: FontWeight.w700,
            letterSpacing: 0.8,
          ),
        ),
        SizedBox(height: 2 * e),
        valeurOr
            ? FittedBox(
                fit: BoxFit.scaleDown,
                alignment: Alignment.centerLeft,
                child: valeurWidget,
              )
            : valeurWidget,
      ],
    );
  }
}

/// Bloc validité sous la carte d'exemple, texte générique
/// repris de l'ancienne carte, avec des dates d'exemple.
class BlocValiditeCarteExemple extends StatelessWidget {
  const BlocValiditeCarteExemple({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      key: const ValueKey('blocValiditeCarteExemple'),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(
            LucideIcons.calendarDays,
            color: CouleursTheme.orTexte(context),
            size: 20,
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        tr('Validité de la carte'),
                        style: TextStyle(
                          color: CouleursTheme.encre(context),
                          fontSize: 14,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        border: Border.all(color: PaletteNouvelle.or),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        tr('1 an'),
                        style: TextStyle(
                          fontFamily: 'Plus Jakarta Sans',
                          color: CouleursTheme.orTexte(context),
                          fontSize: 11,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Votre carte de membre est valable 1 an (12 mois) : créée en 10/2026, elle est valide jusqu\'au 10/2027.'),
                  style: TextStyle(
                    color: CouleursTheme.doux(context),
                    fontSize: 13,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Il reste 12 mois de validité.'),
                  style: TextStyle(
                    color: CouleursTheme.doux(context),
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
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
