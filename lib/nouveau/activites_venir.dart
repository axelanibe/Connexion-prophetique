// Activités à venir, tranche T2, 26 nov. 2026.
// Camps et retraites en cours ou à venir, données serveur.
// Carte blanche, le compte à rebours « Prochaine activité
// dans » dans un encart crème, animé chaque seconde, sur
// la prochaine activité à commencer. Une activité en cours
// porte « En cours », sans date elle porte « À confirmer ».
// Le bouton S'inscrire reprend le toucher de la carte.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import 'page_accueil.dart' show ActiviteAVenir;
import 'palette.dart';
import '../i18n.dart';

/// Événements serveur (GET /evenements) vers les activités de
/// l'accueil, T11 : camps et retraites seulement, triés par date,
/// terminés écartés par la page. L'image vient de image_id.
/// Sans date, l'activité porte « À confirmer », sauf repli
/// dates_texte, motif strict « JJ au JJ Mois AAAA ».
String lieuPropre(String lieu, String pays) {
  String normaliser(String texte) {
    const avec = 'àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ';
    const sans = 'aaaeeeeiioouuucAAAEEEEIIOOUUUC';
    var sortie = texte.toLowerCase();
    for (var i = 0; i < avec.length; i++) {
      sortie = sortie.replaceAll(avec[i], sans[i]);
    }
    return sortie.replaceAll(RegExp(r'[^a-z0-9]+'), ' ').trim();
  }

  final vus = <String>{};
  final parties = <String>[];
  for (final partie in [...lieu.split(RegExp(r'[,;·|/]')), pays]) {
    final propre = partie.trim();
    final cle = normaliser(propre);
    if (propre.isEmpty || cle.isEmpty) continue;
    // Lieu triplé corrigé : doublon exact, accents,
    // casse, ponctuation et partie déjà contenue dans
    // une partie gardée sont écartés.
    if (!vus.add(cle)) continue;
    if (vus.any((v) => v != cle && v.contains(cle))) continue;
    parties.add(propre);
  }
  return parties.join(', ');
}

List<ActiviteAVenir> activitesDepuisEvenements(
    List<Map<String, dynamic>> lignes) {
  final activites = <ActiviteAVenir>[];
  for (final ligne in lignes) {
    final typeBrut = (ligne['type'] ?? '').toString().trim().toLowerCase();
    final type = typeBrut.contains('retraite')
        ? 'retraite'
        : typeBrut.contains('camp')
            ? 'camp'
            : typeBrut;
    if (type != 'camp' && type != 'retraite') continue;
    final titre = (ligne['nom'] ?? '').toString();
    if (titre.isEmpty) continue;
    final debutRaw = (ligne['date_debut'] ?? '').toString();
    final finRaw = (ligne['date_fin'] ?? '').toString();
    final imageId = (ligne['image_id'] ?? '').toString();
    final lieu = (ligne['lieu'] ?? '').toString();
    final pays = (ligne['pays'] ?? '').toString();
    final datesTexte = (ligne['dates_texte'] ?? '').toString();
    var dateDebut = debutRaw.isEmpty ? null : DateTime.tryParse(debutRaw);
    var dateFin = finRaw.isEmpty ? null : DateTime.tryParse(finRaw);
    if (dateDebut == null) {
      final plage = _plageDepuisTexte(datesTexte);
      if (plage != null) {
        dateDebut = plage.debut;
        dateFin = plage.fin;
      }
    }
    activites.add(ActiviteAVenir(
      titre: titre,
      evenementId: (ligne['id'] ?? '').toString(),
      type: type,
      description: (ligne['description'] ?? '').toString(),
      tarifFcfa: (ligne['tarif_fcfa'] as num?)?.toInt() ?? 0,
      inscrits: (ligne['inscrits'] as num?)?.toInt() ?? 0,
      nombrePlaces: (ligne['nombre_places'] as num?)?.toInt() ?? 0,
      dateDebut: dateDebut,
      dateFin: dateFin,
      lieu: lieuPropre(lieu, pays),
      imageUrl: imageId.isEmpty ? '' : '$kApiBaseUrl/fichiers/$imageId',
      estKairos: ligne['est_kairos'] == true,
      datesTexte: datesTexte,
      imageId: imageId,
    ));
  }
  activites.sort((a, b) {
    final da = a.dateDebut;
    final db = b.dateDebut;
    if (da == null && db == null) return a.titre.compareTo(b.titre);
    if (da == null) return 1;
    if (db == null) return -1;
    return da.compareTo(db);
  });
  return activites;
}

