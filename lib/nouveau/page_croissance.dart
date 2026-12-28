// Croissance spirituelle, tranche T9, 26 nov. 2026.
// Ex Mon épanouissement : plan de lecture de 365 jours et
// badges, comme l'ancien parcours. Les jours lus restent en
// stockage local, jamais envoyés au serveur. Le jour du plan
// est le jour de l'année, 1 à 365.
import 'package:flutter/material.dart';

import '../parcours_bible.dart';
import 'palette.dart';
import 'service_t9.dart';
import '../i18n.dart';

class PageCroissance extends StatefulWidget {
  const PageCroissance({super.key, required this.service, this.onOuvrirChapitre});
  final ServiceT9 service;

  /// Ouvrir un chapitre dans la Bible, livre 0 à 65, depuis
  /// la liste des 365 jours.
  final void Function(int livre, int chapitre)? onOuvrirChapitre;

  @override
  State<PageCroissance> createState() => _PageCroissanceState();
}

class _PageCroissanceState extends State<PageCroissance> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerCroissance();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _basculer() async {
    await widget.service.basculerJour(widget.service.jourPlanAujourdhui);
    if (mounted) setState(() {});
  }

  /// Liste complète des 365 jours : le jour courant y est mis
  /// en évidence. Au retour, la progression est relue.
  Future<void> _ouvrirParcours() async {
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => ParcoursBiblePage(
          lang: currentLang,
          joursLus: widget.service.joursLus,
          jourCourant: widget.service.jourPlanAujourdhui,
          onBasculerJour: (jour) {
            widget.service.basculerJour(jour).then((_) {
              if (mounted) setState(() {});
            });
          },
          onOuvrirChapitre: (livre, chapitre) {
            Navigator.of(context).pop();
            widget.onOuvrirChapitre?.call(livre, chapitre);
          },
        ),
      ),
    );
    if (mounted) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.service;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    final lus = s.joursLus.length;
    final jour = s.jourPlanAujourdhui;
    final luAujourdhui = s.joursLus.contains(jour);
    final badges = badgesLectureGagnes(lus);
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Card(
          color: PaletteNouvelle.bleuNuit,
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Plan de lecture, 365 jours'),
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 17,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  '$lus jour${lus > 1 ? 's' : ''} lu${lus > 1 ? 's' : ''} sur $nbJoursPlanAnnuel',
                  style: const TextStyle(color: Colors.white70, fontSize: 14),
                ),
                const SizedBox(height: 12),
                LinearProgressIndicator(
                  value: lus / nbJoursPlanAnnuel,
                  backgroundColor: Colors.white24,
                  color: PaletteNouvelle.surSombre,
                ),
                const SizedBox(height: 10),
                Text(
                  tr('Toute la Bible en 1 an, quelques chapitres par jour.'),
                  style: const TextStyle(color: Colors.white70, fontSize: 13),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          tr('Aujourd’hui'),
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w800,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        if (s.chapitresAujourdHui.isEmpty)
          Card(
            color: CouleursTheme.carte(context),
            child: ListTile(title: Text(tr('À confirmer'))),
          )
        else
          Card(
            color: CouleursTheme.carte(context),
            child: ListTile(
              leading: Icon(Icons.menu_book_outlined,
                  color: CouleursTheme.encre(context)),
              title: Text(
                s.chapitresAujourdHui.map((c) => '${c.$1} ${c.$2}').join(', '),
              ),
              subtitle: Text('${tr('Jour')} $jour ${tr('du plan')}'),
              trailing: FilledButton(
                // Lot 5, diagnostic 10 déc. 2026 : fond bleu nuit
                // explicite, forme invisible en sombre. Le thème
                // du lot 1 s'applique : or et bleu nuit en sombre,
                // bleu nuit et blanc en clair. Lu garde son fond
                // gris à texte blanc, comme aujourd'hui.
                style: luAujourdhui
                    ? FilledButton.styleFrom(
                        backgroundColor: const Color(0xFF54626F),
                        foregroundColor: Colors.white,
                      )
                    : null,
                onPressed: _basculer,
                child: Text(luAujourdhui ? tr('Lu') : tr('Marquer lu')),
              ),
            ),
          ),
        const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          child: OutlinedButton.icon(
            onPressed: _ouvrirParcours,
            icon: const Icon(Icons.list_alt_outlined),
            label: Text(tr('Voir les 365 jours')),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Badges',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w800,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final id in idsBadgesLecture)
              _PastilleBadge(
                libelle: _libelleBadge(id),
                gagne: badges.contains(id),
              ),
          ],
        ),
      ],
    );
  }

  static String _libelleBadge(String id) => switch (id) {
        'jours_7' => tr('7 jours'),
        'jours_30' => tr('30 jours'),
        'jours_100' => tr('100 jours'),
        'jours_365' => tr('365 jours'),
        'termine' => tr('Plan terminé'),
        _ => id,
      };
}

class _PastilleBadge extends StatelessWidget {
  const _PastilleBadge({required this.libelle, required this.gagne});
  final String libelle;
  final bool gagne;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: gagne
            ? PaletteNouvelle.or.withValues(alpha: 0.2)
            : CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: gagne ? PaletteNouvelle.or : CouleursTheme.ligne(context),
        ),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            Icons.emoji_events_outlined,
            size: 16,
            color: gagne
                ? CouleursTheme.orTexte(context)
                : CouleursTheme.doux(context),
          ),
          const SizedBox(width: 6),
          Text(libelle),
        ],
      ),
    );
  }
}
