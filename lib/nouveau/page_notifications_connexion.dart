// Nouvelle Connexion, tranche T3, 26 nov. 2026.
// Notifications de la cloche, à partir de GET /notifications :
// Toutes, Mentions (type mur_mention), Activité (les autres
// types du mur). Un toucher ouvre le détail de la publication
// ou le profil du suiveur, selon le lien.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../print_doc.dart';
import 'carte_publication.dart';
import 'modeles_connexion.dart';
import 'modeles_t18.dart';
import 'palette.dart';
import '../i18n.dart';

enum _FiltreNotifications { toutes, mentions, activite }

class PageNotificationsConnexion extends StatefulWidget {
  const PageNotificationsConnexion({
    super.key,
    required this.service,
    this.onOuvrirPublication,
    this.onOuvrirProfil,
    this.onOuvrirCotisation,
  });
  final ServiceConnexion service;
  final ValueChanged<String>? onOuvrirPublication;
  final ValueChanged<String>? onOuvrirProfil;

  /// Ouvre le paiement de la cotisation, depuis le rappel
  /// de cotisation, correction de suivi 27 nov. 2026.
  final VoidCallback? onOuvrirCotisation;

  @override
  State<PageNotificationsConnexion> createState() =>
      _PageNotificationsConnexionState();
}