/// Repli dates_texte, motif strict seulement : « JJ au JJ
/// Mois AAAA », par exemple « 22 au 28 Août 2027 », mois
/// français avec ou sans accent. Tout autre texte donne
/// null, jamais d'approximation. Jours hors mois ou fin
/// avant début donnent null aussi. Les deux dates sont à
/// 00h00, ce sont celles de la structure elle-même.
({DateTime debut, DateTime fin})? _plageDepuisTexte(String texte) {
  final m = RegExp(
    r'^(\d{1,2}) au (\d{1,2}) (janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre) (\d{4})$',
    caseSensitive: false,
  ).firstMatch(texte.trim());
  if (m == null) return null;
  const mois = {
    'janvier': 1,
    'février': 2,
    'fevrier': 2,
    'mars': 3,
    'avril': 4,
    'mai': 5,
    'juin': 6,
    'juillet': 7,
    'août': 8,
    'aout': 8,
    'septembre': 9,
    'octobre': 10,
    'novembre': 11,
    'décembre': 12,
    'decembre': 12,
  };
  final numeroMois = mois[m.group(3)!.toLowerCase()]!;
  final jourDebut = int.parse(m.group(1)!);
  final jourFin = int.parse(m.group(2)!);
  final annee = int.parse(m.group(4)!);
  if (jourFin < jourDebut) return null;
  final debut = DateTime(annee, numeroMois, jourDebut);
  final fin = DateTime(annee, numeroMois, jourFin);
  if (debut.month != numeroMois || fin.month != numeroMois) return null;
  return (debut: debut, fin: fin);
}

class ActivitesAVenir extends StatelessWidget {
  const ActivitesAVenir({
    super.key,
    required this.activites,
    this.estAdmin = false,
    this.onModifierCamp,
  });
  final List<ActiviteAVenir> activites;

  /// Crayon de modification, administrateurs seulement.
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();
    ActiviteAVenir? prochaine;
    for (final a in activites) {
      final debut = a.dateDebut;
      if (debut == null || !debut.isAfter(now)) continue;
      if (prochaine == null || debut.isBefore(prochaine.dateDebut!)) {
        prochaine = a;
      }
    }
    return Column(
      children: [
        for (var i = 0; i < activites.length; i++) ...[
          if (i > 0) const SizedBox(height: 12),
          _CarteActivite(
            activite: activites[i],
            avecCompteARebours: identical(activites[i], prochaine),
            estAdmin: estAdmin,
            onModifierCamp: onModifierCamp,
          ),
        ],
      ],
    );
  }
}

/// Affiche d'une activité, en entier : l'image garde son
/// format, jamais rognée, fit contain. Le cadre garde le
/// format de l'affiche KAIROS 2027, 1122x1402, et prend
/// toute la largeur utile de la carte sur téléphone. Sur
/// grand écran, largeur bornée à 560 px et centrée, pour
/// éviter une affiche immense sur ordinateur.
/// Chargement : squelette avec le titre. Erreur ou absence
/// d'image : repli bleu nuit, blanc et or, avec le titre,
/// les dates et le lieu. Jamais de grande zone vide.
/// Affiche claire en clair, sombre en sombre, sans voile :
/// le fond du cadre suit le thème, blanc pur en clair,
/// bleu nuit en sombre, aucun filtre sur l'image.
class AfficheActivite extends StatefulWidget {
  const AfficheActivite({
    super.key,
    required this.imageUrl,
    this.rayon = 12,
    this.titre = '',
    this.dates = '',
    this.lieu = '',
    this.assetSecours = '',
  });
  final String imageUrl;

  /// Coins arrondis du cadre centré.
  final double rayon;

  /// Titre, dates et lieu, montrés pendant le chargement
  /// et dans le repli, pour ne jamais laisser un cadre vide.
  final String titre;
  final String dates;
  final String lieu;

  /// Affiche locale allégée, montrée pendant le chargement
  /// et après échec réseau. KAIROS seulement, image serveur
  /// identique vérifiée, jamais un cadre noir sur l'accueil.
  final String assetSecours;

  static const double _ratio = 1122 / 1402;

