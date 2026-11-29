// Page Paramètres reconstruite, 9 points, point 2, 28 nov. 2026.
// Trois onglets, vue unifiée 28 nov. 2026 : Apparence (thème,
// taille du texte, langue), Notifications (sons, sonnerie
// d'appel, son des messages, alertes par catégorie), Sécurité
// (sauvegarde et journal, déconnecter tous les appareils,
// double authentification pour les administrateurs,
// autorisations, supprimer son compte en dernier, séparé,
// en rouge).
// Sauvegarde reprend le Google Drive chiffré de l'ancienne
// version, avec export et import du journal personnel par fusion.
// Sons et notifications reprend la sonnerie d'appel et le son
// des messages avec écoute, choix gardés sur le téléphone.
// Déconnecter tous les appareils reprend la révocation serveur,
// l'appareil en main reste connecté. Autorisations : statuts
// seulement, renvoi vers les réglages, jamais une nouvelle
// demande.
import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../choix_sons.dart';
import '../i18n.dart';
import '../meditation_journal.dart';
import '../notif_settings.dart';
import '../print_doc.dart';
import '../push_notifications.dart';
import '../sauvegarde_app.dart';
import '../text_size.dart';
import 'grille.dart';
import 'palette.dart';
import 'reglage_theme.dart';
import 'reglages_appareil.dart';

class PageParametres extends StatefulWidget {
  const PageParametres({
    super.key,
    this.onSupprimerCompte,
    this.poussee = false,
  });
  final VoidCallback? onSupprimerCompte;

  /// Poussée depuis l'accueil admin : la page se donne son
  /// Scaffold et sa barre avec retour, sinon elle reste nue
  /// comme contenu d'onglet (coquille). Sans Scaffold, les
  /// ListTile (Ink) n'ont pas de Material et tout l'onglet
  /// devient une zone grise en production.
  final bool poussee;

  @override
  State<PageParametres> createState() => _PageParametresState();
}

class _PageParametresState extends State<PageParametres> {
  DateTime? _derniereSauvegarde;
  String? _compteDrive;
  var _sauvegardeEnCours = false;
  var _deconnexionEnCours = false;
  var _occupe2fa = false;
  Map<String, String> _autorisations = {};
  String? _url2fa;
  String? _secret2fa;

