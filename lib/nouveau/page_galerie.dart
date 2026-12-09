// Galerie, tranche T9, 26 nov. 2026.
// La carte de membre et les badges de camp du membre, comme
// l'ancienne galerie. Le badge vit ici : toucher un badge
// ouvre sa page dédiée, avec téléchargement. La page du camp,
// elle, ne montre plus ni badge ni bouton de téléchargement,
// seulement « S'inscrire ».
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../app_models.dart' show Member, memberPhotoWidget;
import '../gallery_save.dart';
import '../telechargement_image.dart';
import 'modeles_t9.dart';
import 'modeles_t18.dart' show formaterFcfa;
import 'palette.dart';
import 'service_t9.dart';
import '../i18n.dart';

class PageGalerie extends StatefulWidget {
  const PageGalerie({super.key, required this.service});
  final ServiceT9 service;

  @override
  State<PageGalerie> createState() => _PageGalerieState();
}

class _PageGalerieState extends State<PageGalerie> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerMembre();
    await widget.service.chargerGalerie();
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.service;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    final badges = s.inscriptions.where((i) => i.passVisible).toList();
    final enAttente = s.inscriptions.where((i) => !i.passVisible).toList();
    return DefaultTabController(
      length: 3,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
            child: _ongletsPilule(
              context: context,
              onglets: [
                Tab(text: tr('Tous')),
                Tab(text: tr('Badges')),
                Tab(text: tr('En attente')),
              ],
            ),
          ),
          Expanded(
            child: TabBarView(
              children: [
                _ongletTous(badges, enAttente),
                _ongletBadges(badges),
                _ongletEnAttente(enAttente),
              ],
            ),
          ),
        ],
      ),
    );
  }

  ListView _ongletTous(
    List<InscriptionBadge> badges,
    List<InscriptionBadge> enAttente,
  ) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _TitreSection(tr('Badges de camp')),
        if (badges.isEmpty && enAttente.isEmpty)
          _Vide(tr('Aucune inscription à un camp pour le moment.'))
        else ...[
          for (final i in badges) _tuileBadge(i),
          for (final i in enAttente) _carteEnAttente(i),
        ],
      ],
    );
  }

  ListView _ongletBadges(List<InscriptionBadge> badges) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _TitreSection(tr('Badges de camp')),
        if (badges.isEmpty)
          _Vide(tr('Aucun badge pour le moment.'))
        else
          for (final i in badges) _tuileBadge(i),
      ],
    );
  }

  ListView _ongletEnAttente(List<InscriptionBadge> enAttente) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _TitreSection(tr('Badges de camp')),
        if (enAttente.isEmpty)
          _Vide(tr('Aucun badge en attente.'))
        else
          for (final i in enAttente) _carteEnAttente(i),
      ],
    );
  }

  Widget _tuileBadge(InscriptionBadge i) {
    return _TuileBadge(
      inscription: i,
      membre: widget.service.membre,
      onTap: () {
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageBadgeCamp(
              inscription: i,
              membre: widget.service.membre,
            ),
          ),
        );
      },
    );
  }

  Widget _carteEnAttente(InscriptionBadge i) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(Icons.badge_outlined,
            color: CouleursTheme.encre(context)),
        title: Text(i.nom),
        subtitle: Text(tr('Badge disponible après le paiement complet.')),
      ),
    );
  }
}

/// Visuel du badge de camp, modèle premium KAIROS 2027.
/// Les informations affichées proviennent exclusivement de l'inscription
/// et du profil membre. Les champs facultatifs sont masqués s'ils sont vides.
/// Le QR contient le code réel du pass (ou le fallback défini par le modèle).
class BadgeCampVisuel extends StatelessWidget {
  const BadgeCampVisuel({
    super.key,
    required this.inscription,
    required this.membre,
  });
  final InscriptionBadge inscription;
  final Member? membre;