  @override
  State<AfficheActivite> createState() => _AfficheActiviteState();
}

class _AfficheActiviteState extends State<AfficheActivite> {
  int _tentative = 0;
  bool _reprisePlanifiee = false;
  Timer? _minuteurReprise;

  @override
  void didUpdateWidget(covariant AfficheActivite oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.imageUrl != widget.imageUrl) {
      _minuteurReprise?.cancel();
      _tentative = 0;
      _reprisePlanifiee = false;
    }
  }

  @override
  void dispose() {
    _minuteurReprise?.cancel();
    super.dispose();
  }

  String get _urlEffective {
    final url = widget.imageUrl;
    if (!url.contains('/fichiers/')) return url;
    final version = 4 + _tentative;
    final separateur = url.contains('?') ? '&' : '?';
    return '$url${separateur}affichage=$version';
  }

  void _planifierReprise(String url) {
    if (_tentative >= 2 || _reprisePlanifiee) return;
    _reprisePlanifiee = true;
    // Un premier échec réseau ne doit pas figer le repli.
    // Éviction du cache, puis une seule reprise versionnée.
    unawaited(NetworkImage(url).evict());
    _minuteurReprise = Timer(const Duration(milliseconds: 600), () {
      if (!mounted) return;
      setState(() {
        _tentative += 1;
        _reprisePlanifiee = false;
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeurDispo = contraintes.maxWidth.isFinite
            ? contraintes.maxWidth
            : MediaQuery.sizeOf(context).width;
        final largeur = largeurDispo > 560 ? 560.0 : largeurDispo;
        final hauteur = largeur / AfficheActivite._ratio;
        return Center(
          child: SizedBox(
            key: const ValueKey('afficheActiviteCadre'),
            width: largeur,
            height: hauteur,
            child: ClipRRect(
              borderRadius: BorderRadius.circular(widget.rayon),
              child: ColoredBox(
                color: CouleursTheme.estSombre(context)
                    ? PaletteNouvelle.bleuNuit
                    : PaletteNouvelle.papier,
                child: widget.imageUrl.isEmpty
                    ? _chargement(context)
                    : Image.network(
                        _urlEffective,
                        key:
                            ValueKey('afficheImage-$_urlEffective-$_tentative'),
                        width: largeur,
                        height: hauteur,
                        // Pas de cacheWidth ici. Le décodage
                        // redimensionné du PNG de 2,3 Mo peut
                        // donner une texture noire sur Safari
                        // téléphone. L'affiche locale allégée
                        // couvre le chargement et l'échec.
                        fit: BoxFit.contain,
                        filterQuality: FilterQuality.medium,
                        gaplessPlayback: true,
                        frameBuilder: (context, enfant, cadre, _) =>
                            cadre == null ? _chargement(context) : enfant,
                        errorBuilder: (_, __, ___) {
                          _planifierReprise(_urlEffective);
                          return _chargement(context);
                        },
                      ),
              ),
            ),
          ),
        );
      },
    );
  }

  /// Chargement ou échec, affiche locale si elle existe,
  /// sinon squelette du thème. Jamais de zone noire.
  Widget _chargement(BuildContext context) {
    if (widget.assetSecours.isNotEmpty) {
      return Image.asset(
        widget.assetSecours,
        key: const ValueKey('afficheActiviteSecoursLocal'),
        fit: BoxFit.contain,
        filterQuality: FilterQuality.medium,
        errorBuilder: (_, __, ___) => _repli(context),
      );
    }
    return widget.imageUrl.isEmpty || _tentative >= 2
        ? _repli(context)
        : _squelette(context);
  }

  /// Squelette de chargement, fond neutre du thème, titre,
  /// dates et lieu lisibles, repère or. Même cadre borné
  /// que l'affiche, aucun saut de hauteur à l'arrivée.
  Widget _squelette(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return DecoratedBox(
      key: const ValueKey('afficheActiviteChargement'),
      decoration: BoxDecoration(
        color: sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.grisBleu,
      ),
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: _contenuRepli(
          icone: LucideIcons.image,
          couleurIcone: CouleursTheme.orIcone(context),
          couleurTitre: CouleursTheme.encre(context),
          couleurDetail: CouleursTheme.encreSecondaire(context),
        ),
      ),
    );
  }

  /// Repli d'erreur ou d'absence, fond du thème, blanc pur
  /// en clair, bleu nuit en sombre, jamais noir plein cadre.
  Widget _repli(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return DecoratedBox(
      key: const ValueKey('afficheActiviteRepli'),
      decoration: BoxDecoration(
        color: sombre ? PaletteNouvelle.bleuNuit : PaletteNouvelle.papier,
      ),
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: _contenuRepli(
          icone: LucideIcons.tent,
          couleurIcone: CouleursTheme.orIcone(context),
          couleurTitre: CouleursTheme.encre(context),
          couleurDetail: CouleursTheme.encreSecondaire(context),
        ),
      ),
    );
  }

  Widget _contenuRepli({
    required IconData icone,
    required Color couleurIcone,
    required Color couleurTitre,
    required Color couleurDetail,
  }) {
    final detail =
        [widget.dates, widget.lieu].where((t) => t.isNotEmpty).join(' · ');
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Icon(icone, size: 36, color: couleurIcone),
        const SizedBox(height: 12),
        Container(
          width: 28,
          height: 3,
          decoration: BoxDecoration(
            color: PaletteNouvelle.or,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
        const SizedBox(height: 12),
        Text(
          widget.titre.isEmpty ? tr('Affiche à venir') : widget.titre,
          textAlign: TextAlign.center,
          maxLines: 3,
          overflow: TextOverflow.ellipsis,
          style: TextStyle(
            color: couleurTitre,
            fontSize: 20,
            fontWeight: FontWeight.w800,
          ),
        ),
        if (detail.isNotEmpty) ...[
          const SizedBox(height: 8),
          Text(
            detail,
            textAlign: TextAlign.center,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(color: couleurDetail, fontSize: 14),
          ),
        ],
      ],
    );
  }
}