  bool get _estAdmin =>
      api.role == 'admin_general' || api.role == 'admin_etablissement';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    final sauvegarde = SauvegardeApp();
    final derniere = await sauvegarde.derniereSauvegarde();
    final compte = await sauvegarde.compteLie();
    final autorisations = await _lireAutorisations();
    if (!mounted) return;
    setState(() {
      _derniereSauvegarde = derniere;
      _compteDrive = compte;
      _autorisations = autorisations;
    });
  }

  Future<Map<String, String>> _lireAutorisations() async {
    if (kIsWeb) {
      return const {
        'Notifications': 'Réglages du navigateur',
        'Appareil photo': 'Réglages du navigateur',
        'Microphone': 'Réglages du navigateur',
      };
    }
    String libelle(PermissionStatus statut) {
      if (statut.isGranted) return 'Accordée';
      if (statut.isDenied) return 'Non accordée';
      if (statut.isPermanentlyDenied) return 'Refusée, voir réglages';
      if (statut.isRestricted) return 'Restreinte';
      return 'À vérifier';
    }

    try {
      final statuts = await Future.wait([
        Permission.notification.status,
        Permission.camera.status,
        Permission.microphone.status,
      ]);
      return {
        'Notifications': libelle(statuts[0]),
        'Appareil photo': libelle(statuts[1]),
        'Microphone': libelle(statuts[2]),
      };
    } catch (_) {
      return const {'Autorisations': 'À vérifier dans les réglages'};
    }
  }

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  String _dateCourte(DateTime d) =>
      '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  Future<void> _sauvegarderMaintenant() async {
    if (_sauvegardeEnCours) return;
    setState(() => _sauvegardeEnCours = true);
    final sauvegarde = SauvegardeApp(
      appliquerLangue: (langue) => _changerLangue(langue),
    );
    var compte = _compteDrive;
    compte ??= await sauvegarde.lierCompte();
    var ok = false;
    if (compte != null) ok = await sauvegarde.sauvegarderMaintenant();
    if (!mounted) return;
    setState(() => _sauvegardeEnCours = false);
    if (ok) {
      final derniere = await sauvegarde.derniereSauvegarde();
      if (mounted) setState(() => _derniereSauvegarde = derniere);
      _dire('Sauvegarde faite.');
    } else {
      _dire(
        compte == null
            ? 'Liez votre compte Google Drive pour sauvegarder.'
            : 'Sauvegarde impossible pour le moment.',
      );
    }
  }

  Future<void> _exporterJournal() async {
    try {
      final magasin = SpiritualJournalStore();
      await magasin.load();
      if (magasin.exportJson().isEmpty) {
        _dire('Journal vide, rien à exporter.');
        return;
      }
      await downloadBytesFile(
        'journal-personnel.json',
        utf8.encode(magasin.exportJson()),
        'application/json',
      );
      _dire('Journal exporté.');
    } catch (_) {
      _dire('Export impossible pour le moment.');
    }
  }

  Future<void> _importerJournal() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: ['json'],
        withData: true,
      );
      final octets = choix?.files.single.bytes;
      if (octets == null) return;
      final magasin = SpiritualJournalStore();
      await magasin.load();
      final ajoutees = magasin.importJson(utf8.decode(octets));
      await magasin.save();
      _dire(
        ajoutees == 0
            ? 'Aucune nouvelle entrée à importer.'
            : '$ajoutees entrée(s) importée(s).',
      );
    } catch (_) {
      _dire('Fichier illisible.');
    }
  }

  Future<void> _changerLangue(String langue) async {
    if (langue != 'fr' && langue != 'en') return;
    setCurrentLang(langue);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('lang', langue);
    } catch (_) {}
    if (mounted) setState(() {});
  }

  Future<void> _deconnecterTous() async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Déconnecter tous les appareils ?'),
        content: const Text(
          'Toutes les autres sessions se ferment. Cet appareil reste connecté.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Continuer'),
          ),
        ],
      ),
    );
    if (confirmer != true || !mounted) return;
    final confirmer2 = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Confirmer la déconnexion'),
        content: const Text(
          'Les autres appareils devront se reconnecter. Confirmer ?',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: Colors.red),
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Oui, tout déconnecter'),
          ),
        ],
      ),
    );
    if (confirmer2 != true || !mounted) return;
    setState(() => _deconnexionEnCours = true);
    try {
      await api.deconnecterTous();
      _dire('Les autres appareils sont déconnectés.');
    } catch (_) {
      _dire('Déconnexion impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _deconnexionEnCours = false);
    }
  }

  Future<void> _demanderSuppression() async {
    final continuer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Supprimer ton compte ?'),
        content: const Text(
          'Ton compte sera désactivé pendant 30 jours. Tu peux annuler la suppression pendant ce délai.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Continuer'),
          ),
        ],
      ),
    );
    if (continuer != true || !context.mounted) return;
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Confirmer la suppression'),
        content: const Text('Cette action désactive ton compte. Confirmer ?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: Colors.red),
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Oui, supprimer mon compte'),
          ),
        ],
      ),
    );
    if (confirmer == true) widget.onSupprimerCompte?.call();
  }

  Future<void> _activer2fa() async {
    if (_occupe2fa) return;
    setState(() => _occupe2fa = true);
    try {
      final data = await api.demanderActivation2fa();
      if (!mounted) return;
      setState(() {
        _url2fa = (data['otpauth_url'] ?? '').toString();
        _secret2fa = (data['secret'] ?? '').toString();
      });
    } catch (_) {
      _dire('Activation impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _occupe2fa = false);
    }
  }

  Future<void> _confirmer2fa(String code) async {
    if (code.trim().length != 6) {
      _dire('Le code a 6 chiffres.');
      return;
    }
    setState(() => _occupe2fa = true);
    try {
      await api.confirmerActivation2fa(code.trim());
      if (!mounted) return;
      setState(() {
        _url2fa = null;
        _secret2fa = null;
      });
      _dire('Double authentification activée.');
    } catch (_) {
      _dire('Code refusé. Vérifiez et réessayez.');
    } finally {
      if (mounted) setState(() => _occupe2fa = false);
    }
  }

  Future<void> _desactiver2fa(String code) async {
    if (code.trim().length != 6) {
      _dire('Le code a 6 chiffres.');
      return;
    }
    setState(() => _occupe2fa = true);
    try {
      await api.desactiver2fa(code.trim());
      _dire('Double authentification désactivée.');
    } catch (_) {
      _dire('Code refusé. Vérifiez et réessayez.');
    } finally {
      if (mounted) setState(() => _occupe2fa = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final derniere = _derniereSauvegarde;
    final contenu = DefaultTabController(
      length: 3,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (!widget.poussee)
            const Padding(
              padding: EdgeInsets.fromLTRB(
                Grille.margePage,
                Grille.margePage,
                Grille.margePage,
                8,
              ),
              child: Text(
                'Paramètres',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.w700,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
            ),
          const TabBar(
            labelColor: PaletteNouvelle.bleuNuit,
            unselectedLabelColor: Colors.black54,
            indicatorColor: PaletteNouvelle.or,
            tabs: [
              Tab(text: 'Apparence'),
              Tab(text: 'Notifications'),
              Tab(text: 'Sécurité'),
            ],
          ),
          Expanded(
            child: TabBarView(
              children: [
                _ongletApparence(),
                _ongletNotifications(),
                _ongletSecurite(derniere),
              ],
            ),
          ),
        ],
      ),
    );
    if (!widget.poussee) return contenu;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: const Text(
          'Paramètres',
          style: TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: contenu,
    );
  }

  Widget _ongletApparence() {
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
        const SectionTheme(),
        const SizedBox(height: Grille.section),
        const _TitreSection('Taille du texte'),
        const SizedBox(height: Grille.titreContenu),
        ListenableBuilder(
          listenable: textSize,
          builder: (context, _) => Wrap(
            spacing: Grille.tuile,
            children: [
              for (var i = 0; i < 3; i++)
                ChoiceChip(
                  label: Text(
                    ['Normale', 'Grande', 'Très grande'][i],
                  ),
                  selected: textSize.level == i,
                  onSelected: (_) => textSize.setLevel(i),
                ),
            ],
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Langue'),
        const SizedBox(height: Grille.titreContenu),
        Wrap(
          spacing: Grille.tuile,
          children: [
            ChoiceChip(
              label: const Text('Français'),
              selected: currentLang == 'fr',
              onSelected: (_) => _changerLangue('fr'),
            ),
            ChoiceChip(
              label: const Text('English'),
              selected: currentLang == 'en',
              onSelected: (_) => _changerLangue('en'),
            ),
          ],
        ),
        ],
      ),
    );
  }

  Widget _ongletNotifications() {
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
        const _TitreSection('Sons et notifications'),
        const SizedBox(height: Grille.titreContenu),
        ListenableBuilder(
          listenable: reglagesAppareil,
          builder: (context, _) => Card(
            color: Colors.white,
            margin: EdgeInsets.zero,
            child: Column(
              children: [
                SwitchListTile(
                  title: const Text('Son des notifications'),
                  subtitle: const Text('À l’arrivée d’un message'),
                  value: reglagesAppareil.sonNotifications,
                  onChanged: (v) async {
                    await reglagesAppareil.setSonNotifications(v);
                    await _recreerCanalNotifications();
                  },
                ),
                SwitchListTile(
                  title: const Text('Vibration'),
                  subtitle: const Text('Appels et notifications'),
                  value: reglagesAppareil.vibration,
                  onChanged: (v) async {
                    await reglagesAppareil.setVibration(v);
                    await _recreerCanalNotifications();
                  },
                ),
                SwitchListTile(
                  title: const Text('Sons dans l’application'),
                  subtitle: const Text('Touches et confirmations'),
                  value: reglagesAppareil.sonsApp,
                  onChanged: (v) => reglagesAppareil.setSonsApp(v),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: Grille.titreContenu),
        ListenableBuilder(
          listenable: choixSons,
          builder: (context, _) => Card(
            color: Colors.white,
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: DropdownButtonFormField<String>(
                          isExpanded: true,
                          value: choixSons.sonnerieId,
                          decoration: const InputDecoration(
                            labelText: 'Sonnerie d’appel',
                            border: OutlineInputBorder(),
                          ),
                          items: [
                            for (final v in variantesSonnerieAppel)
                              DropdownMenuItem(
                                value: v.id,
                                child: Text(v.libelle),
                              ),
                          ],
                          onChanged: (v) {
                            if (v != null) choixSons.choisirSonnerie(v);
                          },
                        ),
                      ),
                      const SizedBox(width: Grille.tuile),
                      OutlinedButton(
                        onPressed: () {
                          if (!reglagesAppareil.sonsApp) {
                            _dire('Sons dans l’application désactivés.');
                            return;
                          }
                          choixSons.ecouterSonnerie(choixSons.sonnerieId);
                        },
                        child: const Text('Écouter'),
                      ),
                    ],
                  ),
                  const SizedBox(height: Grille.tuile),
                  DropdownButtonFormField<String>(
                    isExpanded: true,
                    value: choixSons.messageId,
                    decoration: const InputDecoration(
                      labelText: 'Son des messages',
                      border: OutlineInputBorder(),
                    ),
                    items: [
                      for (final v in variantesSonMessage)
                        DropdownMenuItem(
                          value: v.id,
                          child: Text(v.libelle),
                        ),
                    ],
                    onChanged: (v) {
                      if (v != null) choixSons.choisirMessage(v);
                    },
                  ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: Grille.titreContenu),
        ListenableBuilder(
          listenable: notifSettings,
          builder: (context, _) => Column(
            children: [
              _AccordeonNotifications(
                titre: 'Finances et Cotisations',
                sousTitre: 'Paiement validé, refusé, rappel de cotisation',
                types: const [
                  'paiement_valide',
                  'paiement_refuse',
                  'cotisation_rappel',
                ],
              ),
              const SizedBox(height: Grille.titreContenu),
              _AccordeonNotifications(
                titre: 'Vie communautaire et Événements',
                sousTitre: 'CAMP & Retraite, ENSEIGNEMENT, ACTUALITÉ, Réunion',
                types: const [
                  'nouveau_camp',
                  'nouvel_enseignement',
                  'nouvelle_actualite',
                  'nouvelle_reunion',
                ],
              ),
              const SizedBox(height: Grille.titreContenu),
              _AccordeonNotifications(
                titre: 'Scolarité et Messages',
                sousTitre: 'Présence enfant, moyennes, messages, mur, appels',
                types: const [
                  'presence_enfant',
                  'moyenne',
                  'moyenne_enfant',
                  'nouveau_message',
                  'signalement_cloture',
                  'mur_commentaire',
                  'mur_mention',
                  'appel_entrant',
                ],
              ),
            ],
          ),
        ),
        ],
      ),
    );
  }

  Widget _ongletSecurite(DateTime? derniere) {
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
        const _TitreSection('Sauvegarde'),
        const SizedBox(height: Grille.titreContenu),
        Card(
          color: Colors.white,
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(Grille.carte),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  derniere == null
                      ? 'Aucune sauvegarde pour le moment.'
                      : 'Dernière sauvegarde : ${_dateCourte(derniere)}.',
                ),
                if (_compteDrive != null) ...[
                  const SizedBox(height: 4),
                  Text(
                    'Google Drive : $_compteDrive',
                    style: const TextStyle(color: Colors.black54),
                  ),
                ],
                const SizedBox(height: Grille.tuile),
                FilledButton.icon(
                  onPressed:
                      _sauvegardeEnCours ? null : _sauvegarderMaintenant,
                  icon: const Icon(Icons.backup_outlined, size: 18),
                  label: Text(
                    _sauvegardeEnCours
                        ? 'Sauvegarde…'
                        : 'Sauvegarder maintenant',
                  ),
                ),
                const SizedBox(height: Grille.tuile),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _exporterJournal,
                        icon: const Icon(Icons.file_download_outlined,
                            size: 18),
                        label: const Text('Exporter le journal'),
                      ),
                    ),
                    const SizedBox(width: Grille.tuile),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _importerJournal,
                        icon:
                            const Icon(Icons.file_upload_outlined, size: 18),
                        label: const Text('Importer le journal'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                const Text(
                  'L’import fusionne, sans doublon.',
                  style: TextStyle(color: Colors.black54, fontSize: 13),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Sécurité'),
        const SizedBox(height: Grille.titreContenu),
        Card(
          color: Colors.white,
          margin: EdgeInsets.zero,
          child: ListTile(
            leading: const Icon(Icons.devices_outlined,
                color: PaletteNouvelle.bleuNuit),
            title: const Text('Déconnecter tous les appareils'),
            subtitle: const Text(
              'Toutes les autres sessions se ferment. Cet appareil reste connecté.',
            ),
            trailing: _deconnexionEnCours
                ? const SizedBox(
                    width: 20,
                    height: 20,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Icon(Icons.chevron_right, color: Colors.grey),
            onTap: _deconnexionEnCours ? null : _deconnecterTous,
          ),
        ),
        if (_estAdmin) ...[
          const SizedBox(height: Grille.titreContenu),
          Card(
            color: Colors.white,
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: _Bloc2fa(
                url: _url2fa,
                secret: _secret2fa,
                occupe: _occupe2fa,
                onActiver: _activer2fa,
                onConfirmer: _confirmer2fa,
                onDesactiver: _desactiver2fa,
              ),
            ),
          ),
        ],
        const SizedBox(height: Grille.section),
        const _TitreSection('Autorisations'),
        const SizedBox(height: Grille.titreContenu),
        Card(
          color: Colors.white,
          margin: EdgeInsets.zero,
          child: Column(
            children: [
              for (final entree in _autorisations.entries)
                ListTile(
                  title: Text(entree.key),
                  subtitle: Text(entree.value),
                ),
              ListTile(
                leading: const Icon(Icons.settings_outlined,
                    color: PaletteNouvelle.bleuNuit),
                title: const Text('Ouvrir les réglages'),
                trailing:
                    const Icon(Icons.chevron_right, color: Colors.grey),
                onTap: () => openAppSettings(),
              ),
            ],
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Zone sensible'),
        const SizedBox(height: Grille.titreContenu),
        Card(
          color: Colors.white,
          margin: EdgeInsets.zero,
          child: ListTile(
            leading: const Icon(Icons.delete_outline, color: Colors.red),
            title: const Text(
              'Supprimer son compte',
              style: TextStyle(color: Colors.red),
            ),
            subtitle: const Text('Désactivation 30 jours, annulable'),
            onTap: _demanderSuppression,
          ),
        ),
        ],
      ),
    );
  }

}

