// Page Paramètres, 1er déc. 2026, maquette mot pour mot,
// écran Paramètres de la maquette Espace structure,
// espacements resserrés à 24 px compris : en-tête avec
// badge CP, titre, pilule de rôle et bouton Assistant ;
// onglets en conteneur blanc, actif or #B47B17 ;
// Apparence avec 3 cartes de thème et aperçu CP, taille
// du texte en segment Petit, Normal, Grand, langue en
// lignes avec coche ; Notifications en 4 interrupteurs
// par catégories ; Sécurité avec sauvegarde, appareils,
// 2FA en interrupteur et zone sensible. Un seul or sur
// l'écran, #B47B17 en clair, or vif en sombre.
//
// Consigne d'Axel du 1er déc. 08 h 19 : construire selon
// la maquette, pas un trait de différence. Ce qui a
// disparu par rapport au code d'avant : sons et sonneries
// de notification, les types de notification au-delà des
// 4 interrupteurs de la maquette, sauvegarde Google Drive,
// export et import du journal, Autorisations, Supprimer
// son compte, la 2FA complète avec QR et code remplacée
// par l'interrupteur de la maquette. Vider le cache local
// reste, il est dans la maquette.
//
// Interrupteur 2FA : il est branché sur l'activation
// existante. L'activer appelle demanderActivation2fa,
// puis ouvre une feuille avec le QR et le code secret,
// la confirmation à 6 chiffres appelle
// confirmerActivation2fa ; le couper demande le code à
// 6 chiffres, puis appelle desactiver2fa. L'état de
// l'interrupteur est lu sur le serveur (route d'état,
// 3 déc. 2026) quand la session est connectée, avec la
// valeur gardée sur l'appareil ('2fa_actif') en repli
// quand le serveur ne répond pas. La 2FA ne concerne
// que les administrateurs, comme avant.
//
// La ligne Appareils reprend le texte de la maquette mot
// pour mot, valeurs d'exemple comprises (« iPhone ·
// Connexion active », « 1 actif ») : il n'y a pas de liste
// d'appareils derrière elle. La ligne Sauvegarde, elle,
// est branchée depuis le 5 déc. 2026 : elle déclenche une
// vraie sauvegarde et reflète sa dernière date. L'interrupteur « Nouvelle demande reçue » n'a
// pas de type serveur, il est gardé sur l'appareil
// ('notif_nouvelle_demande', éteint par défaut) et ne
// filtre rien pour l'instant.
//
// Taille du texte : la maquette dit Petit, Normal, Grand,
// le code avait Normale, Grande, Très grande. Les trois
// niveaux deviennent Petit 0,9, Normal 1,0 par défaut,
// Grand 1,2, voir lib/text_size.dart, avec migration
// des niveaux enregistrés.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';

import '../api.dart';
import '../bible_hors_ligne.dart';
import '../bible_sync.dart';
import '../export_donnees.dart';
import '../i18n.dart';
import '../notif_settings.dart';
import '../push_notifications.dart';
import '../rappel_creneau_priere.dart';
import '../sauvegarde_app.dart';
import '../text_size.dart';
import 'grille.dart';
import 'page_fusion_comptes.dart';
import 'palette.dart';
import 'reglage_theme.dart';
import 'smart.dart'
    show
        RetourEcrit,
        contrasteRenforce,
        grandesTouches,
        reglerContraste,
        reglerGrandesTouches;

/// Fond des pastilles, maquette (#EEF2F9 en clair,
/// #24384E en sombre).
Color _pastilleFond(BuildContext context) => CouleursTheme.pastille(context);

/// Rouge de la zone sensible, maquette (#DC2626).
const _rougeDanger = Color(0xFFDC2626);

Color _ligne(BuildContext context) => CouleursTheme.ligne(context);

Color _or(BuildContext context) => CouleursTheme.orIcone(context);

/// Piste de l'interrupteur actif, maquette : bleu nuit en
/// clair, or vif en sombre.
Color _pisteInterrupteur(BuildContext context) =>
    CouleursTheme.estSombre(context)
        ? PaletteNouvelle.or
        : PaletteNouvelle.bleuNuit;

/// Gris des titres de section de l'onglet Notifications,
/// maquette (#475569).
Color _grisTitre(BuildContext context) => CouleursTheme.estSombre(context)
    ? CouleursTheme.doux(context)
    : const Color(0xFF475569);