  String _date(DateTime d) =>
      '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  /// Plage du camp, lot 6 : les deux dates quand la fin est
  /// connue, « 22/08/2027 – 28/08/2027 », la seule date de
  /// début sinon, rien quand aucune date n'est connue.
  String? _dates() {
    final debut = inscription.dateDebut;
    final fin = inscription.dateFin;
    if (debut == null && fin == null) return null;
    if (debut != null && fin != null && fin != debut) {
      return '${_date(debut)} – ${_date(fin)}';
    }
    return _date(debut ?? fin!);
  }

  @override
  Widget build(BuildContext context) {
    final m = membre;
    final kairos = inscription.estKairos;
    final id = inscription.badgeId.isNotEmpty
        ? inscription.badgeId
        : (m?.matricule ?? '');
    final photo = m == null ? null : memberPhotoWidget(m);
    final titre = kairos ? 'KAIROS 2027' : inscription.nom;
    final infos = <Widget>[
      if (id.isNotEmpty)
        _LigneBadge(icone: Icons.badge_outlined, texte: 'ID : $id'),
      if (inscription.structureAppartenance.isNotEmpty)
        _LigneBadge(
          icone: Icons.account_balance_outlined,
          texte: inscription.structureAppartenance,
        ),
      if (inscription.age != null)
        _LigneBadge(
          icone: Icons.cake_outlined,
          texte: 'Âge : ${inscription.age} ans',
        ),
      if (inscription.niveauEtude.isNotEmpty)
        _LigneBadge(
          icone: Icons.school_outlined,
          texte: inscription.niveauEtude,
        ),
    ];

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.fromLTRB(18, 18, 18, 16),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF102642), Color(0xFF071426), Color(0xFF142B45)],
        ),
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: PaletteNouvelle.or, width: 2),
        boxShadow: const [
          BoxShadow(
            color: Color(0x33000000),
            blurRadius: 14,
            offset: Offset(0, 7),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 42,
                height: 42,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: PaletteNouvelle.or, width: 1.5),
                  color: const Color(0xFF0B152B),
                ),
                alignment: Alignment.center,
                child: const Text(
                  'CP',
                  style: TextStyle(
                    color: PaletteNouvelle.or,
                    fontSize: 17,
                    fontWeight: FontWeight.w900,
                    letterSpacing: 1,
                  ),
                ),
              ),
              const SizedBox(width: 10),
              const Flexible(
                child: Text(
                  'CONNEXION PROPHÉTIQUE',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.1,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 15),
          Text(
            titre,
            textAlign: TextAlign.center,
            style: TextStyle(
              color: PaletteNouvelle.or,
              fontSize: kairos ? 30 : 23,
              fontWeight: FontWeight.w900,
              letterSpacing: 1.2,
            ),
          ),
          if (kairos) ...[
            const SizedBox(height: 6),
            Text(
              tr('Se disposer • S’aligner • Rayonner'),
              textAlign: TextAlign.center,
              style: const TextStyle(
                color: Color(0xFFF4E7C3),
                fontSize: 12,
                fontStyle: FontStyle.italic,
                fontWeight: FontWeight.w600,
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 3),
            Text(
              tr('Ensemble pour une génération transformée par Dieu'),
              textAlign: TextAlign.center,
              style: const TextStyle(
                color: Color(0xFFF4E7C3),
                fontSize: 12,
                fontStyle: FontStyle.italic,
                fontWeight: FontWeight.w600,
                letterSpacing: 0.6,
              ),
            ),
          ],
          const SizedBox(height: 10),
          Center(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 6),
              decoration: BoxDecoration(
                color: PaletteNouvelle.or,
                borderRadius: BorderRadius.circular(5),
              ),
              child: const Text(
                'INSCRIT',
                style: TextStyle(
                  color: Color(0xFF09182A),
                  fontWeight: FontWeight.w900,
                  fontSize: 13,
                  letterSpacing: 2.2,
                ),
              ),
            ),
          ),
          const SizedBox(height: 18),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: 104,
                height: 126,
                decoration: BoxDecoration(
                  color: const Color(0xFF203650),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: PaletteNouvelle.or, width: 1.5),
                ),
                clipBehavior: Clip.antiAlias,
                child: photo == null
                    ? const Icon(Icons.person, color: Colors.white70, size: 52)
                    : SizedBox.expand(child: photo),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    if ((m?.name ?? '').isNotEmpty)
                      Text(
                        m!.name,
                        style: const TextStyle(
                          color: PaletteNouvelle.or,
                          fontSize: 18,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                    const SizedBox(height: 8),
                    ...infos,
                  ],
                ),
              ),
            ],
          ),
          if (_dates() != null ||
              inscription.lieu.trim().isNotEmpty ||
              (kairos && inscription.tarifFcfa > 0)) ...[
            const SizedBox(height: 14),
            Container(height: 1, color: PaletteNouvelle.or.withValues(alpha: 0.65)),
            const SizedBox(height: 10),
            if (_dates() != null)
              _LigneBadge(
                icone: Icons.calendar_month_outlined,
                texte: _dates()!,
              ),
            if (inscription.lieu.trim().isNotEmpty)
              _LigneBadge(
                icone: Icons.location_on_outlined,
                texte: inscription.lieu,
              ),
            if (kairos && inscription.tarifFcfa > 0)
              _LigneBadge(
                icone: Icons.payments_outlined,
                texte:
                    'Participation : ${formaterFcfa(inscription.tarifFcfa)}',
              ),
          ],
          const SizedBox(height: 16),
          Center(
            child: Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: PaletteNouvelle.or, width: 1.5),
              ),
              child: QrImageView(
                data: inscription.qrData(m?.matricule ?? ''),
                version: QrVersions.auto,
                size: 104,
                backgroundColor: Colors.white,
              ),
            ),
          ),
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.symmetric(vertical: 9, horizontal: 12),
            decoration: BoxDecoration(
              color: PaletteNouvelle.or,
              borderRadius: BorderRadius.circular(7),
            ),
            child: Text(
              kairos ? 'CAMPEUR' : inscription.nom.toUpperCase(),
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                color: Color(0xFF09182A),
                fontSize: 19,
                fontWeight: FontWeight.w900,
                letterSpacing: 2.5,
              ),
            ),
          ),
          const SizedBox(height: 9),
          Text(
            kairos ? 'CAMP NATIONAL KAIROS 2027' : 'CONNEXION PROPHÉTIQUE',
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white70,
              fontSize: 10,
              fontWeight: FontWeight.w700,
              letterSpacing: 1.1,
            ),
          ),
        ],
      ),
    );
  }
}