class _PageNotificationsConnexionState
    extends State<PageNotificationsConnexion> {
  List<NotificationConnexion> _notifications = [];
  bool _chargement = true;
  String? _erreur;
  _FiltreNotifications _filtre = _FiltreNotifications.toutes;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final liste = await widget.service.chargerNotifications();
      if (!mounted) return;
      setState(() {
        _notifications = liste;
        _chargement = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _erreur =
            tr('Les notifications ne peuvent pas être chargées pour le moment.');
      });
    }
  }

  List<NotificationConnexion> get _filtrees {
    return switch (_filtre) {
      _FiltreNotifications.toutes => _notifications,
      _FiltreNotifications.mentions =>
        _notifications.where((n) => n.estMention).toList(),
      _FiltreNotifications.activite =>
        _notifications.where((n) => n.estMur && !n.estMention).toList(),
    };
  }

  /// Ouvre la ligne, ou le groupe de lignes identiques :
  /// toutes les notifications du groupe sont marquées lues,
  /// puis le lien de la plus récente est ouvert.
  Future<void> _ouvrir(_GroupeNotifications groupe) async {
    final n = groupe.representative;
    for (final membre in groupe.membres) {
      try {
        await widget.service.marquerNotificationLue(membre.id);
      } catch (_) {}
    }
    if (!mounted) return;
    final ids = groupe.membres.map((m) => m.id).toSet();
    setState(() {
      _notifications = _notifications
          .map((x) => ids.contains(x.id)
              ? NotificationConnexion(
                  id: x.id,
                  type: x.type,
                  titre: x.titre,
                  message: x.message,
                  lienType: x.lienType,
                  lienId: x.lienId,
                  lue: true,
                  creeLe: x.creeLe,
                )
              : x)
          .toList();
    });
    if (n.lienType == 'mur_publication' && n.lienId.isNotEmpty) {
      widget.onOuvrirPublication?.call(n.lienId);
    } else if (n.lienType == 'mur_profil' && n.lienId.isNotEmpty) {
      widget.onOuvrirProfil?.call(n.lienId);
    } else if (n.lienType == 'paiement' && n.lienId.isNotEmpty) {
      await _ouvrirPaiement(n);
    } else if (n.lienType == 'cotisation') {
      widget.onOuvrirCotisation?.call();
    }
  }

  /// Détail d'un paiement, correctif global 27 nov. 2026 : la
  /// cotisation soldée s'ouvre depuis la notification, style
  /// Facebook, avec sa facture quand elle est confirmée.
  Future<void> _ouvrirPaiement(NotificationConnexion n) async {
    final ligne = await widget.service.chargerPaiement(n.lienId);
    if (!mounted) return;
    if (ligne == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(tr('Ce paiement ne peut pas être ouvert.')),
        ),
      );
      return;
    }
    final p = PaiementAdmin.depuisJson(ligne);
    final telecharger = p.statut == 'confirme';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(n.titre),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(n.message),
              const SizedBox(height: 12),
              Text('${p.libelle} · ${formaterFcfa(p.montantFcfa)}'),
              Text('Statut : ${p.libelleStatut}'),
              if (p.reference.isNotEmpty) Text('${tr('Référence :')} ${p.reference}'),
              if (p.creeLe != null)
                Text('${tr('Le')} ${formaterDateConnexion(p.creeLe)}'),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Fermer')),
          ),
          if (telecharger)
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Facture')),
            ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    final octets = await widget.service.telechargerFacture(p.reference);
    if (!mounted) return;
    if (octets == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(tr('Facture indisponible pour le moment.')),
        ),
      );
      return;
    }
    await downloadBytesFile(
      'facture-${p.reference}.pdf',
      octets,
      'application/pdf',
    );
  }

  Future<void> _toutMarquerLu() async {
    try {
      await widget.service.toutMarquerLu();
    } catch (_) {
      return;
    }
    if (!mounted) return;
    setState(() {
      _notifications = _notifications
          .map((x) => NotificationConnexion(
                id: x.id,
                type: x.type,
                titre: x.titre,
                message: x.message,
                lienType: x.lienType,
                lienId: x.lienId,
                lue: true,
                creeLe: x.creeLe,
              ))
          .toList();
    });
  }

  /// Heure relative, standard des grands réseaux : minutes,
  /// heures, puis date.
  String _heureRelative(DateTime? date) {
    if (date == null) return '';
    final ecart = DateTime.now().difference(date);
    if (ecart.inMinutes < 1) return tr('À l’instant');
    if (ecart.inMinutes < 60) return 'il y a ${ecart.inMinutes} min';
    if (ecart.inHours < 24) return 'il y a ${ecart.inHours} h';
    return formaterDateConnexion(date);
  }

  /// Groupe de date d'une notification : aujourd'hui, hier,
  /// puis la date.
  String _groupeDate(DateTime? date) {
    if (date == null) return '';
    final maintenant = DateTime.now();
    final jour = DateTime(date.year, date.month, date.day);
    final aujourdHui =
        DateTime(maintenant.year, maintenant.month, maintenant.day);
    if (jour == aujourdHui) return tr('Aujourd’hui');
    if (jour == aujourdHui.subtract(const Duration(days: 1))) {
      return tr('Hier');
    }
    return formaterDateConnexion(date);
  }

  @override
  Widget build(BuildContext context) {
    final filtrees = _filtrees;
    // Regroupement des identiques, 28 nov. 2026 : même type,
    // même titre, même message, même jour, une seule ligne
    // avec un compteur. Le titre et le message portent le nom
    // affiché de l'auteur, la notification n'a pas de champ
    // auteur. Le lien ne fait pas partie de la clé, chaque
    // appel a son propre identifiant. Le regroupement par date
    // est gardé, Aujourd'hui, Hier, puis la date.
    final groupes = <_GroupeNotifications>[];
    for (final n in filtrees) {
      final cle =
          '${_groupeDate(n.creeLe)}\n${n.type}\n${n.titre}\n${n.message}';
      final index = groupes.indexWhere((g) => g.cle == cle);
      if (index >= 0) {
        groupes[index].membres.add(n);
      } else {
        groupes.add(_GroupeNotifications(cle, [n]));
      }
    }
    final lignes = <Widget>[];
    String? dateCourante;
    for (final groupe in groupes) {
      final date = _groupeDate(groupe.representative.creeLe);
      if (date != dateCourante) {
        dateCourante = date;
        lignes.add(
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
            child: Text(
              date,
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w800,
                color: Colors.black54,
              ),
            ),
          ),
        );
      }
      lignes.add(
        _LigneNotification(
          notification: groupe.representative,
          heure: _heureRelative(groupe.representative.creeLe),
          compte: groupe.compte,
          nonLue: groupe.nonLue,
          onTap: () => _ouvrir(groupe),
        ),
      );
    }
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 1,
        leading: IconButton(
          icon: const Icon(LucideIcons.chevronLeft,
              color: PaletteNouvelle.bleuNuit),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          tr('Notifications'),
          style: TextStyle(
              color: PaletteNouvelle.bleuNuit, fontWeight: FontWeight.w800),
        ),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 16),
            child: TextButton(
              onPressed: _toutMarquerLu,
              child: Text(tr('Tout marquer lu'),
                  style: TextStyle(color: PaletteNouvelle.bleuNuit)),
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 12, 12, 4),
            child: Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                for (final (filtre, libelle) in [
                  (_FiltreNotifications.toutes, 'Toutes'),
                  (_FiltreNotifications.mentions, 'Mentions'),
                  (_FiltreNotifications.activite, tr('Activité')),
                ])
                  ChoiceChip(
                    label: Text(libelle),
                    selected: _filtre == filtre,
                    selectedColor: PaletteNouvelle.bleuNuit,
                    labelStyle: TextStyle(
                      color: _filtre == filtre
                          ? Colors.white
                          : PaletteNouvelle.bleuNuit,
                      fontWeight: FontWeight.w700,
                    ),
                    onSelected: (_) => setState(() => _filtre = filtre),
                  ),
              ],
            ),
          ),
          Expanded(
            child: _chargement
                ? const Center(
                    child: CircularProgressIndicator(
                        color: PaletteNouvelle.bleuNuit))
                : _erreur != null
                    ? Center(
                        child: Padding(
                          padding: const EdgeInsets.all(24),
                          child: Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(
                                _erreur!,
                                textAlign: TextAlign.center,
                              ),
                              const SizedBox(height: 12),
                              FilledButton(
                                style: FilledButton.styleFrom(
                                  backgroundColor: PaletteNouvelle.bleuNuit,
                                ),
                                onPressed: () {
                                  setState(() {
                                    _chargement = true;
                                    _erreur = null;
                                  });
                                  _charger();
                                },
                                child: Text(tr('Réessayer')),
                              ),
                            ],
                          ),
                        ),
                      )
                    : filtrees.isEmpty
                        ? Center(
                            child: Text(tr('Aucune notification pour le moment.')))
                        : ListView(
                            padding:
                                EdgeInsets.fromLTRB(0, 8, 0, 24 + MediaQuery.paddingOf(context).bottom),
                            children: lignes,
                          ),
          ),
        ],
      ),
    );
  }
}