/// Recrée le canal des notifications avec le son et la
/// vibration du moment, pour que le changement agisse tout de
/// suite sur Android. Sur le web et en tests, rien n'est fait.
Future<void> _recreerCanalNotifications() async {
  if (kIsWeb) return;
  await recreerCanalNotifications();
}

/// Un accordéon de catégories de notifications, maquette
/// Paramètres : titre, nombre, sous-titre, « Tout basculer »
/// et les interrupteurs du groupe. L'état ouvert reste local ;
/// « Tout basculer » active tout le groupe, ou le coupe quand
/// tout est déjà actif. La maquette regroupe « Signalement
/// traité & Mur » en une ligne, l'application garde un
/// interrupteur par vrai type pour ne perdre aucun réglage.
class _AccordeonNotifications extends StatefulWidget {
  const _AccordeonNotifications({
    required this.titre,
    required this.sousTitre,
    required this.types,
  });
  final String titre;
  final String sousTitre;
  final List<String> types;

  @override
  State<_AccordeonNotifications> createState() =>
      _AccordeonNotificationsState();
}

class _AccordeonNotificationsState extends State<_AccordeonNotifications> {
  var _ouvert = false;

  Future<void> _basculer() async {
    final cible = !widget.types.every((t) => notifSettings.enabled(t));
    for (final type in widget.types) {
      await notifSettings.setCategory(type, cible);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          InkWell(
            onTap: () => setState(() => _ouvert = !_ouvert),
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 8, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${widget.titre} (${widget.types.length})',
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                        Text(
                          widget.sousTitre,
                          style: const TextStyle(
                            fontSize: 12,
                            color: Colors.black54,
                          ),
                        ),
                      ],
                    ),
                  ),
                  TextButton(
                    onPressed: _basculer,
                    child: const Text('Tout basculer'),
                  ),
                  Icon(
                    _ouvert ? Icons.expand_less : Icons.expand_more,
                    color: Colors.grey,
                  ),
                ],
              ),
            ),
          ),
          if (_ouvert)
            for (final type in widget.types)
              SwitchListTile(
                title: Text(notifSettings.label(type)),
                value: notifSettings.enabled(type),
                onChanged: (v) => notifSettings.setCategory(type, v),
              ),
        ],
      ),
    );
  }
}