/// Boutons du lot Espace structure : action principale bleu nuit
/// à texte blanc, action secondaire or de la maquette à texte
/// blanc. Les états désactivés gardent leurs couleurs par défaut
/// (la résolution à null laisse la place au style par défaut) et
/// les styles explicites aux points d'appel (rouge) priment sur
/// ce thème local.
Theme _themeBoutonsLot(BuildContext context, Widget enfant) {
  WidgetStateProperty<Color?> couleur(Color couleur) =>
      WidgetStateProperty.resolveWith(
        (etats) => etats.contains(WidgetState.disabled) ? null : couleur,
      );
  return Theme(
    data: Theme.of(context).copyWith(
      filledButtonTheme: FilledButtonThemeData(
        style: ButtonStyle(
          backgroundColor: couleur(PaletteNouvelle.bleuNuit),
          foregroundColor: couleur(Colors.white),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: ButtonStyle(
          // Lot 4, diagnostic 10 déc. 2026 : or icône en
          // clair, 3,63 pour 1 sur blanc. Or du thème,
          // foncé en clair, 5,06 pour 1, vif en sombre.
          foregroundColor: couleur(CouleursTheme.orTexte(context)),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(CouleursTheme.orTexte(context)),
          side: WidgetStateProperty.resolveWith(
            (etats) => etats.contains(WidgetState.disabled)
                ? null
                : BorderSide(color: CouleursTheme.orTexte(context)),
          ),
        ),
      ),
    ),
    child: enfant,
  );
}

/// Onglets en pilules, maquette Paramètres : conteneur blanc
/// à bordure, rayon 16, padding 5 ; onglet rayon 999,
/// padding 9x4, hauteur 40 ; actif fond or à texte bleu nuit.
Widget _ongletsPilule(
  BuildContext context, {
  required List<Tab> onglets,
  TabController? controleur,
}) {
  return Container(
    decoration: BoxDecoration(
      color: CouleursTheme.carte(context),
      border: Border.all(color: _ligne(context)),
      borderRadius: BorderRadius.circular(16),
      boxShadow: const [
        BoxShadow(
          color: Color(0x0D0D1B3E),
          blurRadius: 3,
          offset: Offset(0, 1),
        ),
      ],
    ),
    padding: const EdgeInsets.all(5),
    child: SizedBox(
      height: 40,
      child: TabBar(
        controller: controleur,
        dividerColor: Colors.transparent,
        indicator: BoxDecoration(
          color: _or(context),
          borderRadius: BorderRadius.circular(999),
        ),
        indicatorSize: TabBarIndicatorSize.tab,
        labelColor: Colors.white,
        unselectedLabelColor: CouleursTheme.doux(context),
        labelStyle: const TextStyle(
          fontSize: 12.5,
          fontWeight: FontWeight.w700,
        ),
        unselectedLabelStyle: const TextStyle(
          fontSize: 12.5,
          fontWeight: FontWeight.w700,
        ),
        labelPadding: const EdgeInsets.symmetric(horizontal: 4, vertical: 9),
        tabs: onglets,
      ),
    ),
  );
}

class PageParametres extends StatefulWidget {
  const PageParametres({
    super.key,
    this.onSupprimerCompte,
    this.onCompteFusionne,
    this.poussee = false,
  });

  /// Gardé pour ne pas toucher coquille.dart, qui le passe.
  /// La maquette n'a pas de suppression de compte, le
  /// rappel n'est plus appelé par cet écran.
  final VoidCallback? onSupprimerCompte;

  /// Après une fusion de comptes, lot C comptes : recharge
  /// du profil du compte gardé par la racine.
  final Future<void> Function(BuildContext context)? onCompteFusionne;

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
  var _occupe2fa = false;
  var _viderCacheEnCours = false;

  /// État de l'interrupteur 2FA, gardé sur l'appareil :
  /// vrai après une activation confirmée ici, faux après
  /// une désactivation confirmée ici, faux au départ.
  var _actif2fa = false;

  /// Interrupteur « Nouvelle demande reçue », sans type
  /// serveur : gardé sur l'appareil, éteint par défaut.
  var _nouvelleDemande = false;

  /// Sauvegarde de l'application, 5 déc. 2026 : dernière
  /// sauvegarde faite sur cet appareil, null si aucune. La
  /// ligne Sécurité déclenche une vraie sauvegarde et reflète
  /// son état, au lieu du texte fixe de la maquette.
  var _sauvegardeEnCours = false;
  DateTime? _derniereSauvegarde;

  /// Lots 6 et 7, 11 déc. 2026 nuit : Bible hors ligne par
  /// version et export des données, section Mes données.
  var _bibleFrActive = false;
  var _bibleEnActive = false;
  var _exportEnCours = false;

  bool get _estAdmin =>
      api.role == 'admin_general' || api.role == 'admin_etablissement';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (!mounted) return;
      var actif2fa = prefs.getBool('2fa_actif') ?? false;
      final nouvelleDemande = prefs.getBool('notif_nouvelle_demande') ?? false;
      // Vrai état serveur quand la session est connectée,
      // 3 déc. 2026 : l'interrupteur local seul se
      // désynchronisait. Sans serveur, on garde la valeur
      // locale, sans bloquer l'écran.
      if (api.isConnected) {
        try {
          actif2fa = await api.etat2fa();
          await prefs.setBool('2fa_actif', actif2fa);
        } catch (_) {}
      }
      if (!mounted) return;
      final derniereSauvegarde = await sauvegardeApp.derniereSauvegarde();
      final bibleFr = await BibleHorsLigne.instance.estActive('fr');
      final bibleEn = await BibleHorsLigne.instance.estActive('en');
      if (!mounted) return;
      setState(() {
        _actif2fa = actif2fa;
        _nouvelleDemande = nouvelleDemande;
        _derniereSauvegarde = derniereSauvegarde;
        _bibleFrActive = bibleFr;
        _bibleEnActive = bibleEn;
      });
    } catch (_) {
      // Sans stockage local, les deux interrupteurs restent
      // éteints en mémoire.
    }
  }

  /// Sous-titre de la ligne Sauvegarde : état réel, dernière
  /// sauvegarde faite sur cet appareil, jamais le texte fixe
  /// de la maquette.
  String _sousTitreSauvegarde() {
    if (_sauvegardeEnCours) return tr('Sauvegarde en cours…');
    final derniere = _derniereSauvegarde;
    if (derniere == null) return tr('Aucune sauvegarde');
    final maintenant = DateTime.now();
    if (derniere.year == maintenant.year &&
        derniere.month == maintenant.month &&
        derniere.day == maintenant.day) {
      return tr("Dernière sauvegarde aujourd'hui");
    }
    return '${tr('Dernière sauvegarde')} ${_dateCourte(derniere)}';
  }

  /// Pastille de la ligne Sauvegarde : verte Active quand une
  /// sauvegarde existe, À configurer sinon, indicateur pendant
  /// la sauvegarde.
  Widget _finSauvegarde() {
    if (_sauvegardeEnCours) {
      return const SizedBox(
        width: 20,
        height: 20,
        child: CircularProgressIndicator(strokeWidth: 2),
      );
    }
    if (_derniereSauvegarde != null) {
      return _EtiquetteMaquette.verte(tr('Active'));
    }
    return _EtiquetteMaquette.or(tr('À configurer'));
  }

  /// Date courte, jour mois année en français, mois jour année
  /// en anglais.
  String _dateCourte(DateTime date) {
    if (isEn) return '${date.month}/${date.day}/${date.year}';
    return '${date.day}/${date.month}/${date.year}';
  }

  /// Sauvegarde immédiate depuis la ligne Sécurité : mot de
  /// passe d'abord, sans lui la sauvegarde refuse, puis compte
  /// Google, puis envoi. L'état se reflète dans la ligne.
  Future<void> _sauvegarderMaintenant() async {
    if (_sauvegardeEnCours) return;
    setState(() => _sauvegardeEnCours = true);
    try {
      if (!await sauvegardeApp.aUneCle()) {
        if (!await _definirMotDePasseSauvegarde()) return;
      }
      if (await sauvegardeApp.compteLie() == null) {
        if (await sauvegardeApp.lierCompte() == null) {
          _dire(tr('La liaison du compte Google n’a pas abouti.'));
          return;
        }
      }
      final ok = await sauvegardeApp.sauvegarderMaintenant();
      if (!mounted) return;
      if (ok) {
        _derniereSauvegarde = await sauvegardeApp.derniereSauvegarde();
        _dire(tr('Sauvegarde terminée.'));
      } else {
        _dire(
          tr('Sauvegarde impossible. Vérifiez votre connexion, puis réessayez.'),
        );
      }
    } catch (_) {
      _dire(
        tr('Sauvegarde impossible. Vérifiez votre connexion, puis réessayez.'),
      );
    } finally {
      if (mounted) setState(() => _sauvegardeEnCours = false);
    }
  }

  /// Mot de passe de sauvegarde, 8 caractères minimum : sans
  /// lui, aucune restauration sur un autre téléphone. Vrai
  /// quand le mot de passe est enregistré.
  Future<bool> _definirMotDePasseSauvegarde() async {
    final controleur = TextEditingController();
    final defini = await showDialog<bool>(
      context: context,
      builder: (ctx) => _themeBoutonsLot(
        ctx,
        AlertDialog(
          title: Text(tr('Mot de passe de sauvegarde')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                tr('8 caractères minimum. Sans lui, aucune restauration sur un autre téléphone.'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: controleur,
                obscureText: true,
                decoration: InputDecoration(
                  labelText: tr('Mot de passe de sauvegarde'),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Définir le mot de passe')),
            ),
          ],
        ),
      ),
    );
    final motDePasse = controleur.text;
    controleur.dispose();
    if (defini != true || !mounted) return false;
    if (motDePasse.length < SauvegardeApp.longueurMinMotDePasse) {
      _dire(tr('Mot de passe trop court, 8 caractères minimum.'));
      return false;
    }
    final ok = await sauvegardeApp.definirMotDePasse(motDePasse);
    if (ok) {
      _dire(tr('Mot de passe enregistré.'));
      return true;
    }
    _dire(tr('Mot de passe impossible à enregistrer. Réessayez.'));
    return false;
  }

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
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

  /// Un groupe d'interrupteurs de la maquette vaut vrai
  /// quand tous ses types sont actifs.
  bool _groupeActif(List<String> types) =>
      types.every((t) => notifSettings.enabled(t));

  Future<void> _basculerGroupe(List<String> types, bool valeur) async {
    for (final type in types) {
      await notifSettings.setCategory(type, valeur);
    }
    // Lot 9 : la prière suit les rappels locaux de la chaîne.
    if (types.contains('chaine_priere')) {
      await definirRappelCreneauActif(valeur);
    }
    await PushNotifications.instance.syncCategories();
  }

  Future<void> _changerHeuresCalmes({
    bool? actives,
    int? debut,
    int? fin,
  }) async {
    await notifSettings.setHeuresCalmes(
      actives: actives ?? notifSettings.heuresCalmesActives,
      debut: debut ?? notifSettings.heuresCalmesDebut,
      fin: fin ?? notifSettings.heuresCalmesFin,
    );
    await PushNotifications.instance.syncCategories();
  }

  Future<void> _changerNouvelleDemande(bool valeur) async {
    setState(() => _nouvelleDemande = valeur);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('notif_nouvelle_demande', valeur);
    } catch (_) {
      // L'application continue avec le réglage en mémoire.
    }
  }

  /// Interrupteur 2FA de la maquette, administrateurs
  /// seulement. L'activer demande le QR au serveur, puis
  /// ouvre la feuille QR et code à 6 chiffres ; le couper
  /// demande le code, puis désactive.
  Future<void> _basculer2fa(bool activer) async {
    if (_occupe2fa) return;
    if (activer) {
      await _activer2fa();
    } else {
      await _demanderDesactivation2fa();
    }
  }

  Future<void> _activer2fa() async {
    setState(() => _occupe2fa = true);
    Map<String, dynamic> data;
    try {
      data = await api.demanderActivation2fa();
    } catch (_) {
      _dire(tr('Activation impossible pour le moment.'));
      if (mounted) setState(() => _occupe2fa = false);
      return;
    }
    if (!mounted) return;
    // Déjà active côté serveur : l'interrupteur local était
    // faux, on le remet à vrai sans rouvrir la feuille, le
    // serveur n'a rien régénéré.
    if (data['deja_active'] == true) {
      try {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setBool('2fa_actif', true);
      } catch (_) {}
      setState(() {
        _actif2fa = true;
        _occupe2fa = false;
      });
      _dire(tr('Double authentification déjà activée.'));
      return;
    }
    final url = (data['otpauth_url'] ?? '').toString();
    final secret = (data['secret'] ?? '').toString();
    await showDialog<void>(
      context: context,
      builder: (ctx) => _themeBoutonsLot(
        ctx,
        _DialogueActivation2fa(
          url: url,
          secret: secret,
          onConfirmer: _confirmer2fa,
        ),
      ),
    );
    if (mounted) setState(() => _occupe2fa = false);
  }

  /// Confirmation de l'activation par le code à 6 chiffres.
  /// Vrai quand le serveur confirme, l'interrupteur passe
  /// alors à vrai et le reste jusqu'à désactivation. Le
  /// message du serveur est montré tel quel (« Code invalide
  /// ou expiré ») au lieu du générique, pour qu'un mauvais
  /// code ne ressemble pas à une panne.
  Future<bool> _confirmer2fa(String code) async {
    if (code.trim().length != 6) {
      _dire(tr('Le code a 6 chiffres.'));
      return false;
    }
    try {
      await api.confirmerActivation2fa(code.trim());
    } on ApiException catch (e) {
      _dire(e.message);
      return false;
    } catch (_) {
      _dire(tr('Code refusé. Vérifiez et réessayez.'));
      return false;
    }
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('2fa_actif', true);
    } catch (_) {}
    if (mounted) setState(() => _actif2fa = true);
    _dire(tr('Double authentification activée.'));
    return true;
  }

  Future<void> _demanderDesactivation2fa() async {
    final code = await showDialog<String>(
      context: context,
      builder: (ctx) => _themeBoutonsLot(
        ctx,
        _DialogueCode2fa(
          titre: tr('Désactiver la double authentification'),
        ),
      ),
    );
    if (code == null || code.trim().length != 6 || !mounted) return;
    setState(() => _occupe2fa = true);
    try {
      await api.desactiver2fa(code.trim());
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('2fa_actif', false);
      if (mounted) setState(() => _actif2fa = false);
      _dire(tr('Double authentification désactivée.'));
    } catch (_) {
      _dire(tr('Code refusé. Vérifiez et réessayez.'));
    } finally {
      if (mounted) setState(() => _occupe2fa = false);
    }
  }

  /// Vider le cache local, maquette : efface les contenus
  /// publics gardés sur l'appareil et le cache d'images.
  /// Le compte, les réglages et le journal personnel ne sont
  /// jamais touchés ; les contenus se rechargent à la
  /// prochaine ouverture.
  Future<void> _viderCacheLocal() async {
    if (_viderCacheEnCours) return;
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => _themeBoutonsLot(
          ctx,
          AlertDialog(
            title: Text(tr('Vider le cache local ?')),
            content: Text(
              tr('Les contenus publics gardés sur cet appareil sont effacés et rechargés à la prochaine ouverture. Vos réglages, votre journal et votre compte ne sont pas touchés.'),
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                style: FilledButton.styleFrom(backgroundColor: Colors.red),
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(tr('Vider le cache')),
              ),
            ],
          )),
    );
    if (confirmer != true || !mounted) return;
    setState(() => _viderCacheEnCours = true);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove('nouveau_evenements_cache_json');
      await prefs.remove('nouveau_etablissements_cache_json');
      await prefs.remove('actualites_cache_json');
      await prefs.remove('actualites_etag');
      await prefs.remove('version_config_json');
      await prefs.remove('version_config_etag');
      PaintingBinding.instance.imageCache.clear();
      _dire(tr('Cache local vidé.'));
    } catch (_) {
      _dire(tr('Impossible de vider le cache pour le moment.'));
    } finally {
      if (mounted) setState(() => _viderCacheEnCours = false);
    }
  }

  String _sousTitreSync(EtatSyncCompte etat) => switch (etat) {
        EtatSyncCompte.aJour => tr('À jour'),
        EtatSyncCompte.enAttente => tr('En attente de connexion'),
        EtatSyncCompte.synchronisation => tr('Synchronisation en cours…'),
        EtatSyncCompte.erreur =>
          tr('Échec, vos données restent sur cet appareil'),
      };

  Future<void> _basculerBibleHorsLigne(String lang, bool activer) async {
    if (!activer) {
      final confirme = await showDialog<bool>(
        context: context,
        builder: (context) => AlertDialog(
          title: Text(tr('Désactiver cette version hors ligne ?')),
          content: Text(tr(
              'La marque locale est retirée. Le texte reste dans l’application et la lecture sans connexion reste possible.')),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context, false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.pop(context, true),
              child: Text(tr('Désactiver')),
            ),
          ],
        ),
      );
      if (confirme != true) return;
      await BibleHorsLigne.instance.desactiver(lang);
    } else {
      final ok = await BibleHorsLigne.instance.activer(lang);
      if (!ok) {
        _dire(tr('Version Bible indisponible sur cet appareil.'));
        return;
      }
    }
    if (!mounted) return;
    setState(() {
      if (lang == 'fr') {
        _bibleFrActive = activer;
      } else {
        _bibleEnActive = activer;
      }
    });
  }

  Future<void> _exporterDonnees() async {
    if (_exportEnCours) return;
    if (!api.isConnected) {
      _dire(tr('Connectez-vous pour exporter vos données.'));
      return;
    }
    setState(() => _exportEnCours = true);
    try {
      await partagerExportDonnees();
    } catch (_) {
      _dire(tr('Export impossible. Vérifiez votre connexion, puis réessayez.'));
    } finally {
      if (mounted) setState(() => _exportEnCours = false);
    }
  }

  Widget _ligneBibleHorsLigne(String lang, bool active) {
    final taille = tailleBibleLisible(
      taillesBibleParLangue[lang] ?? 0,
      anglais: currentLang == 'en',
    );
    return _LigneSecurite(
      icone: Icons.menu_book_outlined,
      titre: tr(lang == 'fr'
          ? 'Bible hors ligne, Louis Segond 1910'
          : 'Bible hors ligne, King James'),
      sousTitre:
          '${tr('Texte déjà dans l’application, aucun téléchargement')} · $taille · ${active ? tr('Prête hors ligne') : tr('Non activée sur cet appareil')}',
      fin: _InterrupteurMaquette(
        valeur: active,
        onChanger: (v) => _basculerBibleHorsLigne(lang, v),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final contenu = _themeBoutonsLot(
      context,
      DefaultTabController(
        length: 3,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(
                  Grille.margePage, 12, Grille.margePage, 0),
              child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(tr('Paramètres'),
                      style: TextStyle(
                          fontSize: 24,
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.encre(context)))),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(
                Grille.margePage,
                12,
                Grille.margePage,
                0,
              ),
              child: _ongletsPilule(
                context,
                onglets: [
                  Tab(text: tr('Apparence')),
                  Tab(text: tr('Notifications')),
                  Tab(text: tr('Sécurité')),
                ],
              ),
            ),
            Expanded(
              child: TabBarView(
                children: [
                  _ongletApparence(),
                  _ongletNotifications(),
                  _ongletSecurite(),
                ],
              ),
            ),
          ],
        ),
      ),
    );
    if (!widget.poussee) return contenu;
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 1,
        title: Row(
          children: [
            Container(
              width: 36,
              height: 36,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                shape: BoxShape.circle,
                border: Border.all(
                  color: const Color(0xFFD4A11E),
                  width: 1.5,
                ),
              ),
              child: const Text(
                'CP',
                style: TextStyle(
                  fontFamily: 'Cinzel',
                  fontSize: 12.5,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFFE5C158),
                ),
              ),
            ),
            const SizedBox(width: 8),
            // Lot 7, diagnostic 10 déc. 2026 : monogramme, titre
            // et pilule rôle, 259 px pour 256 px à 320 px. Le
            // titre tronque avec ellipsis.
            Flexible(
              child: Text(
                tr('Paramètres'),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  fontSize: 15.7,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            const SizedBox(width: 10),
            _PiluleRole(admin: _estAdmin),
          ],
        ),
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
          const _TitreSection('Thème', premier: true),
          const SectionTheme(),
          _TitreSection(tr('Taille du texte')),
          _CarteMaquette(
            padding: const EdgeInsets.all(14),
            child: ListenableBuilder(
              listenable: textSize,
              builder: (context, _) => _SegmentTaille(
                niveau: textSize.level,
                onChoisir: (niveau) => textSize.setLevel(niveau),
              ),
            ),
          ),
          _TitreSection(tr('Accessibilité')),
          _CarteMaquette(
            child: Column(
              children: [
                ValueListenableBuilder<bool>(
                  valueListenable: contrasteRenforce,
                  builder: (context, valeur, _) => SwitchListTile(
                    title: Text(tr('Contraste renforcé')),
                    subtitle: Text(tr('Textes et bordures plus nets')),
                    value: valeur,
                    onChanged: reglerContraste,
                    activeColor: PaletteNouvelle.bleu,
                  ),
                ),
                Divider(height: 1, color: _ligne(context)),
                ValueListenableBuilder<bool>(
                  valueListenable: grandesTouches,
                  builder: (context, valeur, _) => SwitchListTile(
                    title: Text(tr('Grandes touches')),
                    subtitle: Text(tr('Boutons et navigation plus grands')),
                    value: valeur,
                    onChanged: reglerGrandesTouches,
                    activeColor: PaletteNouvelle.bleu,
                  ),
                ),
              ],
            ),
          ),
          _TitreSection(tr('Langue')),
          _CarteMaquette(
            child: Column(
              children: [
                _LigneLangue(
                  titre: tr('Français'),
                  sousTitre: tr('Côte d’Ivoire'),
                  actif: currentLang == 'fr',
                  onTap: () => _changerLangue('fr'),
                ),
                Divider(height: 1, color: _ligne(context)),
                _LigneLangue(
                  titre: tr('English'),
                  actif: currentLang == 'en',
                  onTap: () => _changerLangue('en'),
                ),
              ],
            ),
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
          _TitreSection(
            tr('Vie spirituelle & Programmes'),
            premier: true,
            gris: true,
          ),
          ListenableBuilder(
            listenable: notifSettings,
            builder: (context, _) => _CarteMaquette(
              child: Column(
                children: [
                  _LigneInterrupteurMaquette(
                    titre: tr('Annonces et actualités'),
                    valeur: _groupeActif(const ['nouvelle_actualite']),
                    onChanger: (v) => _basculerGroupe(
                      const ['nouvelle_actualite'],
                      v,
                    ),
                  ),
                  Divider(height: 1, color: _ligne(context)),
                  Divider(height: 1, color: _ligne(context)),
                  _LigneInterrupteurMaquette(
                    titre: tr('Chaîne de prière'),
                    valeur: _groupeActif(const ['chaine_priere']),
                    onChanger: (v) =>
                        _basculerGroupe(const ['chaine_priere'], v),
                  ),
                  Divider(height: 1, color: _ligne(context)),
                  _LigneInterrupteurMaquette(
                    titre: tr('Camps et retraites'),
                    valeur: _groupeActif(const ['nouveau_camp']),
                    onChanger: (v) =>
                        _basculerGroupe(const ['nouveau_camp'], v),
                  ),
                  Divider(height: 1, color: _ligne(context)),
                  _LigneInterrupteurMaquette(
                    titre: tr("Rappels d'événements et veillées"),
                    valeur: _groupeActif(const ['nouvelle_reunion']),
                    onChanger: (v) =>
                        _basculerGroupe(const ['nouvelle_reunion'], v),
                  ),
                ],
              ),
            ),
          ),
          _TitreSection(tr('Trésorerie & Cotisations'), gris: true),
          ListenableBuilder(
            listenable: notifSettings,
            builder: (context, _) => _CarteMaquette(
              child: Column(
                children: [
                  _LigneInterrupteurMaquette(
                    titre: tr('Paiement validé ou refusé'),
                    valeur: _groupeActif(
                      const ['paiement_valide', 'paiement_refuse'],
                    ),
                    onChanger: (v) => _basculerGroupe(
                      const ['paiement_valide', 'paiement_refuse'],
                      v,
                    ),
                  ),
                  Divider(height: 1, color: _ligne(context)),
                  _LigneInterrupteurMaquette(
                    titre: tr('Rappel de cotisation'),
                    valeur: _groupeActif(const ['cotisation_rappel']),
                    onChanger: (v) =>
                        _basculerGroupe(const ['cotisation_rappel'], v),
                  ),
                ],
              ),
            ),
          ),
          _TitreSection(tr('Heures calmes'), gris: true),
          ListenableBuilder(
            listenable: notifSettings,
            builder: (context, _) => _CarteMaquette(
              child: Column(
                children: [
                  _LigneInterrupteurMaquette(
                    titre: tr('Ne pas déranger la nuit'),
                    valeur: notifSettings.heuresCalmesActives,
                    onChanger: (v) => _changerHeuresCalmes(actives: v),
                  ),
                  if (notifSettings.heuresCalmesActives) ...[
                    Divider(height: 1, color: _ligne(context)),
                    Padding(
                      padding: const EdgeInsets.fromLTRB(14, 8, 14, 8),
                      child: Wrap(
                        crossAxisAlignment: WrapCrossAlignment.center,
                        spacing: 8,
                        children: [
                          Text(
                            tr('De'),
                            style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          DropdownButton<int>(
                            value: notifSettings.heuresCalmesDebut,
                            items: [
                              for (var h = 0; h < 24; h++)
                                DropdownMenuItem(
                                  value: h,
                                  child:
                                      Text('${h.toString().padLeft(2, '0')} h'),
                                ),
                            ],
                            onChanged: (h) {
                              if (h != null) {
                                _changerHeuresCalmes(debut: h);
                              }
                            },
                          ),
                          Text(
                            tr('à'),
                            style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          DropdownButton<int>(
                            value: notifSettings.heuresCalmesFin,
                            items: [
                              for (var h = 0; h < 24; h++)
                                DropdownMenuItem(
                                  value: h,
                                  child:
                                      Text('${h.toString().padLeft(2, '0')} h'),
                                ),
                            ],
                            onChanged: (h) {
                              if (h != null) {
                                _changerHeuresCalmes(fin: h);
                              }
                            },
                          ),
                        ],
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.fromLTRB(14, 0, 14, 12),
                      child: Text(
                        tr('Pendant ces heures, aucune notification poussée, sauf un appel. La cloche garde tout.'),
                        style: TextStyle(
                          color: CouleursTheme.doux(context),
                          fontSize: 13,
                          height: 1.4,
                        ),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
          _TitreSection(tr('Administration & Démarches'), gris: true),
          _CarteMaquette(
            child: _LigneInterrupteurMaquette(
              titre: tr('Nouvelle demande reçue'),
              valeur: _nouvelleDemande,
              onChanger: _changerNouvelleDemande,
            ),
          ),
        ],
      ),
    );
  }

  /// Ajout ou changement d'e-mail, lot C comptes, 12 déc.
  /// 2026 : code de vérification à la nouvelle adresse,
  /// comme au Profil. Un ancien compte sans e-mail l'ajoute
  /// ici au lieu de créer un second compte.
  Future<void> _ajouterEmail() async {
    final email = TextEditingController();
    final code = TextEditingController();
    var etape = 1;
    var occupe = false;
    String? message;
    await showDialog<void>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setDialog) => AlertDialog(
          title: Text(tr('E-mail du compte')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  etape == 1
                      ? tr(
                          'Saisissez votre e-mail. Un code de vérification y sera envoyé.')
                      : tr('Saisissez le code reçu par e-mail.'),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: email,
                  keyboardType: TextInputType.emailAddress,
                  autofillHints: const [AutofillHints.email],
                  enabled: etape == 1 && !occupe,
                  decoration: InputDecoration(
                    labelText: tr('E-mail'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                if (etape == 2) ...[
                  const SizedBox(height: 12),
                  TextField(
                    controller: code,
                    keyboardType: TextInputType.number,
                    maxLength: 6,
                    decoration: InputDecoration(
                      labelText: tr('Code à 6 chiffres'),
                      border: const OutlineInputBorder(),
                    ),
                  ),
                ],
                if (message != null) ...[
                  const SizedBox(height: 8),
                  Text(message!),
                ],
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: occupe ? null : () => Navigator.pop(ctx),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: occupe
                  ? null
                  : () async {
                      setDialog(() {
                        occupe = true;
                        message = null;
                      });
                      if (etape == 1) {
                        final ok = await api
                            .demanderChangementEmail(email.text.trim());
                        setDialog(() {
                          occupe = false;
                          if (ok) {
                            etape = 2;
                          } else {
                            message = tr(
                                'Envoi impossible. Vérifiez l’e-mail, il est peut-être déjà associé à un autre compte.');
                          }
                        });
                      } else {
                        final ok = await api.confirmerChangementEmail(
                          email.text.trim(),
                          code.text.trim(),
                        );
                        if (!ctx.mounted) return;
                        if (ok) {
                          Navigator.pop(ctx);
                          if (mounted) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(
                                content:
                                    Text(tr('E-mail ajouté à votre compte.')),
                              ),
                            );
                          }
                        } else {
                          setDialog(() {
                            occupe = false;
                            message = tr('Code invalide ou expiré.');
                          });
                        }
                      }
                    },
              child: Text(
                occupe
                    ? tr('En cours…')
                    : (etape == 1 ? tr('Envoyer le code') : tr('Confirmer')),
              ),
            ),
          ],
        ),
      ),
    );
    email.dispose();
    code.dispose();
  }

  Widget _ongletSecurite() {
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
          _CarteMaquette(
            child: Column(
              children: [
                _LigneSecurite(
                  icone: Icons.shield_outlined,
                  titre: tr('Sauvegarde des données'),
                  sousTitre: _sousTitreSauvegarde(),
                  fin: _finSauvegarde(),
                  onTap: _sauvegardeEnCours ? null : _sauvegarderMaintenant,
                ),
                Divider(height: 1, color: _ligne(context)),
                _LigneSecurite(
                  icone: Icons.phone_iphone_outlined,
                  titre: tr('Appareils connectés'),
                  sousTitre: tr('iPhone · Connexion active'),
                  fin: _EtiquetteMaquette.or(tr('1 actif')),
                ),
                if (_estAdmin) ...[
                  Divider(height: 1, color: _ligne(context)),
                  _LigneSecurite(
                    icone: Icons.lock_outlined,
                    titre: tr('Double authentification (2FA)'),
                    sousTitre: tr('Protection renforcée du compte'),
                    fin: _InterrupteurMaquette(
                      valeur: _actif2fa,
                      onChanger: _occupe2fa ? null : _basculer2fa,
                    ),
                  ),
                ],
              ],
            ),
          ),
          _TitreSection(tr('Mon compte')),
          _CarteMaquette(
            child: Column(
              children: [
                _LigneSecurite(
                  icone: Icons.alternate_email_outlined,
                  titre: tr('E-mail du compte'),
                  sousTitre:
                      tr('Ajouter ou changer, code de vérification envoyé'),
                  fin: const Icon(Icons.chevron_right),
                  onTap: _ajouterEmail,
                ),
                Divider(height: 1, color: _ligne(context)),
                _LigneSecurite(
                  icone: Icons.merge_outlined,
                  titre: tr('Fusionner mes comptes'),
                  sousTitre: tr('Ancien compte sans e-mail, réuni à ce compte'),
                  fin: const Icon(Icons.chevron_right),
                  onTap: () => Navigator.of(context).push(
                    MaterialPageRoute<void>(
                      builder: (_) => PageFusionComptes(
                        onTermine: widget.onCompteFusionne,
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
          _TitreSection(tr('Mes données')),
          _CarteMaquette(
            child: Column(
              children: [
                ValueListenableBuilder<EtatSyncCompte>(
                  valueListenable: BibleSync.instance.etat,
                  builder: (context, etat, _) => _LigneSecurite(
                    icone: Icons.sync_outlined,
                    titre: tr('Synchronisation du compte'),
                    sousTitre:
                        '${tr('Favoris, plan de lecture et dernier chapitre, tous appareils')} · ${_sousTitreSync(etat)}',
                    fin: etat == EtatSyncCompte.erreur ||
                            etat == EtatSyncCompte.enAttente
                        ? TextButton(
                            onPressed: () => BibleSync.instance.reessayer(),
                            child: Text(tr('Réessayer')),
                          )
                        : const SizedBox.shrink(),
                  ),
                ),
                Divider(height: 1, color: _ligne(context)),
                _ligneBibleHorsLigne('fr', _bibleFrActive),
                Divider(height: 1, color: _ligne(context)),
                _ligneBibleHorsLigne('en', _bibleEnActive),
                Divider(height: 1, color: _ligne(context)),
                _LigneSecurite(
                  icone: Icons.download_outlined,
                  titre: tr('Exporter mes données'),
                  sousTitre: _exportEnCours
                      ? tr('Export en cours…')
                      : tr(
                          'Un seul fichier, profil, carte, cotisations, inscriptions, notes, favoris et progression'),
                  fin: const Icon(Icons.chevron_right),
                  onTap: _exportEnCours ? null : _exporterDonnees,
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          _CarteMaquette(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Zone sensible'),
                  style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: _rougeDanger,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr("Réinitialiser le cache local de l'application sur cet appareil."),
                  style: TextStyle(
                    color: CouleursTheme.doux(context),
                    fontSize: 14.4,
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton(
                    onPressed: _viderCacheEnCours ? null : _viderCacheLocal,
                    style: OutlinedButton.styleFrom(
                      foregroundColor: _rougeDanger,
                      side: const BorderSide(color: Color(0xFFEEC5C2)),
                    ),
                    child: Text(
                      _viderCacheEnCours
                          ? tr('Cache en cours de vidage…')
                          : tr('Vider le cache local'),
                    ),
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

/// Titre de section, maquette : 12,8 px, majuscules,
/// souligné or de 26 px. Bande de 24 px, premier titre 2 px
/// en haut, comme le resserrement de la maquette.
class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre, {this.gris = false, this.premier = false});
  final String titre;
  final bool gris;
  final bool premier;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(
        top: premier ? 2 : 12,
        bottom: 6,
        left: 2,
        right: 2,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            titre.toUpperCase(),
            style: TextStyle(
              color: gris ? _grisTitre(context) : CouleursTheme.encre(context),
              fontSize: 12.8,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.9,
            ),
          ),
          const SizedBox(height: 6),
          Container(
            width: 26,
            height: 3,
            decoration: BoxDecoration(
              color: _or(context),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
        ],
      ),
    );
  }
}

/// Carte blanche de la maquette : rayon 16, bordure, ombre
/// légère. En sombre, carte sombre de la palette design.
class _CarteMaquette extends StatelessWidget {
  const _CarteMaquette({required this.child, this.padding});
  final Widget child;
  final EdgeInsetsGeometry? padding;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: CouleursTheme.carte(context),
      borderRadius: BorderRadius.circular(16),
      clipBehavior: Clip.antiAlias,
      child: Container(
        decoration: BoxDecoration(
          border: Border.all(color: _ligne(context)),
          borderRadius: BorderRadius.circular(16),
        ),
        padding: padding,
        child: child,
      ),
    );
  }
}

/// Interrupteur de la maquette : 46x26, piste bleu nuit en
/// clair, or vif en sombre, pastille blanche.
class _InterrupteurMaquette extends StatelessWidget {
  const _InterrupteurMaquette({
    required this.valeur,
    required this.onChanger,
  });
  final bool valeur;
  final ValueChanged<bool>? onChanger;

  @override
  Widget build(BuildContext context) {
    return Switch(
      value: valeur,
      onChanged: onChanger,
      activeColor: CouleursTheme.estSombre(context)
          ? PaletteNouvelle.bleuNuit
          : Colors.white,
      activeTrackColor: _pisteInterrupteur(context),
      inactiveThumbColor: Colors.white,
      inactiveTrackColor: CouleursTheme.estSombre(context)
          ? PaletteNouvelle.ligneSombre
          : const Color(0xFFCBD5E1),
    );
  }
}

/// Ligne d'interrupteur de l'onglet Notifications, maquette :
/// titre seul, interrupteur à droite.
class _LigneInterrupteurMaquette extends StatelessWidget {
  const _LigneInterrupteurMaquette({
    required this.titre,
    required this.valeur,
    required this.onChanger,
  });
  final String titre;
  final bool valeur;
  final ValueChanged<bool> onChanger;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(14, 11, 14, 11),
      child: Row(
        children: [
          Expanded(
            child: Text(
              titre,
              style: TextStyle(
                fontSize: 14.7,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
          _InterrupteurMaquette(valeur: valeur, onChanger: onChanger),
        ],
      ),
    );
  }
}

/// Ligne de l'onglet Sécurité, maquette : pastille, titre,
/// sous-titre, étiquette ou interrupteur à droite.
class _LigneSecurite extends StatelessWidget {
  const _LigneSecurite({
    required this.icone,
    required this.titre,
    required this.sousTitre,
    required this.fin,
    this.onTap,
  });
  final IconData icone;
  final String titre;
  final String sousTitre;
  final Widget fin;

  /// Action au toucher, null pour une ligne fixe.
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final contenu = Padding(
      padding: const EdgeInsets.fromLTRB(14, 11, 14, 11),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: _pastilleFond(context),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: _ligne(context)),
            ),
            child: Icon(icone, size: 18, color: _or(context)),
          ),
          const SizedBox(width: 11),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  titre,
                  style: TextStyle(
                    fontSize: 14.7,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                Text(
                  sousTitre,
                  style: TextStyle(
                    fontSize: 12.5,
                    color: CouleursTheme.doux(context),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          fin,
        ],
      ),
    );
    if (onTap == null) return contenu;
    return InkWell(onTap: onTap, child: contenu);
  }
}

/// Étiquette de la maquette : verte pour Active, or pour
/// 1 actif, 11,8 px, rayon 7.
class _EtiquetteMaquette extends StatelessWidget {
  const _EtiquetteMaquette.verte(this.texte)
      : couleurFond = const Color(0xFFCCFBF1),
        couleurTexte = const Color(0xFF0F766E);
  const _EtiquetteMaquette.or(this.texte)
      : couleurFond = const Color(0xFFFEF9E0),
        couleurTexte = null;
  final String texte;
  final Color couleurFond;

  /// Couleur du texte, null pour l'étiquette or : résolue
  /// dans build, or du thème, calibration des thèmes.
  final Color? couleurTexte;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
      decoration: BoxDecoration(
        color: couleurFond,
        borderRadius: BorderRadius.circular(7),
      ),
      child: Text(
        texte,
        style: TextStyle(
          fontSize: 11.8,
          fontWeight: FontWeight.w800,
          // Lot 4, diagnostic 10 déc. 2026 : or icône sur
          // fond jaune pâle fixe, 1,5 pour 1 en sombre et
          // 3,4 pour 1 en clair. Or foncé fixe, 4,78 pour 1
          // sur ce fond, dans les deux modes.
          color: couleurTexte ?? PaletteNouvelle.orFonce,
        ),
      ),
    );
  }
}

/// Segment de la taille du texte, maquette : fond gris bleu,
/// rayon 999, actif or. Les trois niveaux sont Petit,
/// Normal, Grand, voir lib/text_size.dart.
class _SegmentTaille extends StatelessWidget {
  const _SegmentTaille({
    required this.niveau,
    required this.onChoisir,
  });
  final int niveau;
  final ValueChanged<int> onChoisir;

  @override
  Widget build(BuildContext context) {
    final libelles = [tr('Petit'), tr('Normal'), tr('Grand')];
    final sombre = CouleursTheme.estSombre(context);
    return Container(
      decoration: BoxDecoration(
        color: _pastilleFond(context),
        borderRadius: BorderRadius.circular(999),
      ),
      padding: const EdgeInsets.all(4),
      child: Row(
        children: [
          for (var i = 0; i < libelles.length; i++)
            Expanded(
              child: GestureDetector(
                onTap: () => onChoisir(i),
                child: Container(
                  alignment: Alignment.center,
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  decoration: BoxDecoration(
                    color: niveau == i ? _or(context) : Colors.transparent,
                    borderRadius: BorderRadius.circular(999),
                    boxShadow: niveau == i && !sombre
                        ? const [
                            BoxShadow(
                              color: Color(0x330B5ED7),
                              blurRadius: 4,
                              offset: Offset(0, 1),
                            ),
                          ]
                        : null,
                  ),
                  child: Text(
                    libelles[i],
                    style: TextStyle(
                      fontSize: 14.1,
                      fontWeight: FontWeight.w700,
                      // Lot 5, 11 déc. 2026 : segment inactif
                      // lisible en sombre, encre claire sur la
                      // pastille sombre, au lieu du gris fixe
                      // #54626F à 2,55 pour 1.
                      color: niveau == i
                          ? Colors.white
                          : CouleursTheme.doux(context),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// Ligne de langue, maquette : pastille globe, titre et
/// sous-titre, coche or à droite quand elle est choisie.
class _LigneLangue extends StatelessWidget {
  const _LigneLangue({
    required this.titre,
    this.sousTitre,
    required this.actif,
    required this.onTap,
  });
  final String titre;
  final String? sousTitre;
  final bool actif;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 11, 14, 11),
          child: Row(
            children: [
              Container(
                width: 36,
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: _pastilleFond(context),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: _ligne(context)),
                ),
                child: Icon(
                  Icons.language,
                  size: 18,
                  color: _or(context),
                ),
              ),
              const SizedBox(width: 11),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      titre,
                      style: TextStyle(
                        fontSize: 14.7,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                    if (sousTitre != null)
                      Text(
                        sousTitre!,
                        style: TextStyle(
                          fontSize: 12.5,
                          color: CouleursTheme.doux(context),
                        ),
                      ),
                  ],
                ),
              ),
              if (actif)
                Container(
                  width: 22,
                  height: 22,
                  decoration: BoxDecoration(
                    color: _or(context),
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: const Icon(
                    Icons.check,
                    size: 13,
                    color: Colors.white,
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Pilule de rôle de l'en-tête, maquette : Admin, Membre,
/// l'actif en bleu nuit à texte blanc.
class _PiluleRole extends StatelessWidget {
  const _PiluleRole({required this.admin});
  final bool admin;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    Widget segment(String texte, bool actif) => Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          decoration: BoxDecoration(
            color: actif
                ? (sombre
                    ? PaletteNouvelle.encreSombre
                    : PaletteNouvelle.bleuNuit)
                : Colors.transparent,
            borderRadius: BorderRadius.circular(999),
          ),
          child: Text(
            texte,
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              color: actif
                  ? (sombre ? PaletteNouvelle.bleuNuit : Colors.white)
                  : CouleursTheme.doux(context),
            ),
          ),
        );
    return Container(
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        color: sombre ? PaletteNouvelle.ligneSombre : const Color(0xFFEEF1F6),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Lot 7, diagnostic 10 déc. 2026 : monogramme, titre et
          // pilule, 259 px pour 256 px à 320 px. Sous 360 px, la
          // pilule ne montre que le rôle actif.
          if (MediaQuery.sizeOf(context).width < 360)
            segment(admin ? tr('Admin') : tr('Membre'), true)
          else ...[
            segment(tr('Admin'), admin),
            segment(tr('Membre'), !admin),
          ],
        ],
      ),
    );
  }
}

/// Activation de la 2FA dans une feuille : QR à scanner,
/// puis code à 6 chiffres. Ouverte par l'interrupteur de
/// la maquette ; la confirmation appelle l'API existante
/// et rend vrai quand le serveur confirme.
class _DialogueActivation2fa extends StatefulWidget {
  const _DialogueActivation2fa({
    required this.url,
    required this.secret,
    required this.onConfirmer,
  });
  final String url;
  final String secret;
  final Future<bool> Function(String code) onConfirmer;

  @override
  State<_DialogueActivation2fa> createState() => _DialogueActivation2faState();
}

class _DialogueActivation2faState extends State<_DialogueActivation2fa> {
  final _code = TextEditingController();
  var _occupe = false;

  @override
  void dispose() {
    _code.dispose();
    super.dispose();
  }

  void _dire(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  Future<void> _copierSecret() async {
    try {
      await Clipboard.setData(ClipboardData(text: widget.secret));
    } catch (_) {
      if (mounted) _dire(tr('Copie impossible pour le moment.'));
      return;
    }
    if (mounted) _dire(tr('Secret copié.'));
  }

  Future<void> _ouvrirAuthentificateur() async {
    bool ok = false;
    try {
      ok = await launchUrl(
        Uri.parse(widget.url),
        mode: LaunchMode.externalApplication,
      );
    } catch (_) {
      ok = false;
    }
    if (!ok && mounted) {
      _dire(tr('Aucune application d’authentification trouvée.'));
    }
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: Text(tr('Double authentification')),
      content: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr('Scannez le QR dans votre application d’authentification, puis entrez le code à 6 chiffres.'),
              style: const TextStyle(color: Color(0xFF54626F), fontSize: 13),
            ),
            const SizedBox(height: 12),
            if (widget.url.isNotEmpty) ...[
              Center(child: QrImageView(data: widget.url, size: 180)),
              if (widget.secret.isNotEmpty) ...[
                const SizedBox(height: 4),
                SelectableText(
                  'Code secret : ${widget.secret}',
                  style: const TextStyle(fontSize: 13),
                ),
                const SizedBox(height: 8),
                // Sur téléphone, le QR affiché ici ne peut pas
                // être scanné par le téléphone lui-même : on
                // copie le secret ou on ouvre directement
                // l'application d'authentification.
                Wrap(
                  spacing: 8,
                  children: [
                    TextButton(
                      onPressed: _occupe ? null : _copierSecret,
                      child: Text(tr('Copier le secret')),
                    ),
                    TextButton(
                      onPressed: _occupe ? null : _ouvrirAuthentificateur,
                      child: Text(
                        tr('Ouvrir dans l’application d’authentification'),
                      ),
                    ),
                  ],
                ),
              ],
              const SizedBox(height: 12),
            ],
            TextField(
              controller: _code,
              keyboardType: TextInputType.number,
              maxLength: 6,
              decoration: InputDecoration(
                labelText: tr('Code à 6 chiffres'),
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: _occupe ? null : () => Navigator.pop(context),
          child: Text(tr('Annuler')),
        ),
        FilledButton(
          onPressed: _occupe
              ? null
              : () async {
                  setState(() => _occupe = true);
                  final ok = await widget.onConfirmer(_code.text);
                  if (!mounted) return;
                  setState(() => _occupe = false);
                  if (ok) Navigator.pop(context);
                },
          child: Text(tr('Confirmer l’activation')),
        ),
      ],
    );
  }
}

/// Désactivation de la 2FA : le code à 6 chiffres suffit,
/// demandé par l'interrupteur quand on le coupe.
class _DialogueCode2fa extends StatefulWidget {
  const _DialogueCode2fa({required this.titre});
  final String titre;

  @override
  State<_DialogueCode2fa> createState() => _DialogueCode2faState();
}

class _DialogueCode2faState extends State<_DialogueCode2fa> {
  final _code = TextEditingController();

  @override
  void dispose() {
    _code.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: Text(widget.titre),
      content: TextField(
        controller: _code,
        keyboardType: TextInputType.number,
        maxLength: 6,
        decoration: InputDecoration(
          labelText: tr('Code à 6 chiffres'),
          border: OutlineInputBorder(),
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: Text(tr('Annuler')),
        ),
        FilledButton(
          onPressed: () => Navigator.pop(context, _code.text),
          child: Text(tr('Désactiver')),
        ),
      ],
    );
  }
}