/// Ligne d'information du badge, icône et texte bleu nuit.
class _LigneBadge extends StatelessWidget {
  const _LigneBadge({required this.icone, required this.texte});
  final IconData icone;
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icone, size: 14, color: PaletteNouvelle.or),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              texte,
              style: const TextStyle(
                color: Color(0xFFF4E7C3),
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Page dédiée d'un badge, avec téléchargement. Le badge ne
/// vit que dans la Galerie, jamais sur la page du camp.
class PageBadgeCamp extends StatefulWidget {
  const PageBadgeCamp({super.key, required this.inscription, this.membre});
  final InscriptionBadge inscription;
  final Member? membre;

  @override
  State<PageBadgeCamp> createState() => _PageBadgeCampState();
}

class _PageBadgeCampState extends State<PageBadgeCamp> {
  final _cle = GlobalKey();
  var _enCours = false;

  Future<void> _telecharger() async {
    if (_enCours) return;
    setState(() => _enCours = true);
    try {
      final boundary =
          _cle.currentContext?.findRenderObject() as RenderRepaintBoundary?;
      final image = await boundary?.toImage(pixelRatio: 3);
      final octets =
          await image?.toByteData(format: ui.ImageByteFormat.png);
      final png = octets?.buffer.asUint8List();
      if (png == null || png.isEmpty) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Impossible de créer l’image du badge.'))),
          );
        }
        return;
      }
      final base = 'badge-${widget.inscription.evenementId}';
      if (await saveToGallery(png, base)) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Badge enregistré dans la galerie.'))),
          );
        }
      } else {
        await telechargerImage(png, '$base.png', 'image/png');
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Badge téléchargé.'))),
          );
        }
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Impossible de télécharger le badge.'))),
        );
      }
    } finally {
      if (mounted) setState(() => _enCours = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
        title: Text(
          widget.inscription.nom,
          style: TextStyle(color: CouleursTheme.encre(context)),
        ),
        iconTheme: IconThemeData(color: CouleursTheme.encre(context)),
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(16, 16, 16, 24 + MediaQuery.paddingOf(context).bottom),
        children: [
          RepaintBoundary(
            key: _cle,
            child: BadgeCampVisuel(
              inscription: widget.inscription,
              membre: widget.membre,
            ),
          ),
        ],
      ),
      // Bouton fixe en bas : dans la liste il n'était construit
      // qu'après défilement, le badge remplissant l'écran.
      bottomNavigationBar: SafeArea(
        minimum: const EdgeInsets.fromLTRB(16, 12, 16, 16),
        child: SizedBox(
          width: double.infinity,
          child: FilledButton.icon(
            // Fond et texte suivent le thème : bleu nuit à texte
            // blanc en clair, or à texte bleu nuit en sombre.
            // Le bleu nuit sur le fond sombre était presque
            // invisible, les deux bleus se confondaient.
            style: FilledButton.styleFrom(
              backgroundColor: CouleursTheme.estSombre(context)
                  ? PaletteNouvelle.or
                  : PaletteNouvelle.bleuNuit,
              foregroundColor: CouleursTheme.estSombre(context)
                  ? PaletteNouvelle.bleuNuit
                  : Colors.white,
            ),
            onPressed: _enCours ? null : _telecharger,
            icon: const Icon(Icons.download_outlined),
            label: Text(tr('Télécharger')),
          ),
        ),
      ),
    );
  }
}