class _CarteActivite extends StatelessWidget {
  const _CarteActivite({
    required this.activite,
    required this.avecCompteARebours,
    this.estAdmin = false,
    this.onModifierCamp,
  });
  final ActiviteAVenir activite;
  final bool avecCompteARebours;

  /// Crayon de modification, administrateurs seulement.
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  @override
  Widget build(BuildContext context) {
    final a = activite;
    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: a.onTap,
      child: Container(
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: CouleursTheme.ligne(context)),
          boxShadow: [
            BoxShadow(
              color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.15),
              blurRadius: 16,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
              child: AfficheActivite(
                key: ValueKey('affiche-accueil-${a.imageUrl}'),
                imageUrl: a.imageUrl,
                titre: a.titre,
                dates: _ligneDates(a),
                lieu: a.lieu,
                assetSecours: a.estKairos &&
                        a.imageId == '0ebba1d6-5785-4a00-8024-41807083bb70'
                    ? 'assets/affiche_kairos_2027.jpg'
                    : '',
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          a.titre,
                          style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontSize: 17,
                              fontWeight: FontWeight.w800),
                        ),
                      ),
                      if (estAdmin && onModifierCamp != null)
                        Tooltip(
                          message: tr('Modifier le camp'),
                          child: TextButton.icon(
                            onPressed: () => onModifierCamp!(a),
                            icon: const Icon(Icons.edit_outlined, size: 18),
                            label: Text(tr('Modifier le camp')),
                            style: TextButton.styleFrom(
                                foregroundColor: CouleursTheme.encre(context),
                                minimumSize: const Size(48, 48)),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  // Lot F : dates et lieu lisibles en une
                  // ligne quand la place le permet, ellipsis
                  // sinon, jamais deux lignes cassées.
                  Row(
                    children: [
                      Icon(Icons.event_outlined,
                          size: 16, color: CouleursTheme.orIcone(context)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          a.lieu.isEmpty
                              ? _ligneDates(a)
                              : '${_ligneDates(a)} · ${lieuPropre(a.lieu, '')}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(context),
                              fontSize: 14),
                        ),
                      ),
                    ],
                  ),
                  if (a.enCours) ...[
                    const SizedBox(height: 10),
                    _Pastille(tr('En cours')),
                  ],
                  if (avecCompteARebours && a.dateDebut != null) ...[
                    const SizedBox(height: 10),
                    _CompteARebours(cible: a.dateDebut!),
                  ],
                  if (a.onTap != null) ...[
                    const SizedBox(height: 12),
                    SizedBox(
                      width: double.infinity,
                      height: 52,
                      child: FilledButton(
                        onPressed: a.onTap,
                        style: FilledButton.styleFrom(
                          backgroundColor: PaletteNouvelle.or,
                          foregroundColor: Colors.white,
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(12),
                          ),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Flexible(
                              child: Text(
                                tr("S'inscrire à l'événement"),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                    fontSize: 14, fontWeight: FontWeight.w700),
                              ),
                            ),
                            const SizedBox(width: 6),
                            const Icon(LucideIcons.arrowUpRight, size: 16),
                          ],
                        ),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  /// Dates de l'activité, « À confirmer » sans date serveur.
  /// L'heure ne s'affiche pas quand elle est à 00h00 : les
  /// dates issues du texte de la structure sont à 00h00 par
  /// construction et n'ont pas d'heure, lot C, 4 déc. 2026.
  static String _ligneDates(ActiviteAVenir a) {
    final debut = a.dateDebut;
    if (debut == null) return tr('À confirmer');
    final texte = _aHeure(debut)
        ? '${_dateCourte(debut)} · ${_heureCourte(debut)}'
        : _dateCourte(debut);
    final fin = a.dateFin;
    if (fin == null || _memeJour(debut, fin)) return texte;
    return '$texte – ${_dateCourte(fin)}';
  }