/// Groupe de notifications identiques : même type, même
/// titre, même message, même jour. La plus récente
/// représente le groupe, avec son heure et son lien.
class _GroupeNotifications {
  _GroupeNotifications(this.cle, this.membres);
  final String cle;
  final List<NotificationConnexion> membres;

  NotificationConnexion get representative => membres.first;
  int get compte => membres.length;
  bool get nonLue => membres.any((n) => !n.lue);
}

/// Ligne de notification, standard des grands réseaux :
/// avatar avec initiales, nom en gras et action, heure
/// relative, pastille or quand non lue, fond blanc, gris
/// clair quand lue. Quand la ligne regroupe plusieurs
/// notifications identiques, le compteur est ajouté au
/// texte, par exemple « Appel entrant ANIBE vous appelle,
/// 5 fois ».
class _LigneNotification extends StatelessWidget {
  _LigneNotification({
    required this.notification,
    required this.heure,
    required this.onTap,
    this.compte = 1,
    bool? nonLue,
  }) : nonLue = nonLue ?? !notification.lue;
  final NotificationConnexion notification;
  final String heure;
  final VoidCallback onTap;
  final int compte;
  final bool nonLue;

  String _initiales(String titre) {
    final mots = titre
        .trim()
        .split(RegExp(r'\s+'))
        .where((m) => m.isNotEmpty)
        .toList();
    if (mots.isEmpty) return '?';
    if (mots.length == 1) return mots.first[0].toUpperCase();
    return (mots[0][0] + mots[1][0]).toUpperCase();
  }

  @override
  Widget build(BuildContext context) {
    final n = notification;
    return InkWell(
      onTap: onTap,
      child: Container(
        color: nonLue ? Colors.white : const Color(0xFFFBFBFC),
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            CircleAvatar(
              radius: 22,
              backgroundColor: n.estMention
                  ? PaletteNouvelle.or
                  : PaletteNouvelle.bleuNuit,
              child: Text(
                _initiales(n.titre),
                style: TextStyle(
                  color: n.estMention
                      ? PaletteNouvelle.bleuNuit
                      : Colors.white,
                  fontWeight: FontWeight.w800,
                  fontSize: 15,
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text.rich(
                    TextSpan(
                      children: [
                        TextSpan(
                          text: n.titre,
                          style: const TextStyle(
                            fontWeight: FontWeight.w800,
                            color: PaletteNouvelle.bleuNuit,
                          ),
                        ),
                        if (n.message.isNotEmpty)
                          TextSpan(text: ' ${n.message}'),
                        if (compte > 1)
                          TextSpan(
                            text: ', $compte fois',
                            style: const TextStyle(
                              fontWeight: FontWeight.w800,
                              color: PaletteNouvelle.bleuNuit,
                            ),
                          ),
                      ],
                    ),
                    style: const TextStyle(fontSize: 14, height: 1.45),
                  ),
                  if (heure.isNotEmpty) ...[
                    const SizedBox(height: 3),
                    Text(
                      heure,
                      style: const TextStyle(
                        color: Colors.grey,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ],
              ),
            ),
            if (nonLue)
              Container(
                width: 9,
                height: 9,
                margin: const EdgeInsets.only(top: 6, left: 8),
                decoration: const BoxDecoration(
                  color: PaletteNouvelle.or,
                  shape: BoxShape.circle,
                ),
              ),
          ],
        ),
      ),
    );
  }
}