class _TitreSection extends StatelessWidget {
  const _TitreSection(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(
        texte,
        style: TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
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

/// Onglets en pilules, même modèle que PageCampAdmin.
/// Conteneur en couleur carte du thème, actif fond or à
/// texte blanc, libellé non sélectionné en couleur douce.
Widget _ongletsPilule({
  required BuildContext context,
  required List<Tab> onglets,
  TabController? controleur,
  Color? couleurActive,
  double rayonIndicateur = 999,
}) {
  return Container(
    decoration: BoxDecoration(
      color: CouleursTheme.carte(context),
      border: Border.all(color: CouleursTheme.ligne(context)),
      borderRadius: BorderRadius.circular(16),
    ),
    padding: const EdgeInsets.all(5),
    child: TabBar(
      controller: controleur,
      dividerColor: Colors.transparent,
      indicator: BoxDecoration(
        color: couleurActive ?? CouleursTheme.orIcone(context),
        borderRadius: BorderRadius.circular(rayonIndicateur),
      ),
      indicatorSize: TabBarIndicatorSize.tab,
      labelColor: Colors.white,
      unselectedLabelColor: CouleursTheme.doux(context),
      labelStyle: const TextStyle(
        fontSize: 12.5,
        fontWeight: FontWeight.w600,
      ),
      unselectedLabelStyle: const TextStyle(
        fontSize: 12.5,
        fontWeight: FontWeight.w600,
      ),
      labelPadding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
      tabs: onglets,
    ),
  );
}

class _TuileBadge extends StatelessWidget {
  const _TuileBadge({
    required this.inscription,
    required this.membre,
    required this.onTap,
  });
  final InscriptionBadge inscription;
  final Member? membre;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: BadgeCampVisuel(inscription: inscription, membre: membre),
    );
  }
}