class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre);
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          titre,
          style: const TextStyle(
            color: PaletteNouvelle.bleuNuit,
            fontSize: 17,
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 6),
        Container(
          width: 28,
          height: 3,
          decoration: BoxDecoration(
            color: PaletteNouvelle.or,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      ],
    );
  }
}

/// Bloc double authentification, administrateurs seulement.
/// Activation : QR à scanner, puis code à 6 chiffres.
class _Bloc2fa extends StatefulWidget {
  const _Bloc2fa({
    required this.url,
    required this.secret,
    required this.occupe,
    required this.onActiver,
    required this.onConfirmer,
    required this.onDesactiver,
  });
  final String? url;
  final String? secret;
  final bool occupe;
  final VoidCallback onActiver;
  final ValueChanged<String> onConfirmer;
  final ValueChanged<String> onDesactiver;

  @override
  State<_Bloc2fa> createState() => _Bloc2faState();
}

class _Bloc2faState extends State<_Bloc2fa> {
  final _code = TextEditingController();

  @override
  void dispose() {
    _code.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final url = widget.url;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Double authentification',
          style: TextStyle(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 4),
        const Text(
          'Administrateurs seulement. Scannez le QR dans votre application d’authentification, puis entrez le code à 6 chiffres.',
          style: TextStyle(color: Colors.black54, fontSize: 13),
        ),
        const SizedBox(height: Grille.tuile),
        if (url != null && url.isNotEmpty) ...[
          Center(child: QrImageView(data: url, size: 180)),
          if (widget.secret != null && widget.secret!.isNotEmpty) ...[
            const SizedBox(height: 4),
            SelectableText(
              'Code secret : ${widget.secret}',
              style: const TextStyle(fontSize: 13),
            ),
          ],
          const SizedBox(height: Grille.tuile),
          TextField(
            controller: _code,
            keyboardType: TextInputType.number,
            maxLength: 6,
            decoration: const InputDecoration(
              labelText: 'Code à 6 chiffres',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: Grille.tuile),
          FilledButton(
            onPressed:
                widget.occupe ? null : () => widget.onConfirmer(_code.text),
            child: const Text('Confirmer l’activation'),
          ),
        ] else ...[
          Row(
            children: [
              Expanded(
                child: FilledButton(
                  onPressed: widget.occupe ? null : widget.onActiver,
                  child: const Text('Activer'),
                ),
              ),
              const SizedBox(width: Grille.tuile),
              Expanded(
                child: OutlinedButton(
                  onPressed: () {
                    showDialog<void>(
                      context: context,
                      builder: (ctx) => AlertDialog(
                        title: const Text('Désactiver la double authentification'),
                        content: TextField(
                          controller: _code,
                          keyboardType: TextInputType.number,
                          maxLength: 6,
                          decoration: const InputDecoration(
                            labelText: 'Code à 6 chiffres',
                            border: OutlineInputBorder(),
                          ),
                        ),
                        actions: [
                          TextButton(
                            onPressed: () => Navigator.pop(ctx),
                            child: const Text('Annuler'),
                          ),
                          FilledButton(
                            onPressed: () {
                              Navigator.pop(ctx);
                              widget.onDesactiver(_code.text);
                            },
                            child: const Text('Désactiver'),
                          ),
                        ],
                      ),
                    );
                  },
                  child: const Text('Désactiver'),
                ),
              ),
            ],
          ),
        ],
      ],
    );
  }
}