  static bool _aHeure(DateTime d) => d.hour != 0 || d.minute != 0;

  static bool _memeJour(DateTime a, DateTime b) =>
      a.year == b.year && a.month == b.month && a.day == b.day;
}

String _dateCourte(DateTime d) {
  final jours = [
    tr('dim.'),
    tr('lun.'),
    tr('mar.'),
    tr('mer.'),
    tr('jeu.'),
    tr('ven.'),
    tr('sam.')
  ];
  const mois = [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.'
  ];
  return '${jours[d.weekday % 7]} ${d.day} ${mois[d.month - 1]}';
}

String _heureCourte(DateTime d) =>
    '${d.hour.toString().padLeft(2, '0')}h${d.minute.toString().padLeft(2, '0')}';

class _Pastille extends StatelessWidget {
  const _Pastille(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: PaletteNouvelle.or.withValues(alpha: 0.2),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        texte,
        style: TextStyle(
            color: CouleursTheme.orTexte(context),
            fontSize: 12,
            fontWeight: FontWeight.w800),
      ),
    );
  }
}

/// Compte à rebours « Prochaine activité dans », animé chaque
/// seconde, même patron que le compte à rebours Kairos. Le temps
/// restant est décrémenté une fois par seconde tant que la page
/// est ouverte, il est recalculé quand la cible change.
/// La cible atteinte, il affiche « En cours ».
class _CompteARebours extends StatefulWidget {
  const _CompteARebours({required this.cible});
  final DateTime cible;

  @override
  State<_CompteARebours> createState() => _CompteAReboursState();
}

class _CompteAReboursState extends State<_CompteARebours> {
  Timer? _timer;
  late Duration _restant;

  @override
  void initState() {
    super.initState();
    _restant = widget.cible.difference(DateTime.now());
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _restant -= const Duration(seconds: 1));
    });
  }

  @override
  void didUpdateWidget(covariant _CompteARebours oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.cible != widget.cible) {
      _restant = widget.cible.difference(DateTime.now());
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final restant = _restant;
    return Container(
      key: const ValueKey('compteARebours'),
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: CouleursTheme.fondDoux(context),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Prochaine activité dans'),
            style: TextStyle(
                color: CouleursTheme.orTexte(context),
                fontSize: 12,
                fontWeight: FontWeight.w800,
                letterSpacing: 1),
          ),
          const SizedBox(height: 4),
          Text(
            restant.isNegative ? tr('En cours') : _formatDuree(restant),
            key: const ValueKey('compteAReboursValeur'),
            style: TextStyle(
                color: CouleursTheme.encre(context),
                fontSize: 18,
                fontWeight: FontWeight.w800),
          ),
        ],
      ),
    );
  }
}

String _formatDuree(Duration d) {
  final jours = d.inDays;
  final heures = (d.inHours % 24).toString().padLeft(2, '0');
  final minutes = (d.inMinutes % 60).toString().padLeft(2, '0');
  final secondes = (d.inSeconds % 60).toString().padLeft(2, '0');
  return jours > 0
      ? '$jours j $heures h $minutes min $secondes s'
      : '$heures h $minutes min $secondes s';
}
