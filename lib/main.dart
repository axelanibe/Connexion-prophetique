// CONNEXION PROPHÉTIQUE, remplacement total par la maquette,
// tranche T11, 26 nov. 2026 : ce fichier ne garde que l'amorce,
// l'état léger, la connexion et l'inscription, et les écrans
// d'accueil. La coquille vit dans lib/nouveau/. L'ancienne
// interface a été supprimée, jamais les deux en doublon.
import 'dart:async';
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:image_picker_android/image_picker_android.dart';
import 'package:image_picker_platform_interface/image_picker_platform_interface.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'api.dart';
import 'app_models.dart';
import 'audio.dart';
import 'connexion_google.dart';
import 'appel_en_cours.dart';
import 'bible_sync.dart';
import 'bug_reports.dart';
import 'choix_sons.dart';
import 'config_service.dart';
import 'design_config.dart';
import 'fuseau_membre.dart';
import 'i18n.dart';
import 'identifiant_connexion.dart';
import 'indicatif_pays.dart';
import 'messagerie.dart';
import 'notif_settings.dart';
import 'notifications.dart';
import 'nouveau/cache_contenus.dart';
import 'nouveau/garde_ios_paiements.dart';
import 'nouveau/page_abonnement.dart';
import 'nouveau/palette.dart';
import 'nouveau/racine.dart';
import 'nouveau/redirection_app.dart';
import 'nouveau/reglages_appareil.dart';
import 'nouveau/reglage_theme.dart';
import 'nouveau/smart.dart' show TransitionPageDouce;
import 'nouveau/theme_sombre.dart';
import 'nouveau/service_t9.dart';
import 'push_notifications.dart';
import 'responsive.dart';
import 'retrait_chargement.dart';
import 'sauvegarde_app.dart';
import 'stockage_auth.dart';
import 'text_size.dart';
import 'ux_global.dart';
import 'verification_auth.dart';
import 'visite_guidee.dart';
import 'web_assets.dart';
import 'appels_screens.dart' deferred as appels;
import 'mot_de_passe_force.dart' deferred as motDePasseForce;
import 'nouveau/smart.dart' show RetourEcrit;

export 'app_models.dart';

Future<void> effacerSessionRestaureeSiPremierLancement() async {
  try {
    if (!await StockageAuth.premierLancement()) return;
    await StockageAuth.effacer('api_access_token');
    await StockageAuth.effacer('api_refresh_token');
    final prefs = await SharedPreferences.getInstance();
    // Clés de l'ancienne sauvegarde : profil et caches liés au membre,
    // drapeaux de première ouverture. Sans elles, le démarrage retombe
    // sur la présentation, les autorisations, l'écran d'ouverture avec
    // la photo, puis la connexion.
    const clesSession = <String>[
      'api_access_token',
      'api_refresh_token',
      'member',
      'paidCards',
      'pays_residence',
      'offres_emploi',
      'demandes_membres',
      'enseignements_plateforme',
      'abonnement_plateforme',
      'fiches_sante_en_attente',
      'wave_recipient',
      'wave_number',
      kPresentationApresInscriptionFlag,
      kPresentationPremiereInstallationFlag,
      kVisiteGuideeFlag,
      'permissions_bienvenue_vues',
      'ouverture_vue',
    ];
    for (final cle in clesSession) {
      await prefs.remove(cle);
    }
  } catch (_) {
    // Nettoyage manqué : le démarrage continue, sans session
    // restaurée si les règles de sauvegarde ont déjà fait leur effet.
  }
}

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // Voix de la synthèse vocale, 8 déc. 2026 : préchargées au
  // démarrage, sinon la liste est vide sur le web et la
  // première lecture échoue avec no_voice. Ne joue aucun son.
  unawaited(verseTts.prechargerVoix());
  // Sélecteur système des photos, correctif Play Console,
  // 3 déc. 2026 : sur Android, image_picker passe par le
  // sélecteur système, sans accès large aux photos et vidéos.
  // README image_picker_android : l'instance en cours est
  // gardée partout ailleurs, seul le sélecteur change.
  final imagePickerImplementation = ImagePickerPlatform.instance;
  if (imagePickerImplementation is ImagePickerAndroid) {
    imagePickerImplementation.useAndroidPhotoPicker = true;
  }
  // Rapports de bug, 29 oct. 2026 : capture automatique des erreurs,
  // installée avant runApp, pour ne manquer aucune erreur de
  // démarrage. La capture ne change pas le comportement visible.
  BugReports.install();
  // Carte 116, 9 nov. 2026 : à la première ouverture après une
  // installation, toute session restaurée par une ancienne sauvegarde
  // est effacée avant tout chargement, sinon le démarrage sauterait
  // l'écran d'accueil avec la photo et arriverait sur le compte.
  await effacerSessionRestaureeSiPremierLancement();
  // Chargements locaux en parallèle, 2 nov. 2026, levier 2
  // d'optimisation du démarrage : les cinq lectures ne dépendent
  // d'aucune autre, chacune ne lit que ses propres clés
  // SharedPreferences, restoreToken les jetons, app.load le profil
  // local, textSize.load la taille du texte, notifSettings.load les
  // catégories, configService.load la configuration de version,
  // sans jamais utiliser le résultat d'une autre.
  await Future.wait([
    api.restoreToken(), // jetons serveur conservés sur l'appareil
    app.load(), // restaure profil, plan de 21 jours et journal
    textSize.load(), // taille du texte de lecture, conservée sur l'appareil
    notifSettings
        .load(), // réglages des notifications par catégorie, sur l'appareil
    choixSons.charger(), // choix des sons, gardés sur l'appareil seulement
    reglagesAppareil.load(), // son, vibration et sons dans l'application
    configService.load(), // version minimale en cache, repli hors ligne
    reglageTheme.charger(), // thème clair ou sombre, gardé sur l'appareil
  ]);
  // Rôle administrateur, 22 nov. 2026 : dérivé du jeton restauré,
  // sans appel réseau, pour que l'entrée Espace structure soit
  // visible dès l'ouverture, avant la première synchro réussie.
  app.restaurerRoleDuJeton();
  // Session définitivement perdue, 21 nov. 2026 : renouvellement
  // en échec répété. On déconnecte comme d'habitude, puis on
  // renvoie vers l'écran de connexion existant, au lieu de
  // laisser des pages vides. La déconnexion efface les jetons.
  api.onSessionExpiree = () {
    app.logout();
    cleNavigateurApp.currentState?.pushAndRemoveUntil(
      MaterialPageRoute(
          builder: (_) => const ProfilePage(initialRegister: false)),
      (_) => false,
    );
  };
  // Appel en arrière-plan, carte 4, 21 nov. 2026 : la pastille
  // « Appel en cours » rouvre l'écran d'appel, bibliothèque
  // différée, chargée à la demande comme les autres écrans.
  etatAppelGlobal.ouvrirEcran = (c) => goAppels(
        c,
        () => appels.EcranAppelEnCours(
          appelId: etatAppelGlobal.appelId,
          typeAppel: etatAppelGlobal.typeAppel,
          autreNom: etatAppelGlobal.autreNom,
          autrePhoto: etatAppelGlobal.autrePhoto,
          suisAppelant: etatAppelGlobal.suisAppelant,
          serviceAppel: etatAppelGlobal.service,
          signalisation: etatAppelGlobal.signalisation,
        ),
      );
  // Notifications poussées Android, 2 nov. 2026 : initialisation
  // seulement, sans demande pour un visiteur, sans jeton tant
  // qu'aucun membre n'est connecté. Sur le web, init retourne
  // aussitôt, Firebase n'est jamais initialisé. Un échec, par
  // exemple google-services.json manquant, ne bloque jamais le
  // démarrage, les notifications internes et locales continuent.
  unawaited(PushNotifications.instance.init());
  BibleSync.instance
      .attach(); // favoris, surlignages et taille synchronisés, 31 oct. 2026
  runApp(const ConnexionProphetiqueApp());
  // Suppression de secours de l'indicateur de chargement, 31 oct. 2026 :
  // le 31 oct. au soir, une ancienne page gardée en cache hors ligne a
  // gardé son indicateur bloqué quand la politique de sécurité a bloqué
  // son petit script interne. L'application retire donc elle-même son
  // indicateur dès son premier rendu, même si le script externe est
  // bloqué ou absent. Web seulement (garde kIsWeb, version sans effet
  // ailleurs) ; sans effet sur les builds téléphone et Windows.
  if (kIsWeb) retirerIndicateurChargementApresPremierRendu();
  // Verset du jour en notification, carte 72, 7 nov. 2026 :
  // avant, il était reprogrammé à chaque ouverture seulement si
  // la permission était déjà accordée, sans jamais la demander au
  // démarrage, et le seul endroit qui la demandait était
  // l'interrupteur de la page Bible. Résultat : sans jamais toucher
  // cet interrupteur, rien n'était programmé, jamais, alors que
  // l'option s'affichait activée par défaut. Maintenant, au
  // démarrage, si la permission manque, elle est demandée une seule
  // fois, drapeau verset_notif_permission_demandee, puis le verset
  // est programmé si elle est accordée. Jonction cartes 71 et 72,
  // fusion 71 à 79 : sur une première installation, la page de
  // bienvenue demande après la présentation, pas le démarrage.
  // L'anniversaire suit, après,
  // car scheduleWeek annule tout. Les rappels prière et Bible
  // suivent aussi, après l'anniversaire, pour la même raison.
  if (app.dailyVerseNotif) {
    unawaited(_programmerVersetEtRappels());
  } else {
    // Verset coupé, mais rappels activés : ils doivent quand même
    // être reprogrammés à l'ouverture, sans passer par scheduleWeek.
    unawaited(scheduleRappelsIfEnabled());
  }
  // Synchronisation avec le serveur de production, sans bloquer l'ouverture.
  // En cas d'échec, l'application continue avec ses données locales.
  unawaited(app.syncFromServer());
  // Sauvegarde de l'application, 5 déc. 2026 : sauvegarde
  // automatique due, silencieuse, sans bloquer l'ouverture.
  unawaited(sauvegardeApp.declencherSiDue());
}

// ═══════════════════════════════════════════════════════════════════
// 1. JETONS DE DESIGN
// ═══════════════════════════════════════════════════════════════════
class Cp {
  Cp._();
  // Refonte smart du 17 déc. 2026, même bleu e-System.
  static const bleu = PaletteNouvelle.bleu;
  static const bleuFonce = PaletteNouvelle.bleuFonce;
  static const encre = PaletteNouvelle.encre;
  static const gris = PaletteNouvelle.gris;
  static const surface = PaletteNouvelle.surface;
  static const bordure = PaletteNouvelle.bordure;
  static const blanc = PaletteNouvelle.blanc;
  // Anciens noms généraux gardés pour les écrans non migrés.
  // Valeurs refonte smart, jamais bleu nuit ni or.
  static const navy = encre;
  static const gold = bleu;
  static const goldDeep = bleuFonce;
  static const paper = blanc;
  static const card = blanc;
  static const ink = encre;
  static const inkMuted = gris;
  static const line = bordure;
  static const verseTint = surface;
  static const verseLine = bleu;
  static const ok = Color(0xFF1B6B3A);
  static const danger = Color(0xFFB3261E);

  static const s1 = 8.0;
  static const s2 = 16.0;
  static const s3 = 24.0;
  static const s4 = 32.0;
  static const radiusCard = 16.0;
  static const radiusTile = 14.0;
  static const touch = 48.0;
}

ThemeData buildTheme([DesignConfig? config]) {
  // Refonte smart du 17 déc. 2026. La config design garde
  // ses clés serveur, lues par encre, bleu, bleuFonce et
  // surface. Une ancienne valeur générale est migrée dans
  // DesignConfig.fromJson, jamais réaffichée telle quelle.
  final design = config ?? currentDesignConfig;
  final scheme = ColorScheme(
    brightness: Brightness.light,
    primary: design.bleu,
    onPrimary: PaletteNouvelle.blanc,
    secondary: design.bleuFonce,
    onSecondary: PaletteNouvelle.blanc,
    error: Cp.danger,
    onError: Colors.white,
    surface: PaletteNouvelle.blanc,
    onSurface: design.encre,
  );
  final textTheme = TextTheme(
    displaySmall: Ux.title(
      size: 28,
      weight: FontWeight.w900,
      height: 1.2,
      color: design.encre,
    ),
    titleLarge: Ux.title(size: 22, height: 1.25, color: design.encre),
    titleMedium: Ux.title(size: 16, height: 1.3, color: design.encre),
    bodyMedium: Ux.body(size: 14, height: 1.45, color: design.encre),
    bodySmall: Ux.body(size: 12, height: 1.4, color: PaletteNouvelle.gris),
    labelLarge: Ux.body(
      size: 14,
      weight: FontWeight.w700,
      color: design.encre,
    ),
  );
  final formeBouton = RoundedRectangleBorder(
    borderRadius: BorderRadius.circular(14),
  );
  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    splashColor: design.bleu.withValues(alpha: 0.12),
    highlightColor: Colors.transparent,
    scaffoldBackgroundColor: design.surface,
    textTheme: textTheme,
    appBarTheme: AppBarTheme(
      backgroundColor: PaletteNouvelle.blanc,
      foregroundColor: design.encre,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: false,
      shape: const Border(
        bottom: BorderSide(color: PaletteNouvelle.bordure),
      ),
      titleTextStyle: Ux.title(size: 18, color: design.encre),
    ),
    navigationBarTheme: NavigationBarThemeData(
      height: 68,
      backgroundColor: PaletteNouvelle.blanc,
      indicatorColor: PaletteNouvelle.surface,
      iconTheme: WidgetStateProperty.resolveWith(
        (s) => IconThemeData(
          color: s.contains(WidgetState.selected)
              ? design.bleuFonce
              : PaletteNouvelle.gris,
          size: 24,
        ),
      ),
      labelTextStyle: WidgetStateProperty.resolveWith((s) {
        final sel = s.contains(WidgetState.selected);
        return TextStyle(
          fontSize: 12,
          fontWeight: sel ? FontWeight.w700 : FontWeight.w500,
          color: sel ? design.bleuFonce : PaletteNouvelle.gris,
        );
      }),
    ),
    cardTheme: CardThemeData(
      color: PaletteNouvelle.blanc,
      elevation: 1,
      shadowColor: PaletteNouvelle.encre.withValues(alpha: 0.06),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: const BorderSide(color: PaletteNouvelle.bordure),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: design.bleu,
        foregroundColor: PaletteNouvelle.blanc,
        textStyle: const TextStyle(
            color: PaletteNouvelle.blanc, fontWeight: FontWeight.w700),
        shape: formeBouton,
      ),
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: ElevatedButton.styleFrom(
        backgroundColor: design.bleu,
        foregroundColor: PaletteNouvelle.blanc,
        textStyle: const TextStyle(
            color: PaletteNouvelle.blanc, fontWeight: FontWeight.w700),
        elevation: 0,
        shape: formeBouton,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        foregroundColor: design.bleuFonce,
        side: const BorderSide(color: PaletteNouvelle.bordure),
        shape: formeBouton,
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(foregroundColor: design.bleuFonce),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: PaletteNouvelle.blanc,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(14),
        borderSide: const BorderSide(color: PaletteNouvelle.bordure),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(14),
        borderSide: const BorderSide(color: PaletteNouvelle.bordure),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(14),
        borderSide: BorderSide(color: design.bleu, width: 1.5),
      ),
    ),
    pageTransitionsTheme: const PageTransitionsTheme(builders: {
      TargetPlatform.android: TransitionPageDouce(),
      TargetPlatform.iOS: TransitionPageDouce(),
      TargetPlatform.windows: TransitionPageDouce(),
      TargetPlatform.macOS: TransitionPageDouce(),
      TargetPlatform.linux: TransitionPageDouce(),
    }),
    dividerTheme: const DividerThemeData(
      color: PaletteNouvelle.bordure,
      space: 1,
      thickness: 1,
    ),
    tabBarTheme: TabBarThemeData(
      labelColor: PaletteNouvelle.blanc,
      unselectedLabelColor: PaletteNouvelle.gris,
      dividerColor: Colors.transparent,
      indicator: BoxDecoration(
        color: design.bleu,
        borderRadius: BorderRadius.circular(999),
      ),
      indicatorSize: TabBarIndicatorSize.tab,
    ),
    scrollbarTheme: ScrollbarThemeData(
      thumbColor: WidgetStateProperty.all(
        PaletteNouvelle.bleuDoux.withValues(alpha: 0.65),
      ),
      thickness: WidgetStateProperty.all(6),
      radius: const Radius.circular(999),
    ),
  );
}
// ═══════════════════════════════════════════════════════════════════
// 2. MODÈLES ET ÉTAT (en mémoire)
// ═══════════════════════════════════════════════════════════════════
// Modèles déplacés vers lib/app_models.dart (réexporté ci-dessus) — voir ce fichier.

/// Verset du jour au démarrage, carte 72, 7 nov. 2026 : programme
/// la semaine si la permission est accordée, puis anniversaire et
/// rappels, dans l'ordre. Sans permission, rien n'est programmé,
/// sans erreur.
/// Carte 98, 8 nov. 2026 : une seule demande de permission, au
/// moment de l'installation, sur la page de bienvenue des
/// autorisations, et plus jamais ensuite. Le démarrage ne redemande
/// donc plus rien, même si la permission manque : la partie de la
/// carte 94 qui redemandait au démarrage est retirée, le drapeau
/// verset_notif_permission_demandee ne sert plus à redemander.
/// Qui a refusé à l'installation active les notifications lui-même
/// dans les réglages du téléphone, jamais par une nouvelle demande.
Future<void> _programmerVersetEtRappels() async {
  try {
    // iOS ajouté le 7 nov. 2026, mêmes réglages Darwin que le verset.
    if (defaultTargetPlatform != TargetPlatform.android &&
        defaultTargetPlatform != TargetPlatform.iOS) return;
    await DailyVerseNotifications.instance.init();
    final granted = await DailyVerseNotifications.instance.permissionGranted();
    if (granted) {
      await DailyVerseNotifications.instance.scheduleWeek(app.lang);
    }
    await scheduleBirthdayIfSoon();
    await scheduleRappelsIfEnabled();
  } catch (_) {}
}

/// Notification locale d'anniversaire, 29 oct. 2026 : même modèle
/// que le verset du jour, téléphone seulement, programmée à
/// l'ouverture si l'anniversaire tombe dans les 7 prochains jours.
/// iOS ajouté le 7 nov. 2026, mêmes réglages Darwin que le verset.
/// Elle suit l'option du verset du jour et la même permission : si
/// la permission manque, rien n'est programmé, et la carte à
/// l'ouverture fait le travail. Appelée après scheduleWeek, jamais
/// avant, car scheduleWeek annule toutes les programmations.
Future<void> scheduleBirthdayIfSoon() async {
  try {
    if (!app.dailyVerseNotif) return;
    if (defaultTargetPlatform != TargetPlatform.android &&
        defaultTargetPlatform != TargetPlatform.iOS) return;
    final birth = app.member?.dateNaissance;
    if (birth == null) return;
    await DailyVerseNotifications.instance.scheduleBirthday(app.lang, birth);
  } catch (_) {}
}

/// Notification locale de rappel de cotisation, 29 oct. 2026 :
/// même modèle que l'anniversaire, téléphone seulement. iOS ajouté
/// le 7 nov. 2026. Programmée à chaque synchronisation quand le
/// rappel du mois est présent, annulée dès qu'il disparaît
/// (cotisation réglée). Elle suit la même option du verset du jour
/// et la même permission : sans permission, rien n'est programmé,
/// et la cloche avec la carte font le travail. Appelée après
/// scheduleBirthdayIfSoon aux points de reprogrammation, car
/// scheduleWeek annule tout.
Future<void> scheduleCotisationIfDue() async {
  try {
    if (!app.dailyVerseNotif) return;
    if (defaultTargetPlatform != TargetPlatform.android &&
        defaultTargetPlatform != TargetPlatform.iOS) return;
    if (app.hasCotisationReminder) {
      await DailyVerseNotifications.instance
          .scheduleCotisationReminder(app.lang);
    } else {
      await DailyVerseNotifications.instance.cancelCotisationReminder();
    }
  } catch (_) {}
}

/// Rappels prière du matin et Bible non lue, 3 nov. 2026 :
/// téléphone seulement, reprogrammés à chaque ouverture quand
/// la permission est déjà accordée, sans la demander au
/// démarrage, comme le verset du jour. iOS ajouté le 7 nov.
/// 2026. Appelée APRÈS scheduleWeek, jamais avant, car
/// scheduleWeek annule tout. Un rappel désactivé annule ses
/// propres programmations, pour qu'aucun rappel coupé ne
/// continue à arriver. Après un redémarrage du téléphone,
/// c'est cette reprogrammation à l'ouverture qui fait reprendre
/// les rappels.
Future<void> scheduleRappelsIfEnabled() async {
  try {
    if (defaultTargetPlatform != TargetPlatform.android &&
        defaultTargetPlatform != TargetPlatform.iOS) return;
    if (app.priereMatinNotif) {
      await DailyVerseNotifications.instance.schedulePrayerReminder(app.lang);
    } else {
      await DailyVerseNotifications.instance.cancelPrayerReminder();
    }
    if (app.bibleNonLueNotif) {
      await DailyVerseNotifications.instance.scheduleBibleReminder(app.lang);
    } else {
      await DailyVerseNotifications.instance.cancelBibleReminder();
    }
    // Défis de prière 7 jours, 21 nov. 2026, tranches 1 à 3 de
    // l'audit du 17 nov. : reprend le rappel matinal à 6 h tant
    // que le défi est en cours, après scheduleWeek comme les
    // autres rappels, sinon scheduleWeek l'aurait annulé.
    await DailyVerseNotifications.instance.reprogrammerDefiSiActif(app.lang);
    // Rappel de créneau de prière, 11 déc. 2026 : repris depuis
    // l'instantané local de la chaîne, après scheduleWeek comme
    // les autres rappels, sinon il aurait été annulé.
    await DailyVerseNotifications.instance
        .reprogrammerRappelCreneauSiActif(app.lang);
  } catch (_) {}
}

// ═══════════════════════════════════════════════════════════════════
// 2. ÉTAT LÉGER DE L'APPLICATION
// ═══════════════════════════════════════════════════════════════════
/// État léger, tranche T11 : ne restent que le profil du membre,
/// son rôle, son pays, ses établissements, ses notifications et
/// ses réglages de rappel. Tout le reste (catalogue, camps,
/// enseignements, paiements, journal, plan) vit désormais dans
/// les services de lib/nouveau/ ou côté serveur.
class AppState extends ChangeNotifier {
  Member? member;
  bool isAdmin = false;
  // Rôle exact, 28 oct. 2026 : le serveur ne donne pas les mêmes
  // droits aux deux rôles. Un administrateur d'établissement ne
  // peut ni valider un paiement, ni publier un livre, un camp, un
  // enseignement ou un responsable, ni créer un établissement.
  bool isAdminGeneral = false;
  // Administrateur d'établissement : administrateur sans être général.
  bool get isAdminEtablissement => isAdmin && !isAdminGeneral;

  String lang = 'fr';

  // Cloche de notifications internes, 29 oct. 2026 : liste lue à
  // chaque synchronisation, jamais bloquante.
  List<Map<String, dynamic>> notifications = [];
  int unreadNotifications = 0;

  /// Rappel de cotisation du mois en cours, 29 oct. 2026 : vrai
  /// quand le serveur a émis la ligne de rappel, donc à partir du
  /// 15 et tant que la cotisation n'est pas soldée.
  bool get hasCotisationReminder =>
      notifications.any((n) => (n['type'] ?? '') == 'cotisation_rappel');

  Future<void> refreshNotifications() async {
    if (!api.isConnected) return;
    try {
      final data = await api.fetchNotifications();
      final list = data['notifications'];
      if (list is List) notifications = list.cast<Map<String, dynamic>>();
      final nonLues = (data['non_lues'] as num?)?.toInt();
      unreadNotifications =
          nonLues ?? notifications.where((n) => n['lue'] != true).length;
      notifyListeners();
      unawaited(scheduleCotisationIfDue());
    } catch (_) {}
  }

  Future<void> markNotificationRead(String id) async {
    final i = notifications.indexWhere((n) => (n['id'] ?? '').toString() == id);
    if (i >= 0 && notifications[i]['lue'] != true) {
      notifications[i] = {...notifications[i], 'lue': true};
      if (unreadNotifications > 0) unreadNotifications--;
      notifyListeners();
    }
    try {
      await api.markNotificationRead(id);
    } catch (_) {
      try {
        await refreshNotifications();
      } catch (_) {}
    }
  }

  Future<void> markAllNotificationsRead() async {
    for (var i = 0; i < notifications.length; i++) {
      notifications[i] = {...notifications[i], 'lue': true};
    }
    unreadNotifications = 0;
    notifyListeners();
    try {
      await api.markAllNotificationsRead();
    } catch (_) {
      try {
        await refreshNotifications();
      } catch (_) {}
    }
  }

  // Pays de résidence du membre, carte 64, 6 nov. 2026 : choisi
  // par le membre à l'inscription, dans la liste fermée
  // kPaysResidence, modifiable depuis le Profil. Vide veut dire
  // non renseigné, jamais deviné.
  String paysResidence = '';
  void setPaysResidence(String v) {
    paysResidence = v;
    notifyListeners();
    _save();
  }

  // Établissements, repli local : la liste du serveur, gardée
  // d'une synchro à l'autre pour le formulaire d'inscription.
  final etabs = <Etab>[
    Etab('ISPAM'),
    Etab('Céleste'),
    Etab('La Silhouette'),
    Etab('BNC')
  ];

  // Notification du verset du jour, 27 oct. 2026 : activée par
  // défaut, l'utilisateur peut l'éteindre depuis la page Bible.
  bool dailyVerseNotif = true;
  void setDailyVerseNotif(bool v) {
    dailyVerseNotif = v;
    changed();
  }

  // Rappels prière du matin et Bible non lue, 3 nov. 2026 :
  // activés par défaut comme le verset du jour, réglés depuis
  // la page Réglages des notifications, téléphone seulement.
  // iOS ajouté le 7 nov. 2026.
  // Rien n'est programmé sans permission, comme le verset.
  bool priereMatinNotif = true;
  bool bibleNonLueNotif = true;
  void setPriereMatinNotif(bool v) {
    priereMatinNotif = v;
    changed();
  }

  void setBibleNonLueNotif(bool v) {
    bibleNonLueNotif = v;
    changed();
  }

  bool _syncing = false;

  void changed() {
    notifyListeners();
    _save();
  }

  /// Sauvegarde locale : uniquement les données personnelles de
  /// l'appareil, profil, pays et réglages de rappel.
  Future<void> _save() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('lang', lang);
      final m = member;
      if (m == null) {
        await prefs.remove('member');
      } else {
        await prefs.setString(
            'member',
            jsonEncode({
              'name': m.name,
              'mat': m.matricule,
              'etab': m.etab,
              'fonction': m.fonction,
              'ministere': m.ministere,
              'photo': m.photoPath,
              'photoData': m.photoData,
              'since': m.since.toIso8601String(),
              'validUntil': m.validUntilOverride?.toIso8601String(),
              'birth': m.dateNaissance?.toIso8601String(),
              'tel': m.telephone,
              'anneeAdhesion': m.anneeAdhesion,
              'statutAdhesion': m.statutAdhesion,
              'ville': m.ville,
              'email': m.email
            }));
      }
      await prefs.setStringList(
          'etabs',
          etabs
              .map((e) => jsonEncode({
                    'name': e.name,
                    'id': e.id,
                    'imagePath': e.imagePath,
                    'imageUrl': e.imageUrl,
                    'activities': e.activities
                        .map((a) => {
                              'title': a.title,
                              'imagePath': a.imagePath,
                              'imageUrl': a.imageUrl,
                              'serverId': a.serverId
                            })
                        .toList()
                  }))
              .toList());
      await prefs.setString('pays_residence', paysResidence);
      await prefs.setBool('daily_verse_notif', dailyVerseNotif);
      await prefs.setBool('priere_matin_notif', priereMatinNotif);
      await prefs.setBool('bible_non_lue_notif', bibleNonLueNotif);
    } catch (_) {
      // Échec de sauvegarde : l'application continue de fonctionner en mémoire.
    }
  }

  Future<void> load() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final savedLang = prefs.getString('lang');
      if (savedLang == 'fr' || savedLang == 'en') {
        lang = savedLang!;
        setCurrentLang(lang);
      }
      paysResidence = prefs.getString('pays_residence') ?? '';
      dailyVerseNotif = prefs.getBool('daily_verse_notif') ?? true;
      priereMatinNotif = prefs.getBool('priere_matin_notif') ?? true;
      bibleNonLueNotif = prefs.getBool('bible_non_lue_notif') ?? true;
      final m = prefs.getString('member');
      if (m != null) {
        final j = jsonDecode(m) as Map<String, dynamic>;
        final validSaved = j['validUntil'] as String?;
        member = Member(j['name'] as String, j['mat'] as String,
            j['etab'] as String, DateTime.parse(j['since'] as String),
            fonction: (j['fonction'] as String?) ?? '',
            ministere: (j['ministere'] as String?) ?? '',
            photoPath: (j['photo'] as String?) ?? '',
            photoData: (j['photoData'] as String?) ?? '',
            validUntilOverride:
                validSaved == null ? null : DateTime.tryParse(validSaved),
            dateNaissance: (j['birth'] as String?) == null
                ? null
                : DateTime.tryParse(j['birth'] as String),
            telephone: (j['tel'] as String?) ?? '',
            anneeAdhesion: (j['anneeAdhesion'] as num?)?.toInt(),
            statutAdhesion: (j['statutAdhesion'] as String?) ?? '',
            ville: (j['ville'] as String?) ?? '',
            email: (j['email'] as String?) ?? '');
      }
      final savedEtabs = prefs.getStringList('etabs');
      if (savedEtabs != null && savedEtabs.isNotEmpty) {
        etabs
          ..clear()
          ..addAll(savedEtabs.map((x) {
            try {
              final j = jsonDecode(x) as Map<String, dynamic>;
              final e = Etab((j['name'] ?? '').toString(),
                  id: (j['id'] ?? '').toString(),
                  imagePath: (j['imagePath'] ?? '').toString(),
                  imageUrl: (j['imageUrl'] ?? '').toString());
              final acts = j['activities'];
              if (acts is List) {
                for (final a in acts) {
                  if (a is Map)
                    e.activities.add(ActivityItem((a['title'] ?? '').toString(),
                        imagePath: (a['imagePath'] ?? '').toString(),
                        imageUrl: (a['imageUrl'] ?? '').toString(),
                        serverId: (a['serverId'] ?? '').toString()));
                }
              }
              return e;
            } catch (_) {
              return null;
            }
          }).whereType<Etab>());
      }
    } catch (_) {
      // Chargement local en échec : l'application démarre sans
      // profil local, la connexion suit.
    }
  }

  void restaurerRoleDuJeton() {
    final role = api.role;
    isAdmin = role == 'admin_general' || role == 'admin_etablissement';
    isAdminGeneral = role == 'admin_general';
    notifyListeners();
  }

  Future<bool> syncServerProfile() async {
    if (!api.isConnected) return false;
    // Lot C : un visiteur n'a pas de fiche membre. La synchro
    // ne crée aucun membre local, favoris, notes et
    // progression de l'appareil restent intacts pour la
    // conversion sur le même compte.
    if (api.estVisiteur) return true;
    try {
      final moi = await api.fetchMoi();
      final matricule = (moi['matricule'] ?? '').toString();
      final name = (moi['nom_complet'] ?? '').toString();
      if (matricule.isEmpty || name.isEmpty) return false;
      final etab = (moi['etablissement'] ?? '').toString();
      final valide = DateTime.tryParse((moi['valide_jusqua'] ?? '').toString());
      final inscrit = DateTime.tryParse((moi['inscrit_le'] ?? '').toString()) ??
          DateTime.now();
      final old = member;
      final serverPhoto = (moi['photo'] ?? '').toString();
      final serverFonction = (moi['fonction'] ?? '').toString();
      if (serverFonction.isEmpty &&
          (old?.fonction ?? '').isNotEmpty &&
          kFonctions.contains(old!.fonction)) {
        unawaited(api.updateFonction(old.fonction));
      }
      // Correctif anniversaire, 4 nov. 2026 : avant, cette
      // reconstruction oubliait dateNaissance (et telephone), puis
      // _save() persistait ce membre sans date. Chaque
      // synchronisation effaçait donc la date venue de /moi, y
      // compris celle que la connexion venait de lire, et la carte
      // ne pouvait plus jamais apparaître, ni sur web ni en APK.
      // La date serveur fait foi quand elle est présente, sinon
      // l'ancienne date locale est gardée, jamais effacée ici.
      final birthRaw = (moi['date_naissance'] ?? '').toString();
      final birth = birthRaw.isEmpty ? null : DateTime.tryParse(birthRaw);
      final anneeRaw = moi['annee_adhesion'];
      final anneeServeur = anneeRaw is num
          ? anneeRaw.toInt()
          : int.tryParse((anneeRaw ?? '').toString());
      member = Member(
        name,
        matricule,
        etab.isEmpty ? (old?.etab ?? '') : etab,
        inscrit,
        fonction:
            serverFonction.isNotEmpty ? serverFonction : (old?.fonction ?? ''),
        ministere: old?.ministere ?? '',
        photoPath: serverPhoto.isNotEmpty ? '' : (old?.photoPath ?? ''),
        photoData: serverPhoto,
        validUntilOverride: valide,
        dateNaissance: birth ?? old?.dateNaissance,
        telephone: (moi['telephone'] ?? '').toString().isNotEmpty
            ? (moi['telephone'] ?? '').toString()
            : (old?.telephone ?? ''),
        anneeAdhesion: anneeServeur ?? old?.anneeAdhesion,
        // Carte 110, 8 nov. 2026 : statut d'adhésion venu de /moi.
        // La valeur serveur fait foi quand elle est présente,
        // sinon l'ancienne valeur est gardée, jamais effacée ici.
        statutAdhesion: (moi['statut_adhesion'] ?? '').toString().isNotEmpty
            ? (moi['statut_adhesion'] ?? '').toString()
            : (old?.statutAdhesion ?? ''),
        ville: (moi['ville'] ?? '').toString(),
        email: (moi['email'] ?? '').toString(),
        groupeSanguin: (moi['groupe_sanguin'] ?? '').toString(),
      );
      final role = api.role;
      isAdmin = role == 'admin_general' || role == 'admin_etablissement';
      isAdminGeneral = role == 'admin_general';
      notifyListeners();
      await _save();
      // Fuseau du 4 nov. 2026 : à chaque synchronisation, l'appareil
      // renvoie son fuseau courant au serveur, sans GPS, sans pays
      // deviné. Si l'appareil a changé de fuseau, le serveur est
      // mis à jour ; sinon la mise à jour est sans effet.
      unawaited(
          api.updateFuseau(fuseauAppareilLabel(), fuseauDecalageMinutes()));
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Membre créé depuis la réponse serveur d'inscription ou de connexion.
  Future<void> setServerMember(Map<String, dynamic> moi,
      {String fonction = '',
      String ministere = '',
      String photoPath = ''}) async {
    final matricule = (moi['matricule'] ?? '').toString();
    final name = (moi['nom_complet'] ?? '').toString();
    final etab = (moi['etablissement'] ?? '').toString();
    final valide = DateTime.tryParse((moi['valide_jusqua'] ?? '').toString());
    final inscrit = DateTime.tryParse((moi['inscrit_le'] ?? '').toString()) ??
        DateTime.now();
    // Photo serveur d'abord : un membre qui se reconnecte retrouve
    // la photo envoyée avant, même si la déconnexion a effacé le
    // profil local. Sans photo serveur, on garde celle du formulaire.
    final serverPhoto = (moi['photo'] ?? '').toString();
    final serverFonction = (moi['fonction'] ?? '').toString();
    final oldFonction =
        member?.matricule == matricule ? (member?.fonction ?? '') : '';
    // Date de naissance venue du serveur, 29 oct. 2026 : seuls le
    // mois et le jour seront comparés, jamais l'année ni un âge.
    // Une chaîne vide ou absente donne null, pas d'erreur.
    final birthRaw = (moi['date_naissance'] ?? '').toString();
    final birth = birthRaw.isEmpty ? null : DateTime.tryParse(birthRaw);
    final anneeRaw2 = moi['annee_adhesion'];
    final anneeServeur2 = anneeRaw2 is num
        ? anneeRaw2.toInt()
        : int.tryParse((anneeRaw2 ?? '').toString());
    // Pays de résidence venu du serveur, cartes 64 et 127 : la
    // colonne existe depuis la carte 127. Un pays serveur non
    // vide l'emporte, sinon le pays local choisi à l'inscription
    // est gardé, jamais effacé ici. La valeur serveur, en
    // majuscules, est ramenée à l'entrée canonique de la liste.
    final paysServeur = (moi['pays_residence'] ?? moi['pays'] ?? '').toString();
    if (paysServeur.isNotEmpty)
      paysResidence = paysResidenceCanonique(paysServeur);
    member = Member(name, matricule, etab, inscrit,
        fonction: serverFonction.isNotEmpty
            ? serverFonction
            : (fonction.isNotEmpty ? fonction : oldFonction),
        ministere: ministere,
        photoPath: serverPhoto.isNotEmpty ? '' : photoPath,
        photoData: serverPhoto,
        validUntilOverride: valide,
        dateNaissance: birth,
        telephone: (moi['telephone'] ?? '').toString(),
        anneeAdhesion: anneeServeur2,
        statutAdhesion: (moi['statut_adhesion'] ?? '').toString(),
        ville: (moi['ville'] ?? '').toString(),
        email: (moi['email'] ?? '').toString());
    final role = api.role;
    isAdmin = role == 'admin_general' || role == 'admin_etablissement';
    isAdminGeneral = role == 'admin_general';
    notifyListeners();
    await _save();
    // Fuseau à la connexion, même règle que ci-dessus : l'appareil
    // envoie son fuseau courant, le serveur le stocke pour le
    // courriel d'anniversaire, sans GPS, sans pays deviné.
    unawaited(api.updateFuseau(fuseauAppareilLabel(), fuseauDecalageMinutes()));
  }

  Future<bool> uploadMemberPhotoData(String dataUrl) async {
    if (member == null) return false;
    try {
      final saved = await api.uploadMemberPhoto(dataUrl);
      if (saved == null || saved.isEmpty) return false;
      member = member!.withServerPhoto(saved);
      notifyListeners();
      await _save();
      return true;
    } catch (_) {
      return false;
    }
  }

  void updateLocalProfile(
      {String? fonction,
      String? ministere,
      DateTime? dateNaissance,
      bool clearBirth = false,
      int? anneeAdhesion,
      String? telephone,
      String? paysResidence}) {
    if (member == null) return;
    final m = member!;
    // Pays de résidence, carte 64 : gardé ici aussi, pour que
    // chaque mise à jour locale ne l'efface pas.
    if (paysResidence != null) this.paysResidence = paysResidence;
    // Tranche carte, 4 nov. 2026 : le telephone et l'annee d'adhesion
    // sont conserves ici, sinon chaque mise a jour locale les
    // effacait, le telephone n'etant meme pas repris avant.
    member = Member(m.name, m.matricule, m.etab, m.since,
        fonction: fonction ?? m.fonction,
        ministere: ministere ?? m.ministere,
        photoPath: m.photoPath,
        photoData: m.photoData,
        validUntilOverride: m.validUntilOverride,
        dateNaissance: clearBirth ? null : (dateNaissance ?? m.dateNaissance),
        telephone: telephone ?? m.telephone,
        anneeAdhesion: anneeAdhesion ?? m.anneeAdhesion,
        statutAdhesion: m.statutAdhesion,
        ville: m.ville,
        email: m.email);
    notifyListeners();
    _save();
  }

  /// Synchronisation légère, tranche T11 : santé, profil, version
  /// minimale, établissements et contenus publics vers le cache
  /// local, puis cloche. Un échec ne vide jamais le contenu local.
  Future<void> syncFromServer() async {
    if (_syncing) return;
    _syncing = true;
    try {
      var ok = false;
      for (var attempt = 0; attempt < 2 && !ok; attempt++) {
        try {
          ok = await api.checkHealth();
        } catch (_) {
          ok = false;
        }
        if (!ok && attempt == 0)
          await Future.delayed(const Duration(seconds: 3));
      }
      if (!ok) return;
      await syncServerProfile();
      await configService.apply(await api.fetchVersionConfig());
      try {
        final cache = CacheContenus(api);
        final etabsJson = await cache.chargerEtablissements();
        if (etabsJson.isNotEmpty) {
          final anciennesActivites = {
            for (final e in etabs)
              if (e.id.isNotEmpty) e.id: e.activities
          };
          etabs.clear();
          for (final e in etabsJson) {
            final id = (e['id'] ?? '').toString();
            final name = (e['nom'] ?? '').toString();
            final etab = Etab(name,
                id: id,
                imageUrl: (e['image_id'] ?? '').toString().isEmpty
                    ? ''
                    : '$kApiBaseUrl/fichiers/${e['image_id']}');
            final anciennes = id.isEmpty ? null : anciennesActivites[id];
            if (anciennes != null) etab.activities.addAll(anciennes);
            etabs.add(etab);
          }
        }
        await cache.chargerEvenements();
        await cache.chargerActualites();
      } catch (_) {}
      await refreshNotifications();
      notifyListeners();
      await _save();
    } finally {
      _syncing = false;
    }
  }

  /// Déconnexion locale et serveur. Avec viderSession à
  /// faux, seule la fiche locale part, la session serveur
  /// reste, cas du compte visiteur gardé après une fusion.
  void logout({bool viderSession = true}) {
    member = null;
    isAdmin = false;
    isAdminGeneral = false;
    notifyListeners();
    _save();
    // Déconnexion serveur aussi, sans bloquer l'interface.
    // La poussée est désactivée d'abord, tant que le jeton serveur
    // est encore présent, puis la déconnexion serveur suit, dans
    // cet ordre, pour que la désactivation ne soit pas rejetée
    // comme non authentifiée. Un échec de désactivation ne bloque
    // jamais la déconnexion.
    if (viderSession) {
      unawaited(PushNotifications.instance
          .unregisterBeforeLogout()
          .then((_) => api.logout()));
    }
    // Rapports de bug en attente, 29 oct. 2026 : effacés, pour ne
    // pas les envoyer sous un autre compte à la prochaine connexion.
    unawaited(BugReports.instance.clearPending());
  }
}

final app = AppState();
// Clé de navigation globale, 21 nov. 2026 : sert au renvoi vers
// l'écran de connexion quand la session est définitivement perdue
// (renouvellement en échec répété), sans contexte à portée.
final GlobalKey<NavigatorState> cleNavigateurApp = GlobalKey<NavigatorState>();

void go(BuildContext c, Widget page) =>
    Navigator.of(c).push(MaterialPageRoute(builder: (_) => page));
const _cheminsConnus = {
  '',
  '/',
  '/index.html',
  '/bible',
  '/librairie',
  '/carte'
};

bool cheminAppConnu(String chemin) {
  var c = chemin;
  if (c.length > 1 && c.endsWith('/')) c = c.substring(0, c.length - 1);
  // Liens profonds redirection, 12 déc. 2026 : camp, direct,
  // Média, carte, verset et verify ouvrent l'application
  // web sur la destination demandée, pas la page non trouvée.
  return _cheminsConnus.contains(c) || analyserLienProfond(c) != null;
}

void goAppels(BuildContext c, Widget Function() page) =>
    go(c, _ChargementDifferePage(page: page, charger: appels.loadLibrary));

class _ChargementDifferePage extends StatefulWidget {
  const _ChargementDifferePage({required this.page, required this.charger});
  final Widget Function() page;
  final Future<void> Function() charger;
  @override
  State<_ChargementDifferePage> createState() => _ChargementDifferePageState();
}

class _ChargementDifferePageState extends State<_ChargementDifferePage> {
  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      await widget.charger();
    } catch (_) {
      if (!mounted) return;
      Navigator.of(context).pushReplacement(
        MaterialPageRoute(
          builder: (_) => _ErreurChargementDifferePage(
              page: widget.page, charger: widget.charger),
        ),
      );
      return;
    }
    if (!mounted) return;
    Navigator.of(context).pushReplacement(
      MaterialPageRoute(builder: (_) => widget.page()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const CircularProgressIndicator(),
            const SizedBox(height: 16),
            Text(tr('Chargement…')),
          ],
        ),
      ),
    );
  }
}

class _ErreurChargementDifferePage extends StatelessWidget {
  const _ErreurChargementDifferePage(
      {required this.page, required this.charger});
  final Widget Function() page;
  final Future<void> Function() charger;
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                tr('Impossible de charger cette page. Vérifiez votre connexion, puis réessayez.'),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: () => Navigator.of(context).pushReplacement(
                  MaterialPageRoute(
                    builder: (_) =>
                        _ChargementDifferePage(page: page, charger: charger),
                  ),
                ),
                child: Text(tr('Réessayer')),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

void toast(BuildContext c, String m) =>
    ScaffoldMessenger.of(c).showSnackBar(SnackBar(content: Text(m)));
Widget live(Widget Function(BuildContext) build) =>
    ListenableBuilder(listenable: app, builder: (c, _) => build(c));

/// Cadre fin, tranche T11 : l'ancienne coquille (tiroir, onglets,
/// barre du haut) a disparu avec l'ancienne version. Il ne reste
/// qu'un Scaffold avec une barre de titre et le corps, pour les
/// deux pages qui l'utilisaient encore, la bienvenue des
/// autorisations et le formulaire de connexion et d'inscription.
Widget basic(String title, List<Widget> children) {
  return Builder(builder: (context) {
    final sombre = CouleursTheme.estSombre(context);
    return Scaffold(
      backgroundColor:
          sombre ? PaletteNouvelle.fondSombre : PaletteNouvelle.surface,
      body: DecoratedBox(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: sombre
                ? const [
                    PaletteNouvelle.bleuProfond,
                    PaletteNouvelle.fondSombre
                  ]
                : const [PaletteNouvelle.bleuPale, PaletteNouvelle.surface],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(18, 18, 18, 28),
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 520),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (ModalRoute.of(context)?.canPop == true)
                      Align(
                        alignment: Alignment.centerLeft,
                        child: RetourEcrit(
                            onRetour: () => Navigator.of(context).maybePop()),
                      ),
                    Row(children: [
                      Container(
                        width: 48,
                        height: 48,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          gradient: const LinearGradient(colors: [
                            PaletteNouvelle.bleuProfond,
                            PaletteNouvelle.bleu,
                            PaletteNouvelle.bleuDoux,
                          ]),
                          borderRadius: BorderRadius.circular(16),
                        ),
                        child: const Text('CP',
                            style: TextStyle(
                                color: Colors.white,
                                fontSize: 16,
                                fontWeight: FontWeight.w900)),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('CONNEXION PROPHÉTIQUE',
                                maxLines: 2,
                                style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.w900,
                                    letterSpacing: 0.2,
                                    color: CouleursTheme.encre(context))),
                            Text(tr('Former pour mieux servir'),
                                style: TextStyle(
                                    fontSize: 13,
                                    color: CouleursTheme.encreSecondaire(
                                        context))),
                          ],
                        ),
                      ),
                    ]),
                    const SizedBox(height: 18),
                    Container(
                      padding: const EdgeInsets.all(20),
                      decoration: BoxDecoration(
                        color: CouleursTheme.carte(context),
                        borderRadius: BorderRadius.circular(24),
                        border: Border.all(color: CouleursTheme.ligne(context)),
                        boxShadow: [
                          BoxShadow(
                            color: PaletteNouvelle.bleuProfond
                                .withValues(alpha: sombre ? 0.35 : 0.10),
                            blurRadius: 24,
                            offset: const Offset(0, 10),
                          ),
                        ],
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: children,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  });
}

/// Racine de la nouvelle coquille, tranche T11 : la coquille
/// lib/nouveau/ remplace l'ancienne AppShell, avec les services
/// réels et les vrais flux de déconnexion et de suppression.
Widget _racineNouvelle() => RacineNouvelle(
      membre: app.member,
      nonLus: MessagerieLectureService.instance.nonLusNotifier,
      onDeconnexion: _deconnecter,
      onSupprimerCompte: _supprimerCompteDepuisRacine,
      onCompteFusionne: _apresFusionComptes,
    );

/// Compte connecté, membre ou visiteur Découvrir, lot C.
bool get _compteConnecte => app.member != null || api.estVisiteur;

/// Accueil ou connexion : la coquille quand un compte est
/// connecté, membre ou visiteur, le formulaire sinon. Le
/// visiteur voit le contenu public seulement, la coquille
/// et le serveur ferment le reste.
Widget _accueilOuConnexion() => _compteConnecte
    ? _racineNouvelle()
    : const ProfilePage(initialRegister: false);

/// Après une fusion de comptes, lot C comptes, 12 déc.
/// 2026 : les jetons sont déjà ceux du compte gardé, le
/// profil est relu sur le serveur et la racine repart de
/// zéro, ancien matricule et données réunies compris.
Future<void> _apresFusionComptes(BuildContext context) async {
  try {
    final moi = await api.fetchMoi();
    if (api.estVisiteur && (moi['matricule'] ?? '').toString().isEmpty) {
      app.logout(viderSession: false);
    } else {
      await app.setServerMember(moi, fonction: '', photoPath: '');
    }
    unawaited(app.syncFromServer());
  } catch (_) {
    // La fusion est faite côté serveur, la prochaine
    // ouverture relira le profil du compte gardé.
  }
  cleNavigateurApp.currentState?.pushAndRemoveUntil(
    MaterialPageRoute(builder: (_) => _racineNouvelle()),
    (_) => false,
  );
}

void _deconnecter() {
  app.logout();
  cleNavigateurApp.currentState?.pushAndRemoveUntil(
    MaterialPageRoute(builder: (_) => const ProfilePage()),
    (_) => false,
  );
}

void _supprimerCompteDepuisRacine() {
  final c = cleNavigateurApp.currentContext;
  if (c != null) unawaited(supprimerMonCompte(c));
}

class ConnexionProphetiqueApp extends StatelessWidget {
  const ConnexionProphetiqueApp({super.key});

  // Taille du texte globale, 1er nov. 2026 : le textScaler du systeme
  // est multiplie par le facteur du reglage, jamais remplace, pour
  // que tout le texte de l'application suive le reglage, comme sur
  // l'artefact, sans neutraliser l'accessibilite du systeme.
  @override
  Widget build(BuildContext context) => ListenableBuilder(
        // Carte 47, 6 nov. 2026 : le thème lit la config design
        // courante, donc l'application se reconstruit aussi quand
        // AppState change, pour appliquer une couleur serveur sans
        // redémarrage. Sans config serveur, les couleurs sont
        // identiques aux constantes Cp, rien ne change à l'écran.
        // Config de version, 16 nov. 2026 : la reconstruction suit
        // aussi configService, pour afficher l'écran de mise à jour
        // obligatoire dès que la synchronisation le déclenche.
        listenable: Listenable.merge(
            [textSize, app, configService, langueNotifier, reglageTheme.mode]),
        // Responsive global, 4 nov. 2026 : base 360 px, adaptation
        // texte minimale. Les largeurs fixes existantes ne sont pas
        // converties, seuls les nouveaux widgets UX utilisent .h/.w,
        // pour ne pas déformer les écrans ordinateur existants.
        builder: (context, _) => ScreenUtilInit(
          designSize: const Size(360, 690),
          minTextAdapt: true,
          splitScreenMode: true,
          builder: (context, _) => MaterialApp(
            navigatorKey: cleNavigateurApp,
            title: 'Connexion Prophétique',
            debugShowCheckedModeBanner: false,
            theme: buildTheme(),
            darkTheme: buildThemeSombre(),
            themeMode:
                reglageTheme.sombreEffectif ? ThemeMode.dark : ThemeMode.light,
            scrollBehavior: AppScrollBehavior(),
            builder: (context, child) {
              // scale(1.0) donne le facteur systeme effectif ; on le
              // multiplie par le facteur du reglage, sans le remplacer.
              final facteur = MediaQuery.of(context).textScaler.scale(1.0) *
                  textSize.factor;
              // Mise à jour obligatoire, 16 nov. 2026 : quand la
              // version installée est inférieure à la version minimale
              // du serveur, l'écran de mise à jour remplace tout le
              // contenu, sans barre du bas ni retour possible. Le
              // réglage de taille du texte s'applique aussi à cet écran.
              final contenu = configService.mustUpdate
                  ? UpdateRequiredScreen(
                      updateUrl: configService.current.updateUrl)
                  : (child ?? const SizedBox.shrink());
              return MediaQuery(
                data: MediaQuery.of(context).copyWith(
                  textScaler: TextScaler.linear(facteur),
                ),
                child: contenu,
              );
            },
            home: const SplashScreen(),
          ),
        ),
      );
}

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  bool _navigated = false;
  late final AnimationController _controller;
  late final Animation<double> _logoOpacity;
  late final Animation<double> _lineOpacity;
  late final Animation<double> _textOpacity;

  @override
  void initState() {
    super.initState();
    // Écran de démarrage fixe, 28 oct. 2026 : le fondu par étapes
    // (logo, puis trait or, puis texte) scintillait sur l'écran de
    // démarrage. Le logo, le trait et le texte s'affichent donc
    // d'emblée à pleine opacité, sans fondu, puis passage à l'accueil
    // comme avant (1,8 s au total).
    _controller = AnimationController(
        vsync: this, duration: const Duration(milliseconds: 1400));
    _logoOpacity = Tween<double>(begin: 0, end: 1).animate(CurvedAnimation(
        parent: _controller,
        curve: const Interval(0, 0.5, curve: Curves.easeOut)));
    // Pas d'agrandissement pendant l'animation, 27 oct. 2026 : le
    // scale 0,92 vers 1,0 forçait l'image à être redessinée à une
    // taille intermédiaire, ce qui floutait les traits fins du C
    // et faisait disparaître la flamme. Fondu seul, taille finale
    // dès le premier affichage, donc net dès le départ.
    _lineOpacity = Tween<double>(begin: 0, end: 1).animate(CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.45, 0.75, curve: Curves.easeOut)));
    _textOpacity = Tween<double>(begin: 0, end: 1).animate(CurvedAnimation(
        parent: _controller,
        curve: const Interval(0.6, 1, curve: Curves.easeOut)));
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final reduceMotion = MediaQuery.of(context).disableAnimations;
      // Affichage d'emblée, sans fondu : voir le commentaire ci-dessus.
      _controller.value = 1;
      // Tenue de l'écran de démarrage, 2 nov. 2026, levier 1
      // d'optimisation du chargement web : sur le web seulement,
      // 300 ms au lieu de 1800 ms, le moteur a déjà démarré quand
      // cet écran s'affiche. Sur téléphone, 1800 ms inchangés.
      // En mode mouvement réduit, 300 ms partout, comme avant.
      Future.delayed(
        Duration(milliseconds: reduceMotion ? 300 : (kIsWeb ? 300 : 1800)),
        _goHome,
      );
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _goHome() async {
    if (_navigated || !mounted) return;
    _navigated = true;
    // Adresse inconnue, web seulement, 22 nov. 2026 : la page
    // « non trouvée » remplace l'accueil, avec un retour vers
    // l'accueil, au lieu d'ouvrir l'accueil comme si de rien n'était.
    if (kIsWeb && !cheminAppConnu(Uri.base.path)) {
      if (mounted) {
        Navigator.of(context).pushReplacement(PageRouteBuilder(
          transitionDuration: Duration.zero,
          pageBuilder: (_, __, ___) => const PageNonTrouvee(),
          transitionsBuilder: (_, __, ___, child) => child,
        ));
      }
      return;
    }
    // Passage instantané, sans fondu : le fondu de 400 ms mélangeait
    // le bleu nuit de l'écran de démarrage avec le fond clair de
    // l'accueil, ce qui scintillait sur APK. Coupure nette, comme
    // un écran de démarrage classique.
    Widget next = _accueilOuConnexion();
    // Présentation de première installation, carte 71, 7 nov. 2026 :
    // comme toutes les applications du marché, elle s'active au
    // premier lancement après l'installation, avant la connexion
    // et l'inscription, une seule fois, drapeau local, jamais à
    // chaque visite. Carte 99, 8 nov. 2026 : APK seulement, jamais
    // sur le web, où l'on arrive directement à la connexion et à
    // l'inscription. Android ne permet pas de la montrer pendant
    // l'installation elle-même, c'est donc le premier lancement
    // qui la porte, comme les autorisations. La page marque
    // elle-même le drapeau, puis mène à la suite, autorisations,
    // ouverture, connexion.
    if (presentationActive(
        isWeb: kIsWeb, dejaVue: await presentationDejaVue())) {
      next = const PresentationApresInscriptionPage(premiereInstallation: true);
    } else if (!kIsWeb &&
        (defaultTargetPlatform == TargetPlatform.android ||
            defaultTargetPlatform == TargetPlatform.iOS)) {
      // Écran de bienvenue des autorisations, 29 oct. 2026 : téléphone
      // seulement, premier lancement seulement. iOS ajouté le 7 nov.
      // 2026. Ni Android ni iOS ne permettent de demander les
      // autorisations pendant l'installation elle-même, c'est donc
      // le premier lancement qui les porte. Sur le web, jamais affiché.
      // L'écran d'ouverture reste réservé à Android (APK), jamais sur iOS.
      try {
        final prefs = await SharedPreferences.getInstance();
        if (prefs.getBool('permissions_bienvenue_vues') != true) {
          next = const PermissionsWelcomePage();
        } else if (defaultTargetPlatform == TargetPlatform.android &&
            !_compteConnecte &&
            prefs.getBool('ouverture_vue') != true) {
          next = const OuverturePage();
        } else if (!_compteConnecte) {
          // Vitrine web seulement, 1er nov. 2026 : sur application,
          // sans membre et écran d'ouverture déjà vu, on arrive
          // directement sur la connexion, jamais sur la vitrine.
          next = const ProfilePage(initialRegister: false);
        }
      } catch (_) {}
    }
    // Visite guidée, maquette validée le 10 déc. 2026 : une seule
    // fois, à la première ouverture, puis elle est terminée.
    // Aucune relance manuelle, pas d'option Revoir. Le drapeau est
    // local, en SharedPreferences. La visite se place avant la
    // suite normale du démarrage, calculée ci-dessus sans aucun
    // changement, et elle la rend telle quelle à sa fin.
    if (!await visiteGuideeDejaVue()) {
      next = VisiteGuideePage(suite: next);
    }
    if (!mounted) return;
    Navigator.of(context).pushReplacement(PageRouteBuilder(
      transitionDuration: Duration.zero,
      pageBuilder: (_, __, ___) => next,
      transitionsBuilder: (_, __, ___, child) => child,
    ));
  }

  @override
  Widget build(BuildContext context) {
    // Logo de démarrage, 27 oct. 2026 : avant, largeur fixe de 200,
    // minuscule sur tablette, comme sur la capture d'Axel. Le logo
    // fait maintenant 70 % de la largeur de l'écran, entre 240 et
    // 420, pour être bien visible sur téléphone comme sur tablette.
    // Plafond à 420 : le fichier officiel ne fait que 703 x 221,
    // l'afficher plus grand sur un écran dense le rendrait flou.
    // Un fichier logo plus grand, fourni par la structure,
    // permettrait de relever ce plafond sans perte de netteté.
    final logoWidth =
        (MediaQuery.of(context).size.width * 0.7).clamp(240.0, 420.0);
    return GestureDetector(
      onTap: _goHome,
      child: Scaffold(
        // Fond propre du logo de démarrage conservé.
        backgroundColor: PaletteNouvelle.bleuNuit,
        body: SafeArea(
          child: Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                AnimatedBuilder(
                  animation: _controller,
                  builder: (_, child) => Opacity(
                    opacity: _logoOpacity.value,
                    child: child,
                  ),
                  child: WebAssetImage(
                      asset: 'assets/logo.png',
                      partUrls: kLogoParts,
                      width: logoWidth,
                      filterQuality: FilterQuality.high,
                      fallback: Text('Connexion\nProphétique',
                          textAlign: TextAlign.center,
                          style: TextStyle(
                              color: Colors.white,
                              fontSize: 30,
                              fontWeight: FontWeight.w700))),
                ),
                const SizedBox(height: Cp.s3),
                AnimatedBuilder(
                  animation: _controller,
                  builder: (_, child) =>
                      Opacity(opacity: _lineOpacity.value, child: child),
                  child: Container(
                      width: 64, height: 3, color: PaletteNouvelle.or),
                ),
                const SizedBox(height: Cp.s2),
                AnimatedBuilder(
                  animation: _controller,
                  builder: (_, child) =>
                      Opacity(opacity: _textOpacity.value, child: child),
                  child: Text(tr('Former pour mieux servir'),
                      style: TextStyle(
                          color: PaletteNouvelle.or,
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 0.5)),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

// Page « non trouvée » de l'application web, audit de lancement,
// 22 nov. 2026 : l'hébergeur sert l'application pour toute adresse,
// une adresse inconnue affiche donc cette page, avec un retour
// vers l'accueil, au lieu d'ouvrir l'accueil comme si de rien n'était.
class PageNonTrouvee extends StatelessWidget {
  const PageNonTrouvee({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Cp.surface,
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        backgroundColor: Cp.blanc,
        foregroundColor: Cp.encre,
        title: Text(tr('Page non trouvée')),
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                tr('Cette page n’existe pas ou a été déplacée.'),
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 17),
              ),
              const SizedBox(height: 24),
              SizedBox(
                height: 52,
                child: FilledButton(
                  onPressed: () => Navigator.of(context).pushReplacement(
                    MaterialPageRoute(builder: (_) => _accueilOuConnexion()),
                  ),
                  child: Text(tr('Retour à l’accueil')),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// Autorisations au moment de l'utilisation, carte 71, 7 nov. 2026 :
// comme toutes les applications du marché, une autorisation n'est
// demandée qu'au moment où la fonctionnalité qui en a besoin est
// sollicitée, jamais toutes au lancement, sauf la notification,
// qui sert les rappels. Courte explication avant la demande
// système, refus ne bloque jamais l'application, et refus
// définitif renvoie vers les réglages du téléphone, où
// l'autorisation pourra être activée plus tard. Sur le web, le
// sélecteur du navigateur demande lui-même, rien n'est demandé
// ici. Microphone et localisation : aucune fonctionnalité de
// l'application ne les utilise aujourd'hui, donc rien n'est
// demandé pour eux ; une future fonctionnalité suivra la même
// règle, au moment de son utilisation. Fichiers : FilePicker
// passe par le sélecteur du système, sans autorisation à demander.
Future<bool> demanderPermissionAuMoment(
  BuildContext context,
  Permission permission, {
  required String titre,
  required String explication,
}) async {
  if (kIsWeb) return true;
  PermissionStatus statut;
  try {
    statut = await permission.status;
  } catch (_) {
    return true;
  }
  if (statut.isGranted || statut == PermissionStatus.limited) return true;
  if (statut.isPermanentlyDenied || statut == PermissionStatus.restricted) {
    if (!context.mounted) return false;
    final ouvrir = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(titre),
        content: Text(tr(
            'Cette autorisation est refusée sur ce téléphone. Active-la dans les réglages du téléphone pour utiliser cette fonctionnalité.')),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Plus tard'))),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Ouvrir les réglages'))),
        ],
      ),
    );
    if (ouvrir == true) {
      try {
        await openAppSettings();
      } catch (_) {}
    }
    return false;
  }
  if (context.mounted) {
    final continuer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(titre),
        content: Text(explication),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler'))),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Continuer'))),
        ],
      ),
    );
    if (continuer != true) return false;
  }
  try {
    statut = await permission.request();
  } catch (_) {
    return false;
  }
  if (statut.isGranted || statut == PermissionStatus.limited) return true;
  if (context.mounted) {
    toast(context,
        tr('Autorisation refusée : tu pourras l’activer plus tard dans les réglages du téléphone.'));
  }
  return false;
}

Future<bool> demanderCameraAuMoment(BuildContext context) =>
    demanderPermissionAuMoment(
      context,
      Permission.camera,
      titre: tr('Appareil photo'),
      explication: tr(
          'Pour scanner le QR code de la carte d’un membre, l’application a besoin de l’appareil photo.'),
    );

// Écran de bienvenue des autorisations, 29 oct. 2026 : affiché une
// seule fois, au premier lancement sur Android, jamais ensuite.
// Carte 71, 7 nov. 2026 : seule la notification y est demandée,
// car elle sert les rappels. Appareil photo et photos ne le sont
// plus ici, ils sont demandés au moment de leur utilisation, au
// scan ou au choix d'une photo, avec une courte explication.
// Carte 164, 23 nov. 2026 : batterie et plein écran retirés, ils
// étaient demandés ici à l'avance. La batterie est demandée une
// seule fois, au premier appel, le micro à l'acceptation et la
// caméra à la bascule en vidéo.
// Chaque autorisation est expliquée en français avant que le système
// ne pose la question. Refuser ici ne bloque rien : la notification
// ne sera plus jamais demandée, carte 98, un refus renvoie vers les
// réglages du téléphone pour l'activer soi-même. Appareil photo et
// photos gardent leur demande au moment de l'utilisation.
class PermissionsWelcomePage extends StatefulWidget {
  const PermissionsWelcomePage({super.key});

  @override
  State<PermissionsWelcomePage> createState() => _PermissionsWelcomePageState();
}

class _PermissionsWelcomePageState extends State<PermissionsWelcomePage>
    with WidgetsBindingObserver {
  PermissionStatus? _notif;
  bool _busy = false;
  // Carte 1, 21 nov. 2026 : vrai une fois la demande unique de
  // notification faite, lu depuis le drapeau
  // verset_notif_permission_demandee. Sert à montrer
  // « Activer dans les réglages » au lieu de redemander.
  bool _demandeFaite = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _refresh();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    // Retour des réglages du téléphone : le statut a pu changer.
    if (state == AppLifecycleState.resumed) _refresh();
  }

  Future<void> _refresh() async {
    try {
      final n = await Permission.notification.status;
      var faite = false;
      try {
        final prefs = await SharedPreferences.getInstance();
        faite = prefs.getBool('verset_notif_permission_demandee') ?? false;
      } catch (_) {}
      if (mounted) {
        setState(() {
          _notif = n;
          _demandeFaite = faite;
        });
      }
    } catch (_) {}
  }

  Future<void> _request(Permission permission) async {
    // Jonction cartes 71 et 72, fusion 71 à 79, 7 nov. 2026 : une
    // seule demande de notification, partagee avec le demarrage.
    // Si le drapeau verset_notif_permission_demandee est deja vrai,
    // la permission a deja ete demandee au demarrage, on relit
    // seulement le statut, sans redemander. Sinon, on pose le
    // drapeau avant de demander, pour que le demarrage ne redemande
    // pas au prochain lancement.
    if (permission == Permission.notification) {
      try {
        final prefs = await SharedPreferences.getInstance();
        // Carte 98, 8 nov. 2026 : une seule demande, à
        // l'installation. Si le drapeau est déjà vrai, la demande
        // a déjà eu lieu, on relit seulement le statut.
        if (!DailyVerseNotifications.instance
            .nouvelleDemandeNotificationAutorisee(
                demandeFaite:
                    prefs.getBool('verset_notif_permission_demandee') ??
                        false)) {
          await _refresh();
          return;
        }
        await prefs.setBool('verset_notif_permission_demandee', true);
      } catch (_) {}
    }
    PermissionStatus status;
    try {
      status = await permission.request();
    } catch (_) {
      return;
    }
    if (!mounted) return;
    setState(() {
      _notif = status;
      if (permission == Permission.notification) _demandeFaite = true;
    });
  }

  Future<void> _requestNotification() async {
    if (_busy) return;
    setState(() => _busy = true);
    await _request(Permission.notification);
    if (mounted) setState(() => _busy = false);
  }

  Future<void> _finish() async {
    Widget next = _accueilOuConnexion();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('permissions_bienvenue_vues', true);
      // Carte 98, 8 nov. 2026 : la demande unique de notification
      // a eu lieu ici, à l'installation, qu'on ait autorisé ou
      // passé sans autoriser. Le drapeau marque la demande comme
      // faite, pour que plus rien ne la repose ensuite, ni au
      // démarrage, ni par un interrupteur, ni par la poussée.
      await prefs.setBool('verset_notif_permission_demandee', true);
      // Enchaînement vers l'écran d'ouverture APK, 1er nov. 2026 :
      // au tout premier lancement, l'écran des autorisations est
      // suivi de l'écran d'ouverture quand aucun membre n'est
      // connecté et que l'écran n'a pas encore été vu.
      if (!kIsWeb &&
          defaultTargetPlatform == TargetPlatform.android &&
          !_compteConnecte &&
          prefs.getBool('ouverture_vue') != true) {
        next = const OuverturePage();
      }
    } catch (_) {}
    if (!mounted) return;
    Navigator.of(context).pushReplacement(PageRouteBuilder(
      transitionDuration: Duration.zero,
      pageBuilder: (_, __, ___) => next,
      transitionsBuilder: (_, __, ___, child) => child,
    ));
  }

  String _statusLabel(PermissionStatus? s) {
    if (s == null) return tr('À demander');
    if (s.isGranted || s == PermissionStatus.limited) return tr('Autorisée');
    if (s.isPermanentlyDenied || s == PermissionStatus.restricted)
      return tr('Refusée définitivement');
    return tr('Refusée');
  }

  Widget _permCard({
    required IconData icon,
    required String title,
    required String text,
    required PermissionStatus? status,
    required Permission permission,
  }) {
    final granted = status != null &&
        (status.isGranted || status == PermissionStatus.limited);
    final blocked = status != null &&
        (status.isPermanentlyDenied || status == PermissionStatus.restricted);
    // Carte 1, 21 nov. 2026 : refusée après la demande unique,
    // on ne redemande jamais, on renvoie vers les réglages du
    // téléphone. Avant la demande, le bouton reste « Autoriser ».
    final refuseApresDemande =
        status != null && status.isDenied && _demandeFaite;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(Cp.s2),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            Icon(icon, color: Cp.navy),
            const SizedBox(width: Cp.s1),
            Expanded(
                child: Text(title,
                    style: Theme.of(context)
                        .textTheme
                        .titleMedium
                        ?.copyWith(fontWeight: FontWeight.w800))),
            if (granted)
              const Icon(Icons.check_circle_outlined, color: Cp.goldDeep),
          ]),
          const SizedBox(height: Cp.s1),
          Text(text, style: Theme.of(context).textTheme.bodyMedium),
          const SizedBox(height: Cp.s1),
          Row(children: [
            Text(_statusLabel(status),
                style: Theme.of(context)
                    .textTheme
                    .bodyMedium
                    ?.copyWith(color: Cp.inkMuted)),
            const Spacer(),
            if (granted)
              Text(tr('Autorisée'),
                  style: const TextStyle(
                      color: Cp.goldDeep, fontWeight: FontWeight.w700))
            else if (blocked || refuseApresDemande)
              FilledButton(
                  onPressed: () => openAppSettings(),
                  child: Text(tr('Activer dans les réglages')))
            else
              FilledButton(
                  onPressed: () => _request(permission),
                  child: Text(tr('Autoriser'))),
          ]),
        ]),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return basic(tr('Bienvenue'), [
      Text(
          tr(defaultTargetPlatform == TargetPlatform.iOS
              ? 'Pour recevoir tes rappels, l’application a besoin d’une seule autorisation au lancement : les notifications. iOS ne permet pas de la demander pendant l’installation, c’est donc ici qu’elle se demande.'
              : 'Pour recevoir tes rappels, l’application a besoin d’une seule autorisation au lancement : les notifications. Android ne permet pas de la demander pendant l’installation, c’est donc ici qu’elle se demande.'),
          style: Theme.of(context).textTheme.bodyMedium),
      const SizedBox(height: Cp.s1),
      Text(
          tr('Tu peux refuser : elle ne sera plus jamais demandée, tu pourras l’activer toi-même dans les réglages du téléphone. Le micro et la caméra, eux, ne sont demandés qu’au moment où tu en as besoin, à l’acceptation d’un appel et à la bascule en vidéo.'),
          style: Theme.of(context).textTheme.bodyMedium),
      const SizedBox(height: Cp.s2),
      _permCard(
        icon: Icons.notifications_outlined,
        title: tr('Notifications'),
        text: tr(
            'Verset du jour chaque matin à 7 h, anniversaires, rappels de cotisation et alertes de paiement.'),
        status: _notif,
        permission: Permission.notification,
      ),
      const SizedBox(height: Cp.s3),
      SizedBox(
        width: double.infinity,
        height: 52,
        child: FilledButton(
          onPressed: _busy ? null : _requestNotification,
          child:
              Text(_busy ? tr('En cours…') : tr('Autoriser les notifications')),
        ),
      ),
      const SizedBox(height: Cp.s1),
      Row(children: [
        Expanded(
            child:
                OutlinedButton(onPressed: _finish, child: Text(tr('Passer')))),
        const SizedBox(width: Cp.s2),
        Expanded(
            child:
                FilledButton(onPressed: _finish, child: Text(tr('Continuer')))),
      ]),
    ]);
  }
}

// Écran d'ouverture APK, 1er nov. 2026 : Android seulement, premier
// lancement seulement, quand aucun membre n'est connecté. Maquette
// d'Axel façon Wave : photo plein écran, logo, panneau bas avec
// « S'inscrire » vers l'inscription directe et « Se connecter »
// vers la connexion directe. Chaque action marque l'écran comme vu,
// il ne réapparaît jamais. L'écran de bienvenue des autorisations
// reste en place avant lui au tout premier lancement. Correctif du
// même jour : la phrase « Priez, Apprenez, Partagez... » est celle
// de la photo elle-même, nette, sans surimpression, et la
// vitrine reste sur le web seulement, jamais dans l'application.
class OuverturePage extends StatelessWidget {
  const OuverturePage({super.key});

  Future<void> _marquerVue() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('ouverture_vue', true);
    } catch (_) {}
  }

  Future<void> _sInscrire(BuildContext context) async {
    await _marquerVue();
    if (!context.mounted) return;
    await Navigator.of(context).push(MaterialPageRoute(
        builder: (_) => const ProfilePage(initialRegister: true)));
    if (!context.mounted) return;
    if (_compteConnecte) {
      Navigator.of(context).pushReplacement(PageRouteBuilder(
        transitionDuration: Duration.zero,
        pageBuilder: (_, __, ___) => _racineNouvelle(),
        transitionsBuilder: (_, __, ___, child) => child,
      ));
    }
  }

  Future<void> _seConnecter(BuildContext context) async {
    await _marquerVue();
    if (!context.mounted) return;
    await Navigator.of(context).push(MaterialPageRoute(
        builder: (_) => const ProfilePage(initialRegister: false)));
    if (!context.mounted) return;
    if (_compteConnecte) {
      Navigator.of(context).pushReplacement(PageRouteBuilder(
        transitionDuration: Duration.zero,
        pageBuilder: (_, __, ___) => _racineNouvelle(),
        transitionsBuilder: (_, __, ___, child) => child,
      ));
    }
  }

  @override
  Widget build(BuildContext context) {
    const bleu = Color(0xFF0B152B);
    final size = MediaQuery.of(context).size;
    final photoHeight = size.height * 0.55;
    // Pastille CP responsive, 1er nov. 2026 : 21 % de la largeur,
    // entre 112 et 180, pour retrouver la proportion de la maquette
    // sur tablette. Le centre reste sur le bas de la vague.
    final pastille = (size.width * 0.21).clamp(112.0, 180.0).toDouble();
    // Détails maquette, 1er nov. 2026 (complément) : proportions
    // liées à la largeur, pour retrouver les grandeurs de la
    // maquette sur tablette sans jamais déborder à 320 px.
    final vagueHauteur = (size.width * 0.133).clamp(56.0, 112.0).toDouble();
    final titreSize = (size.width * 0.067).clamp(34.0, 56.0).toDouble();
    final bienvenueSize = (size.width * 0.055).clamp(30.0, 42.0).toDouble();
    final sousTitreSize = (size.width * 0.037).clamp(17.0, 30.0).toDouble();
    final hauteurBouton = (size.width * 0.14).clamp(54.0, 72.0).toDouble();
    return Scaffold(
      backgroundColor: Colors.white,
      body: Column(children: [
        SizedBox(
          height: photoHeight,
          child: Stack(children: [
            // Fond ciel, 1er nov. 2026 : sur les téléphones étroits
            // la photo en largeur ne remplit pas tout le cadre de
            // 55 %, le haut restant est du ciel, comme la maquette.
            Positioned.fill(
              child: Container(color: const Color(0xFFF5F6FA)),
            ),
            // Photo de la maquette, 1er nov. 2026 : largeur
            // complète, jamais de coupe latérale, le texte reste
            // entièrement visible. Seul un recadrage vertical par
            // le haut est possible sur les écrans larges, où le
            // haut coupé n'est que du ciel nettoyé.
            Positioned.fill(
              child: Image.asset('assets/ouverture_priere.jpg',
                  fit: BoxFit.fitWidth,
                  alignment: Alignment.bottomCenter,
                  filterQuality: FilterQuality.high),
            ),
            // Courbes décoratives de la maquette, 1er nov. 2026 :
            // bleu en haut à gauche, arc violet en haut
            // à droite. Elles ne captent aucun toucher.
            Positioned(
              left: 0,
              top: 0,
              width: size.width * 0.44,
              height: photoHeight * 0.30,
              child: const IgnorePointer(
                  child: CustomPaint(painter: _SwooshHautPainter())),
            ),
            Positioned(
              right: 0,
              top: 0,
              width: size.width * 0.30,
              height: photoHeight * 0.34,
              child: const IgnorePointer(
                  child: CustomPaint(painter: _ArcHautPainter())),
            ),
          ]),
        ),
        Expanded(
          child: Stack(clipBehavior: Clip.none, children: [
            Positioned.fill(
              child: Container(
                decoration: const BoxDecoration(
                  color: Colors.white,
                ),
                // Courbes décoratives du bas de la maquette, 1er
                // nov. 2026 : bleu et rouge en bas à gauche,
                // peintes derrière le contenu, sans toucher.
                child: CustomPaint(
                  painter: const _DecorBasPainter(),
                  child: LayoutBuilder(
                    builder: (_, constraints) {
                      return SingleChildScrollView(
                        padding: const EdgeInsets.fromLTRB(28, 28, 28, 20),
                        child: ConstrainedBox(
                          constraints: BoxConstraints(
                              minHeight: constraints.hasBoundedHeight
                                  ? (constraints.maxHeight - 48)
                                      .clamp(0.0, double.infinity)
                                      .toDouble()
                                  : 0.0),
                          child: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              Text(tr('Bienvenue sur'),
                                  style: TextStyle(
                                      color: Cp.ink,
                                      fontSize: bienvenueSize,
                                      fontWeight: FontWeight.w800)),
                              FittedBox(
                                fit: BoxFit.scaleDown,
                                child: Text(tr('Connexion Prophétique'),
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                        color: bleu,
                                        fontSize: titreSize,
                                        fontWeight: FontWeight.w900)),
                              ),
                              const SizedBox(height: 8),
                              Container(
                                  width: size.width * 0.45,
                                  height: 5,
                                  decoration: BoxDecoration(
                                      color: Cp.danger,
                                      borderRadius:
                                          BorderRadius.circular(2.5))),
                              const SizedBox(height: 14),
                              Text(tr('Une structure chrétienne unie pour prier, apprendre et partager la foi.'),
                                  textAlign: TextAlign.center,
                                  style: TextStyle(
                                      color: Cp.ink,
                                      fontSize: sousTitreSize,
                                      fontWeight: FontWeight.w600,
                                      height: 1.35)),
                              const SizedBox(height: 24),
                              SizedBox(
                                width: double.infinity,
                                height: hauteurBouton,
                                child: Container(
                                  decoration: BoxDecoration(
                                    gradient: const LinearGradient(
                                      begin: Alignment.topCenter,
                                      end: Alignment.bottomCenter,
                                      colors: [
                                        Color(0xFF0B152B),
                                        Color(0xFF0B152B)
                                      ],
                                    ),
                                    borderRadius: BorderRadius.circular(
                                        hauteurBouton / 2),
                                  ),
                                  child: FilledButton(
                                    style: FilledButton.styleFrom(
                                        backgroundColor: Colors.transparent,
                                        shadowColor: Colors.transparent,
                                        shape: RoundedRectangleBorder(
                                            borderRadius: BorderRadius.circular(
                                                hauteurBouton / 2))),
                                    onPressed: () => _sInscrire(context),
                                    child: Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.center,
                                        children: [
                                          Text(tr("S'inscrire"),
                                              style: const TextStyle(
                                                  fontSize: 20,
                                                  fontWeight: FontWeight.w700)),
                                          const SizedBox(width: 8),
                                          const Icon(
                                              Icons.chevron_right_outlined,
                                              size: 28),
                                        ]),
                                  ),
                                ),
                              ),
                              const SizedBox(height: 12),
                              SizedBox(
                                width: double.infinity,
                                height: hauteurBouton,
                                child: OutlinedButton(
                                  style: OutlinedButton.styleFrom(
                                      foregroundColor: Cp.ink,
                                      side: const BorderSide(
                                          color: bleu, width: 1.5),
                                      shape: RoundedRectangleBorder(
                                          borderRadius: BorderRadius.circular(
                                              hauteurBouton / 2))),
                                  onPressed: () => _seConnecter(context),
                                  child: Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.center,
                                      children: [
                                        const Icon(Icons.login, size: 24),
                                        const SizedBox(width: 8),
                                        Text(tr('Se connecter'),
                                            style: const TextStyle(
                                                fontSize: 18,
                                                fontWeight: FontWeight.w700)),
                                      ]),
                                ),
                              ),
                            ],
                          ),
                        ),
                      );
                    },
                  ),
                ),
              ),
            ),
            // Vague de la maquette, 1er nov. 2026 (complément) :
            // large ruban ondulé à la jonction entre la photo et
            // le panneau, sans capter de toucher.
            Positioned(
              top: -vagueHauteur,
              left: 0,
              right: 0,
              height: vagueHauteur,
              child: const IgnorePointer(
                  child: CustomPaint(painter: _VagueOuverturePainter())),
            ),
            Positioned(
              top: -vagueHauteur * 0.54 - pastille / 2,
              right: 24,
              child: Container(
                width: pastille,
                height: pastille,
                decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: PaletteNouvelle.or, width: 3),
                    color: const Color(0xFF0B0B0B)),
                padding: const EdgeInsets.all(4),
                child: ClipOval(
                  child: WebAssetImage(
                    asset: 'assets/cp_monogram.png',
                    partUrls: kMonogramParts,
                    width: pastille - 8,
                    height: pastille - 8,
                    fit: BoxFit.cover,
                    fallback: const Center(
                        child: Text('CP',
                            style: TextStyle(
                                color: PaletteNouvelle.or,
                                fontSize: 26,
                                fontWeight: FontWeight.w700,
                                fontStyle: FontStyle.italic,
                                fontFamily: 'serif'))),
                  ),
                ),
              ),
            ),
          ]),
        ),
      ]),
    );
  }
}

// Vague de la maquette, 1er nov. 2026 (complément) : large ruban
// ondulé, bord supérieur or, corps bleu et violet.
class _VagueOuverturePainter extends CustomPainter {
  const _VagueOuverturePainter();
  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    // Corps bleu et violet, du bord inférieur de la bande or
    // jusqu'au bord inférieur du ruban.
    final bluePath = Path()
      ..moveTo(0, 0.44 * h)
      ..quadraticBezierTo(w * 0.28, 0.08 * h, w * 0.55, 0.42 * h)
      ..quadraticBezierTo(w * 0.80, 0.66 * h, w, 0.38 * h)
      ..lineTo(w, 0.80 * h)
      ..quadraticBezierTo(w * 0.80, 0.95 * h, w * 0.55, 0.82 * h)
      ..quadraticBezierTo(w * 0.28, 0.60 * h, 0, 0.88 * h)
      ..close();
    final bluePaint = Paint()
      ..shader = const LinearGradient(
        colors: [Color(0xFF0B152B), Color(0xFF0B152B)],
      ).createShader(Rect.fromLTWH(0, 0, w, h));
    canvas.drawPath(bluePath, bluePaint);
    // Bande or du bord supérieur, ondulée comme la maquette.
    final goldPath = Path()
      ..moveTo(0, 0.28 * h)
      ..quadraticBezierTo(w * 0.28, -0.10 * h, w * 0.55, 0.26 * h)
      ..quadraticBezierTo(w * 0.80, 0.55 * h, w, 0.18 * h)
      ..lineTo(w, 0.40 * h)
      ..quadraticBezierTo(w * 0.80, 0.68 * h, w * 0.55, 0.44 * h)
      ..quadraticBezierTo(w * 0.28, 0.10 * h, 0, 0.46 * h)
      ..close();
    canvas.drawPath(goldPath, Paint()..color = const Color(0xFFD4A72C));
    // Blanc du panneau sous le ruban.
    final whitePath = Path()
      ..moveTo(0, 0.86 * h)
      ..quadraticBezierTo(w * 0.28, 0.58 * h, w * 0.55, 0.80 * h)
      ..quadraticBezierTo(w * 0.80, 0.93 * h, w, 0.78 * h)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    canvas.drawPath(whitePath, Paint()..color = Colors.white);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// Courbes décoratives du haut de la maquette, 1er nov. 2026 (complément) :
// courbes plus amples, toujours derrière le logo.
class _SwooshHautPainter extends CustomPainter {
  const _SwooshHautPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final bluePath = Path()
      ..moveTo(0, 0)
      ..lineTo(w * 0.80, 0)
      ..quadraticBezierTo(w * 0.66, h * 0.55, 0, h)
      ..close();
    canvas.drawPath(bluePath, Paint()..color = const Color(0xFF0B152B));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// Arc violet du haut droit de la maquette, 1er nov. 2026 (complément) :
// arc fin et élégant, comme la maquette, toujours derrière le logo.
class _ArcHautPainter extends CustomPainter {
  const _ArcHautPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final arcPaint = Paint()
      ..color = const Color(0xFFD4A72C)
      ..style = PaintingStyle.stroke
      ..strokeWidth = h * 0.08
      ..strokeCap = StrokeCap.round;
    final arcPath = Path()
      ..moveTo(w * 0.92, 0)
      ..quadraticBezierTo(w * 0.45, h * 0.70, 0, h * 0.92);
    canvas.drawPath(arcPath, arcPaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// Courbes décoratives du bas de la maquette, 1er nov. 2026 (complément) :
// petites courbes rouge et bleue tout en bas à gauche, voile lavande,
// peintes derrière le contenu, sans jamais le recouvrir.
class _DecorBasPainter extends CustomPainter {
  const _DecorBasPainter();
  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    // Léger voile lavande tout en bas du panneau, comme la maquette.
    final veilPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [Color(0x00000000), Color(0xFFE4E7EF)],
      ).createShader(Rect.fromLTWH(0, h - 30, w, 30));
    canvas.drawRect(Rect.fromLTWH(0, h - 30, w, 30), veilPaint);
    final bluePaint = Paint()
      ..color = const Color(0xFF0B152B)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 12
      ..strokeCap = StrokeCap.round;
    final blueArc = Path()
      ..moveTo(0, h - 40)
      ..quadraticBezierTo(w * 0.16, h - 2, w * 0.30, h);
    canvas.drawPath(blueArc, bluePaint);
    final redPaint = Paint()
      ..color = const Color(0xFFB3261E)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 10
      ..strokeCap = StrokeCap.round;
    final redArc = Path()
      ..moveTo(0, h - 22)
      ..quadraticBezierTo(w * 0.10, h - 2, w * 0.20, h);
    canvas.drawPath(redArc, redPaint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// Drapeau de la présentation après inscription, 3 nov. 2026 :
// conservé sur cet appareil seulement, comme ouverture_vue.
// Présentation de première installation, carte 71, 7 nov. 2026 :
// comme toutes les applications du marché, écrans défilants, un
// par fonctionnalité, points de progression en bas, Passer en
// haut, Suivant, puis Commencer sur le dernier écran, qui mène à
// la connexion et à l'inscription. Elle s'active au premier
// lancement après l'installation, avant connexion et inscription,
// une seule fois, grâce au drapeau
// presentation_premiere_installation_vue. Carte 99, 8 nov. 2026 :
// APK seulement, jamais sur le web. Chaque écran montre une
// miniature de la vraie interface, dessinée par l'application,
// dans l'ordre Accueil, Bible, Librairie, Structure, Témoignages,
// Donner, comme DoorDash pour un premier inscrit. Passer ou
// Commencer marque aussi le drapeau après inscription, pour ne pas
// la revoir après une inscription. Relecture possible depuis le
// tiroir, À propos et Aide, sur APK seulement, sans jamais la
// réafficher d'elle-même. Chaque écran : une miniature, un titre
// court, une phrase pour dire ce que c'est, une phrase pour dire
// comment l'utiliser. Passer ou Commencer marque le drapeau comme
// vu, puis ferme la page. En relecture (depuis À propos et Aide),
// la page se contente de se fermer, sans naviguer vers l'accueil.
// Les tailles de texte suivent le réglage global, déjà appliqué
// par le MediaQuery de l'application, donc aucun facteur local
// n'est ajouté ici.
const String kPresentationApresInscriptionFlag =
    'presentation_apres_inscription_vue';
const String kPresentationPremiereInstallationFlag =
    'presentation_premiere_installation_vue';

// Carte 99, 8 nov. 2026 : les 6 étapes de la présentation, dans
// l'ordre, avec l'onglet de la miniature, -1 pour Donner, page
// hors onglets. La page elle-même construit les 6 écrans dans ce
// même ordre, avec les mêmes titres. La page Plus est supprimée,
// 19 nov. 2026, décision d'Axel : elle n'a plus d'écran ici.
const List<int> kPresentation99Onglets = [0, 1, 2, 3, 4, -1];
const List<String> kPresentation99Titres = [
  'Accueil',
  'Bible',
  'Librairie',
  'Structure',
  'Témoignages',
  'Donner'
];

/// Carte 99, 8 nov. 2026 : la présentation de première installation
/// ne s'active que sur APK, jamais sur le web, et une seule fois
/// par appareil.
bool presentationActive({required bool isWeb, required bool dejaVue}) =>
    !isWeb && !dejaVue;

/// Lecture du drapeau de la présentation, faux en cas d'erreur.
Future<bool> presentationDejaVue() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(kPresentationPremiereInstallationFlag) == true;
  } catch (_) {
    return false;
  }
}

class PresentationApresInscriptionPage extends StatefulWidget {
  const PresentationApresInscriptionPage(
      {super.key, this.revoir = false, this.premiereInstallation = false});
  final bool revoir;
  final bool premiereInstallation;

  @override
  State<PresentationApresInscriptionPage> createState() =>
      _PresentationApresInscriptionPageState();
}

class _PresentationApresInscriptionPageState
    extends State<PresentationApresInscriptionPage> {
  final _controleur = PageController();
  int _index = 0;
  bool _termine = false;

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  // Destination après la présentation de première installation,
  // carte 71 : même suite que l'écran de démarrage, autorisations
  // téléphone, puis écran d'ouverture (Android seulement), puis
  // connexion, jamais la vitrine sur application, jamais la
  // présentation une seconde fois. Sur le web, ou membre déjà
  // connecté, l'accueil. iOS ajouté le 7 nov. 2026, sans l'écran
  // d'ouverture, réservé à l'APK.
  Future<Widget> _destinationApresPresentation() async {
    if (_compteConnecte) return _racineNouvelle();
    if (!kIsWeb &&
        (defaultTargetPlatform == TargetPlatform.android ||
            defaultTargetPlatform == TargetPlatform.iOS)) {
      try {
        final prefs = await SharedPreferences.getInstance();
        if (prefs.getBool('permissions_bienvenue_vues') != true) {
          return const PermissionsWelcomePage();
        }
        if (defaultTargetPlatform == TargetPlatform.android &&
            prefs.getBool('ouverture_vue') != true) {
          return const OuverturePage();
        }
      } catch (_) {}
      return const ProfilePage(initialRegister: false);
    }
    return _accueilOuConnexion();
  }

  Future<void> _terminer() async {
    if (_termine) return;
    _termine = true;
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(kPresentationApresInscriptionFlag, true);
      if (widget.premiereInstallation) {
        await prefs.setBool(kPresentationPremiereInstallationFlag, true);
      }
    } catch (_) {}
    if (!mounted) return;
    // Première installation, carte 71 : la page a remplacé
    // l'écran de démarrage, il n'y a rien à refermer en dessous,
    // elle est donc remplacée par la suite, connexion et
    // inscription. En relecture ou après inscription, simple
    // fermeture, comme avant.
    if (widget.premiereInstallation) {
      final next = await _destinationApresPresentation();
      if (!mounted) return;
      Navigator.of(context).pushReplacement(
        PageRouteBuilder(
          transitionDuration: Duration.zero,
          pageBuilder: (_, __, ___) => next,
          transitionsBuilder: (_, __, ___, child) => child,
        ),
      );
      return;
    }
    Navigator.of(context).pop();
  }

  void _suivant() {
    if (_index >= 5) {
      _terminer();
    } else {
      _controleur.nextPage(
          duration: const Duration(milliseconds: 300), curve: Curves.easeOut);
    }
  }

  // Miniature d'un écran réel, carte 99, 8 nov. 2026 : un petit
  // cadre téléphone refonte smart, dessiné par l'application
  // elle-même, sans fichier image, sans nouvelle dépendance. En
  // haut, la barre de l'application ; au milieu, les traits de
  // l'interface réelle de l'écran ; en bas, la barre des 5 onglets,
  // l'onglet de l'écran en bleu, les autres en gris.
  Widget _cadreTelephone({required int onglet, required Widget corps}) {
    const onglets = [
      Icons.home_outlined,
      Icons.menu_book_outlined,
      LucideIcons.bookmark,
      Icons.group_outlined,
      Icons.badge_outlined
    ];
    return Container(
      width: 220,
      height: 300,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Cp.navy, width: 2),
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(22),
        child: Column(children: [
          Container(
            width: double.infinity,
            color: Cp.navy,
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
            child: Row(children: [
              Container(
                width: 16,
                height: 16,
                decoration:
                    const BoxDecoration(color: Cp.gold, shape: BoxShape.circle),
                child: const Center(
                    child: Text('CP',
                        style: TextStyle(
                            color: Cp.navy,
                            fontSize: 7,
                            fontWeight: FontWeight.w800))),
              ),
              const SizedBox(width: 6),
              const Expanded(
                child: Text('CONNEXION PROPHÉTIQUE',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        color: Colors.white,
                        fontSize: 8,
                        fontWeight: FontWeight.w700)),
              ),
            ]),
          ),
          Expanded(
              child: Padding(padding: const EdgeInsets.all(10), child: corps)),
          Container(
            decoration: const BoxDecoration(
                border: Border(top: BorderSide(color: Cp.line))),
            padding: const EdgeInsets.symmetric(vertical: 6),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                for (var i = 0; i < onglets.length; i++)
                  Icon(onglets[i],
                      size: 18, color: i == onglet ? Cp.goldDeep : Cp.inkMuted),
              ],
            ),
          ),
        ]),
      ),
    );
  }

  // Un trait de texte de la miniature, largeur en pixels.
  Widget _trait(double largeur, {Color couleur = Cp.line, double hauteur = 8}) {
    return Align(
      alignment: Alignment.centerLeft,
      child: Container(
          width: largeur,
          height: hauteur,
          decoration: BoxDecoration(
              color: couleur, borderRadius: BorderRadius.circular(4))),
    );
  }

  Widget _ecran(
      {required int onglet,
      required Widget apercu,
      required String titre,
      required String quoi,
      required String comment}) {
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(Cp.s2, Cp.s2, Cp.s2, Cp.s2),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          const SizedBox(height: Cp.s2),
          _cadreTelephone(onglet: onglet, corps: apercu),
          const SizedBox(height: Cp.s2),
          Text(titre,
              textAlign: TextAlign.center,
              style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: Cp.s2),
          Text(quoi,
              textAlign: TextAlign.center,
              style: Theme.of(context).textTheme.bodyMedium),
          const SizedBox(height: Cp.s1),
          Text(comment,
              textAlign: TextAlign.center,
              style: Theme.of(context).textTheme.bodyMedium),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: widget.revoir,
      child: Scaffold(
        backgroundColor: Cp.paper,
        body: SafeArea(
          child: Column(
            children: [
              Align(
                alignment: Alignment.centerRight,
                child:
                    TextButton(onPressed: _terminer, child: Text(tr('Passer'))),
              ),
              Expanded(
                child: PageView(
                  controller: _controleur,
                  onPageChanged: (i) => setState(() => _index = i),
                  children: [
                    // Carte 99, 8 nov. 2026 : 7 écrans, interface par
                    // interface, image par image, comme DoorDash pour
                    // un premier inscrit. Chaque écran montre une
                    // miniature de la vraie interface, dessinée par
                    // l'application elle-même, puis un titre court,
                    // une phrase pour dire ce que c'est, une phrase
                    // pour dire comment l'utiliser.
                    _ecran(
                      onglet: 0,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  color: Cp.gold.withValues(alpha: 0.15),
                                  borderRadius: BorderRadius.circular(12)),
                              padding: const EdgeInsets.all(10),
                              child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    _trait(120,
                                        couleur: Cp.goldDeep, hauteur: 10),
                                    const SizedBox(height: 6),
                                    _trait(160),
                                    const SizedBox(height: 4),
                                    _trait(140),
                                  ]),
                            ),
                            const SizedBox(height: 10),
                            const Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceEvenly,
                                children: [
                                  Icon(Icons.menu_book_outlined,
                                      color: Cp.goldDeep, size: 20),
                                  Icon(Icons.play_circle_outlined,
                                      color: Cp.goldDeep, size: 20),
                                  Icon(Icons.share_outlined,
                                      color: Cp.goldDeep, size: 20),
                                ]),
                            const SizedBox(height: 10),
                            _trait(170),
                            const SizedBox(height: 4),
                            _trait(150),
                          ]),
                      titre: tr('Accueil'),
                      quoi: tr(
                          'Tout commence ici : ta méditation du jour et tes actualités.'),
                      comment: tr(
                          'Lis la méditation en entier, écoute-la, puis partage-la.'),
                    ),
                    _ecran(
                      onglet: 1,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            _trait(110, couleur: Cp.navy, hauteur: 11),
                            const SizedBox(height: 10),
                            _trait(170),
                            const SizedBox(height: 5),
                            _trait(165),
                            const SizedBox(height: 5),
                            _trait(175),
                            const SizedBox(height: 5),
                            _trait(150),
                            const SizedBox(height: 5),
                            _trait(170),
                            const SizedBox(height: 5),
                            _trait(90, couleur: Cp.goldDeep, hauteur: 9),
                          ]),
                      titre: tr('Bible'),
                      quoi:
                          tr('La Bible complète, Louis Segond et King James.'),
                      comment: tr(
                          'Lis en texte continu, cherche un passage, touche un mot pour son sens.'),
                    ),
                    _ecran(
                      onglet: 2,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(children: [
                              const Icon(Icons.play_circle_outlined,
                                  color: Cp.goldDeep, size: 34),
                              const SizedBox(width: 8),
                              Expanded(
                                  child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                    _trait(110, hauteur: 10),
                                    const SizedBox(height: 5),
                                    _trait(80),
                                  ])),
                            ]),
                            const SizedBox(height: 12),
                            Row(children: [
                              Container(
                                  width: 34,
                                  height: 48,
                                  decoration: BoxDecoration(
                                      color: Cp.navy,
                                      borderRadius: BorderRadius.circular(4))),
                              const SizedBox(width: 8),
                              Expanded(
                                  child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                    _trait(100, hauteur: 10),
                                    const SizedBox(height: 5),
                                    _trait(70),
                                  ])),
                            ]),
                            const SizedBox(height: 12),
                            _trait(160),
                          ]),
                      titre: tr('Librairie'),
                      quoi: tr('Les enseignements à écouter et les livres.'),
                      comment: tr(gardeIosPaiementsActive
                          ? 'Écoute un enseignement et lis les livres reconnus par ton compte.'
                          : 'Écoute un enseignement, achète un livre comme LE VOYAGEUR à 500 FCFA.'),
                    ),
                    _ecran(
                      onglet: 3,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  color: Cp.navy,
                                  borderRadius: BorderRadius.circular(12)),
                              padding: const EdgeInsets.all(10),
                              child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    const Text('KAIROS 2027',
                                        style: TextStyle(
                                            color: Cp.gold,
                                            fontSize: 12,
                                            fontWeight: FontWeight.w800)),
                                    const SizedBox(height: 6),
                                    _trait(130, couleur: Colors.white70),
                                    const SizedBox(height: 4),
                                    _trait(100, couleur: Colors.white70),
                                  ]),
                            ),
                            const SizedBox(height: 10),
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  color: Cp.gold,
                                  borderRadius: BorderRadius.circular(20)),
                              padding: const EdgeInsets.symmetric(vertical: 8),
                              child: Center(
                                  child: Text(tr('S’inscrire'),
                                      style: const TextStyle(
                                          color: Cp.navy,
                                          fontSize: 11,
                                          fontWeight: FontWeight.w800))),
                            ),
                            const SizedBox(height: 10),
                            _trait(150),
                          ]),
                      titre: tr('Structure'),
                      quoi: tr(
                          'Établissements, camps et présences, tout est ici.'),
                      comment: tr(gardeIosPaiementsActive
                          ? 'Retrouve les camps et ton inscription reconnue par ton compte.'
                          : 'Inscris-toi : ton pass se crée quand le total est payé.'),
                    ),
                    _ecran(
                      onglet: 4,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  color: Cp.navy,
                                  borderRadius: BorderRadius.circular(12),
                                  border: Border.all(color: Cp.gold)),
                              padding: const EdgeInsets.all(10),
                              child: Column(children: [
                                Row(children: [
                                  Container(
                                    width: 26,
                                    height: 26,
                                    decoration: const BoxDecoration(
                                        color: Cp.gold, shape: BoxShape.circle),
                                    child: const Center(
                                        child: Text('CP',
                                            style: TextStyle(
                                                color: Cp.navy,
                                                fontSize: 9,
                                                fontWeight: FontWeight.w800))),
                                  ),
                                  const SizedBox(width: 8),
                                  Expanded(
                                      child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                        _trait(90, couleur: Colors.white),
                                        const SizedBox(height: 4),
                                        _trait(70, couleur: Cp.gold),
                                      ])),
                                ]),
                                const SizedBox(height: 10),
                                Row(children: [
                                  Container(
                                    width: 40,
                                    height: 40,
                                    color: Colors.white,
                                    padding: const EdgeInsets.all(3),
                                    child: Column(
                                        mainAxisAlignment:
                                            MainAxisAlignment.spaceBetween,
                                        children: [
                                          Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                              ]),
                                          Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Colors.white),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                              ]),
                                          Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                                Container(
                                                    width: 10,
                                                    height: 10,
                                                    color: Cp.navy),
                                              ]),
                                        ]),
                                  ),
                                  const SizedBox(width: 8),
                                  Expanded(
                                      child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                        _trait(90, couleur: Colors.white70),
                                        const SizedBox(height: 4),
                                        _trait(70, couleur: Colors.white70),
                                      ])),
                                ]),
                              ]),
                            ),
                            const SizedBox(height: 10),
                            _trait(150),
                          ]),
                      titre: tr('Carte de membre'),
                      quoi: tr(
                          'Ta carte, ton matricule et ton QR, rien d’autre.'),
                      comment: tr(
                          'Ta carte numérique et ton QR sont gratuits et actifs immédiatement.'),
                    ),
                    _ecran(
                      onglet: -1,
                      apercu: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            _trait(100, couleur: Cp.navy, hauteur: 11),
                            const SizedBox(height: 10),
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  border: Border.all(color: Cp.line),
                                  borderRadius: BorderRadius.circular(12)),
                              padding: const EdgeInsets.all(10),
                              child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                        gardeIosPaiementsActive
                                            ? tr('Entraide')
                                            : '1 000 FCFA',
                                        style: const TextStyle(
                                            color: Cp.navy,
                                            fontSize: 16,
                                            fontWeight: FontWeight.w800)),
                                    const SizedBox(height: 4),
                                    _trait(110),
                                  ]),
                            ),
                            const SizedBox(height: 10),
                            Container(
                              width: double.infinity,
                              decoration: BoxDecoration(
                                  color: Cp.gold,
                                  borderRadius: BorderRadius.circular(20)),
                              padding: const EdgeInsets.symmetric(vertical: 8),
                              child: Center(
                                  child: Text(
                                      tr(gardeIosPaiementsActive
                                          ? 'Voir l’entraide'
                                          : 'Donner par Wave'),
                                      style: const TextStyle(
                                          color: Cp.navy,
                                          fontSize: 11,
                                          fontWeight: FontWeight.w800))),
                            ),
                          ]),
                      titre: tr('Donner'),
                      quoi: tr(gardeIosPaiementsActive
                          ? 'L’entraide et les demandes privées.'
                          : 'Les dons, dîmes et offrandes.'),
                      comment: tr(gardeIosPaiementsActive
                          ? texteAccesCompteIos
                          : 'Donne par Wave : le montant est affiché avant l’ouverture, la structure valide après contrôle.'),
                    ),
                  ],
                ),
              ),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  for (var i = 0; i < 6; i++)
                    Container(
                      margin: const EdgeInsets.symmetric(horizontal: 4),
                      width: _index == i ? 24 : 8,
                      height: 8,
                      decoration: BoxDecoration(
                        color: _index == i ? Cp.navy : Cp.line,
                        borderRadius: BorderRadius.circular(4),
                      ),
                    ),
                ],
              ),
              const SizedBox(height: Cp.s2),
              Padding(
                padding: const EdgeInsets.fromLTRB(Cp.s2, 0, Cp.s2, Cp.s2),
                child: SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: FilledButton(
                    onPressed: _suivant,
                    child: Text(_index >= 5 ? tr('Commencer') : tr('Suivant')),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// Navigation par largeur, 17 nov. 2026, corrigé : sur écran
class ProfilePage extends StatefulWidget {
  const ProfilePage({super.key, this.initialRegister = true, this.maintenant});
  final bool initialRegister;

  /// Heure locale de la salutation, null en usage réel.
  /// Les tests la fixent pour des captures stables.
  final DateTime? maintenant;

  @override
  State<ProfilePage> createState() => _ProfilePageState();
}

/// Indicatifs de tous les pays : la liste vit dans
/// lib/indicatif_pays.dart, +225 d'abord, +1 Canada et
/// États-Unis juste après, lot C comptes, 12 déc. 2026.
List<(String, String)> countryCodes() => codesIndicatifs();

/// Normalisation d'un numéro, correctif 4 nov. 2026 : le numéro
/// est gardé tel que tapé, espaces, tirets, points et parenthèses
/// retirés, 00 initial remplacé par +, 0 de tronc après l'indicatif
/// CONSERVÉ, par exemple +225 07 49 36 94 33 devient +2250749369433.
/// Le serveur compare les deux formes, avec et sans 0, pour la
/// connexion, l'unicité et les recherches, sans créer de doublon.
/// Un e-mail est renvoyé tel quel, AVANT toute normalisation :
/// le test sur '@' se fait sur le texte brut, sinon la suppression
/// des points casserait l'e-mail, axelanibe1@gmail.com devenait
/// axelanibe1@gmailcom et la connexion par e-mail échouait en 401
/// même avec le bon mot de passe (carte 46).
String normalizePhone(String raw, String dialCode) {
  final brut = raw.trim();
  if (brut.contains('@')) return brut;
  final cleaned = brut.replaceAll(RegExp(r'[\s\-\.\(\)]'), '');
  if (cleaned.isEmpty) return cleaned;
  var digits = cleaned;
  if (digits.startsWith('00')) digits = '+${digits.substring(2)}';
  if (digits.startsWith('+')) return digits;
  return '$dialCode$digits';
}

/// Nom complet en deux mots minimum, carte 101, 8 nov. 2026 : un
/// seul mot ne suffit pas pour identifier la personne, « Axel »
/// est refusé, « Axel Anibe » passe. Même règle côté serveur, à
/// l'inscription et à l'import. Les comptes déjà inscrits avec un
/// seul nom ne sont ni bloqués ni supprimés.
bool nomCompletDeuxMots(String nom) {
  final mots = nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty);
  return mots.length >= 2;
}

/// Nom complet en majuscules, carte 125, 10 nov. 2026 : tous les
/// noms et prénoms sont en majuscules au moment de l'inscription,
/// décision d'Axel. Espaces superflus réduits à un seul, accents
/// gardés, « Élodie Martin » devient « ÉLODIE MARTIN ». Même règle
/// côté serveur, à l'inscription, à l'import et à la correction.
String nomCompletMajuscules(String nom) {
  return nom.trim().replaceAll(RegExp(r'\s+'), ' ').toUpperCase();
}

/// Force du mot de passe à l'inscription, refonte du
/// 22 déc. 2026 : repère visuel seulement, barre et libellé
/// Faible, Moyen ou Fort. La règle qui bloque reste celle
/// des 8 caractères minimum, inchangée. Fonction pure :
/// moins de 8 caractères, ou une seule famille de
/// caractères sous 12, faible ; 12 caractères et trois
/// familles, ou quatre familles dès 8, fort ; sinon moyen.
enum ForceMotDePasse { faible, moyen, fort }

ForceMotDePasse forceMotDePasse(String motDePasse) {
  if (motDePasse.length < 8) return ForceMotDePasse.faible;
  var familles = 0;
  if (RegExp(r'[a-zà-ÿ]').hasMatch(motDePasse)) familles++;
  if (RegExp(r'[A-ZÀ-Ÿ]').hasMatch(motDePasse)) familles++;
  if (RegExp(r'[0-9]').hasMatch(motDePasse)) familles++;
  if (RegExp(r'[^A-Za-zÀ-ÿ0-9]').hasMatch(motDePasse)) familles++;
  if (familles >= 4) return ForceMotDePasse.fort;
  if (motDePasse.length >= 12 && familles >= 3) {
    return ForceMotDePasse.fort;
  }
  if (motDePasse.length < 12 && familles <= 1) {
    return ForceMotDePasse.faible;
  }
  return ForceMotDePasse.moyen;
}

// Profil : bleu foncé refonte smart sur surfaces générales.
class _ProfilePageState extends State<ProfilePage> {
  @override
  void initState() {
    super.initState();
    // Maquette du 12 déc. 2026 : indicatif +225 par défaut,
    // Côte d'Ivoire en tête de liste. +1, +33 et les autres
    // restent en choix dans la feuille de recherche. Aucun
    // indicatif étranger ne s'impose à l'ouverture.
    _codesIndicatif = countryCodes();
    _indicatifIndex = 0;
    _dialCode = _codesIndicatif.first.$1;
    // Mode initial, 1er nov. 2026 : l'écran d'ouverture choisit
    // le mode (inscription ou connexion) ; les appels existants
    // sans paramètre ouvrent la connexion.
    _register = widget.initialRegister;
    // Erreurs sous les champs et force du mot de passe,
    // refonte du 22 déc. 2026 : la saisie efface l'erreur
    // du champ touché et met la barre à jour en direct.
    _identifiant.addListener(_surSaisieIdentifiant);
    _password.addListener(_surSaisieMotDePasse);
    // Première phrase du jour, rotation ensuite.
    _indexPhrase = (_maintenant.day + _maintenant.month) %
        kPhrasesValorisantesConnexion.length;
  }

  DateTime get _maintenant => widget.maintenant ?? DateTime.now();

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Rotation douce seulement sans mouvement réduit.
    if (MediaQuery.disableAnimationsOf(context)) {
      _minuteurPhrase?.cancel();
      _minuteurPhrase = null;
    } else {
      _minuteurPhrase ??=
          Timer.periodic(const Duration(seconds: 6), (_) => _avancerPhrase());
    }
  }

  void _avancerPhrase() {
    if (!mounted) return;
    setState(() => _indexPhrase =
        (_indexPhrase + 1) % kPhrasesValorisantesConnexion.length);
  }

  void _toucherPhrase() {
    _avancerPhrase();
    // Le toucher relance le délai, jamais de saut double.
    if (!MediaQuery.disableAnimationsOf(context)) {
      _minuteurPhrase?.cancel();
      _minuteurPhrase =
          Timer.periodic(const Duration(seconds: 6), (_) => _avancerPhrase());
    }
  }

  // Inscription et connexion serveur, comme sur la version web :
  // le matricule vient du serveur, jamais d'un compteur local.
  // Fonction et ministère n'existent pas côté serveur : ils restent
  // conservés sur cet appareil seulement.
  late bool _register;
  // Lot C, 11 déc. 2026 : deux parcours d'inscription.
  // Découvrir, compte visiteur, e-mail et code, sans
  // matricule, sans établissement obligatoire. Devenir
  // membre, demande avec établissement, validation du
  // Bureau, matricule et carte après validation seulement.
  String _parcours = 'decouvrir';
  bool _busy = false;
  // Connexion Google, 5 déc. 2026 : vrai pendant le choix du
  // compte Google et l'appel au serveur, le bouton est grisé.
  bool _googleEnCours = false;
  // Case « Rester connecté », 29 oct. 2026, cochée par défaut :
  // décochée, les jetons ne sont pas enregistrés sur l'appareil
  // et la prochaine ouverture complète exige une reconnexion.
  bool _rememberMe = true;
  bool _showPassword = false;
  // Champ unique d'identification, lot C comptes, 12 déc.
  // 2026 : indicatif +225 d'abord, +1 en choix, une lettre
  // bascule en e-mail et masque l'indicatif, champ vidé
  // l'indicatif revient. Échec Google : l'erreur montre
  // Réessayer et Continuer par e-mail, sans mot technique.
  bool _erreurGoogle = false;
  // Mot valorisant sous la salutation, rotation douce.
  int _indexPhrase = 0;
  Timer? _minuteurPhrase;
  final _focusIdentifiant = FocusNode();
  ModeIdentifiant _modeIdentifiant = ModeIdentifiant.neutre;
  String? _fonctionChoisie;
  // Pays de résidence, carte 64, 6 nov. 2026 : choisi par le
  // membre dans la liste fermée du modèle Bureau, jamais
  // deviné, jamais prérempli. Null veut dire non renseigné.
  String? _paysResidence;
  String _dialCode = '+225';
  // Carte 87 : pays détecté, code ISO ou null, et liste des
  // indicatifs avec le pays détecté en tête, figée à
  // l'ouverture du formulaire. Le menu utilise l'index de
  // l'entrée pour valeur, car le Canada et les États-Unis
  // partagent +1 : deux entrées ne peuvent pas avoir la même
  // valeur dans un menu déroulant.
  List<(String, String)> _codesIndicatif = countryCodes();
  int _indicatifIndex = 0;
  final _name = TextEditingController();
  final _identifiant = TextEditingController();
  final _password = TextEditingController();
  String? _etab;
  // Erreur globale, serveur ou Google, gardée en bas du
  // formulaire. Les erreurs de saisie vivent sous leur
  // champ, refonte du 22 déc. 2026, jamais en doublon.
  String? _error;
  String? _erreurIdentifiant;
  String? _erreurMotDePasse;

  void _surSaisieIdentifiant() {
    if (_erreurIdentifiant != null && mounted) {
      setState(() => _erreurIdentifiant = null);
    }
  }

  void _surSaisieMotDePasse() {
    if (!mounted) return;
    // Inscription : la barre de force suit chaque frappe.
    // Connexion : seul l'effacement de l'erreur compte.
    if (_register || _erreurMotDePasse != null) {
      setState(() => _erreurMotDePasse = null);
    }
  }

  @override
  void dispose() {
    _minuteurPhrase?.cancel();
    _name.dispose();
    _focusIdentifiant.dispose();
    _identifiant.removeListener(_surSaisieIdentifiant);
    _password.removeListener(_surSaisieMotDePasse);
    _identifiant.dispose();
    _password.dispose();
    super.dispose();
  }

  // Champ moderne bleu doux blanc, refonte du 22 déc. 2026 :
  // fond doux sur la carte blanche, bordure fine, focus
  // bleu, erreur rouge sous le champ concerné.
  InputDecoration _dec(String label) => InputDecoration(
        labelText: label,
        filled: true,
        fillColor: reglageTheme.sombreEffectif
            ? PaletteNouvelle.fondDouxSombre
            : PaletteNouvelle.surface,
        labelStyle: TextStyle(
            color: reglageTheme.sombreEffectif
                ? PaletteNouvelle.encreSombre
                : PaletteNouvelle.encre),
        helperStyle: TextStyle(
            color: reglageTheme.sombreEffectif
                ? PaletteNouvelle.douxSombre
                : PaletteNouvelle.gris),
        errorStyle:
            const TextStyle(color: Cp.danger, fontWeight: FontWeight.w600),
        border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(Cp.radiusTile),
            borderSide: BorderSide(
                color: reglageTheme.sombreEffectif
                    ? PaletteNouvelle.ligneSombre
                    : PaletteNouvelle.bordureForte)),
        enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(Cp.radiusTile),
            borderSide: BorderSide(
                color: reglageTheme.sombreEffectif
                    ? PaletteNouvelle.ligneSombre
                    : PaletteNouvelle.bordureForte)),
        focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(Cp.radiusTile),
            borderSide:
                const BorderSide(color: PaletteNouvelle.bleu, width: 1.5)),
        errorBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(Cp.radiusTile),
            borderSide: const BorderSide(color: Cp.danger)),
        focusedErrorBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(Cp.radiusTile),
            borderSide: const BorderSide(color: Cp.danger, width: 1.5)),
      );

  // Choix d'une fonction sans longue liste, 28 oct. 2026 : un
  // seul champ compact, qui ouvre une feuille avec un champ de
  // recherche et la liste filtrée, défilement rapide, coche sur
  // la fonction choisie, une seule fonction possible, jamais de
  // texte libre, pour respecter la liste fermée.
  Future<void> _pickFonction() async {
    var query = '';
    final chosen = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Cp.paper,
      shape: const RoundedRectangleBorder(
          borderRadius:
              BorderRadius.vertical(top: Radius.circular(Cp.radiusCard))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
        final filtered = query.isEmpty
            ? kFonctions
            : kFonctions
                .where((f) => sansAccents(f).contains(sansAccents(query)))
                .toList();
        // Feuille haute, 29 oct. 2026 : 85 % de la hauteur de
        // l'écran, pour montrer beaucoup plus d'éléments que
        // l'ancienne hauteur fixe de 420 px, qui ouvrait la
        // feuille trop bas sur les grands téléphones. La
        // recherche reste visible en haut, la liste défile dedans.
        return SizedBox(
          height: MediaQuery.of(ctx).size.height * 0.85,
          child: Padding(
            padding: EdgeInsets.fromLTRB(Cp.s2, Cp.s2, Cp.s2,
                MediaQuery.of(ctx).viewInsets.bottom + Cp.s2),
            child: Column(children: [
              Text(tr('Fonction'),
                  style: Theme.of(ctx)
                      .textTheme
                      .titleMedium
                      ?.copyWith(fontWeight: FontWeight.w800, color: Cp.navy)),
              const SizedBox(height: Cp.s1),
              TextField(
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.search_outlined),
                  hintText: tr('Rechercher une fonction'),
                  filled: true,
                  fillColor: Cp.card,
                  border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(Cp.radiusTile)),
                ),
                onChanged: (v) => setS(() => query = v),
              ),
              const SizedBox(height: Cp.s1),
              Expanded(
                child: filtered.isEmpty
                    ? Center(child: Text(tr('Aucune fonction trouvée.')))
                    : ListView(children: [
                        for (final f in filtered)
                          ListTile(
                            title: Text(f,
                                style: const TextStyle(
                                    fontSize: 17,
                                    fontWeight: FontWeight.w600,
                                    color: Cp.navy,
                                    letterSpacing: 0.2)),
                            trailing: f == _fonctionChoisie
                                ? const Icon(Icons.check,
                                    color: PaletteNouvelle.bleuFonce)
                                : null,
                            onTap: () => Navigator.pop(ctx, f),
                          ),
                      ]),
              ),
            ]),
          ),
        );
      }),
    );
    if (chosen != null) setState(() => _fonctionChoisie = chosen);
  }

  /// Connexion Google, 5 déc. 2026 : choix du compte Google,
  /// puis jetons de la structure, comme après login(). Sans
  /// fusion automatique : sur 409, le membre choisit de lier
  /// son compte existant ou de créer un compte séparé ; sur
  /// 422, le nom complet Google est incomplet, à saisir.
  Future<void> _seConnecterGoogle() async {
    final google = ConnexionGoogle();
    if (!google.configuree) {
      setState(() {
        _error =
            tr('À configurer : la connexion Google n’est pas encore activée.');
        _erreurIdentifiant = null;
        _erreurMotDePasse = null;
      });
      return;
    }
    setState(() {
      _googleEnCours = true;
      _error = null;
      _erreurGoogle = false;
      _erreurIdentifiant = null;
      _erreurMotDePasse = null;
    });
    CompteGoogle? compteChoisi;
    try {
      final compte = await google.seConnecter();
      if (compte == null) {
        if (mounted) toast(context, tr('Connexion Google annulée.'));
        return;
      }
      compteChoisi = compte;
      final data = await api.connexionGoogle(
        idToken: compte.idToken,
        nomComplet: compte.nom,
        rememberMe: _rememberMe,
      );
      await _terminerConnexionGoogle(data, compte);
    } on ApiException catch (e) {
      if (!mounted) return;
      if (e.status == 409 && compteChoisi != null) {
        await _proposerChoixFusion(compteChoisi);
      } else if (e.status == 422 && compteChoisi != null) {
        await _demanderNomComplet(compteChoisi);
      } else {
        setState(() {
          _error = tr(messageErreurHumaineAuth(e.message));
          _erreurGoogle = true;
        });
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _error = tr(
              'Google n’a pas pu confirmer votre compte. Réessayez, ou continuez par e-mail.');
          _erreurGoogle = true;
        });
      }
    } finally {
      if (mounted) setState(() => _googleEnCours = false);
    }
  }

  /// Suite commune après POST /auth/google réussi : second
  /// pas 2FA, changement de mot de passe temporaire,
  /// suppression à annuler, puis profil et racine, comme
  /// après login(). Renvoie faux quand le membre s'arrête.
  Future<bool> _terminerConnexionGoogle(
      Map<String, dynamic> data, CompteGoogle compte) async {
    final issue = interpreterReponseGoogle(data);
    if (issue == IssueConnexionGoogle.doubleAuthentification) {
      final confirme = await Navigator.of(context).push<bool>(
        MaterialPageRoute(
          builder: (_) => Connexion2faPage(
            identifiant: (data['identifiant'] ?? compte.email).toString(),
          ),
        ),
      );
      if (confirme != true) return false;
    } else if (issue == IssueConnexionGoogle.motDePasseTemporaire) {
      try {
        await motDePasseForce.loadLibrary();
      } catch (_) {
        toast(context,
            tr('Impossible de charger cette page. Vérifiez votre connexion, puis réessayez.'));
        return false;
      }
      final changed = await Navigator.of(context).push<bool>(
        MaterialPageRoute(builder: (_) => motDePasseForce.ForcedPasswordPage()),
      );
      if (changed != true) return false;
    }
    Map<String, dynamic> moi;
    final m = data['membre'];
    if (m is Map<String, dynamic>) {
      moi = m;
    } else {
      moi = await api.fetchMoi();
    }
    if (issue == IssueConnexionGoogle.suppressionDemandee) {
      final annulee = await _proposerAnnulationSuppression();
      if (!annulee) {
        app.logout();
        if (mounted) {
          Navigator.of(context).pushAndRemoveUntil(
            MaterialPageRoute(builder: (_) => const ProfilePage()),
            (_) => false,
          );
        }
        return false;
      }
    }
    await app.setServerMember(moi, fonction: '', photoPath: '');
    unawaited(app.syncFromServer());
    if (mounted) {
      Navigator.of(context).pushAndRemoveUntil(
        MaterialPageRoute(builder: (_) => _racineNouvelle()),
        (_) => false,
      );
    }
    return true;
  }

  /// Conflit Google, 5 déc. 2026 : un compte existe déjà avec
  /// cet e-mail, jamais de fusion silencieuse. Lier demande
  /// le mot de passe du compte existant, preuve qu'il est à
  /// lui. Créer un compte séparé bascule vers l'inscription,
  /// nom prérempli, e-mail à saisir, autre que celui de Google.
  Future<void> _proposerChoixFusion(CompteGoogle compte) async {
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (ctx) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              title: Text(tr('Un compte existe déjà avec cet e-mail.')),
              subtitle: Text(compte.email),
            ),
            ListTile(
              leading: const Icon(Icons.link_outlined),
              title: Text(tr('Lier à mon compte existant')),
              subtitle:
                  Text(tr('Ton compte Google sera lié à ton compte existant.')),
              onTap: () => Navigator.pop(ctx, 'lier'),
            ),
            ListTile(
              leading: const Icon(Icons.person_add_outlined),
              title: Text(tr('Créer un compte séparé')),
              subtitle: Text(tr('Crée un compte séparé avec un autre e-mail.')),
              onTap: () => Navigator.pop(ctx, 'separe'),
            ),
          ],
        ),
      ),
    );
    if (choix == 'separe') {
      setState(() {
        _register = true;
        _name.text = compte.nom;
        _identifiant.text = '';
        _error = null;
      });
      return;
    }
    if (choix != 'lier' || !mounted) return;
    final motDePasse = TextEditingController();
    try {
      final confirmer = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Lier à mon compte existant')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(tr(
                  'Saisis le mot de passe de ton compte existant pour le lier à Google.')),
              const SizedBox(height: Cp.s2),
              TextField(
                controller: motDePasse,
                obscureText: true,
                decoration: _dec(tr('Mot de passe')),
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(tr('Annuler'))),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(tr('Lier'))),
          ],
        ),
      );
      if (confirmer != true || !mounted) return;
      try {
        final data = await api.connexionGoogle(
          idToken: compte.idToken,
          choix: 'lier',
          motDePasse: motDePasse.text,
          rememberMe: _rememberMe,
        );
        await _terminerConnexionGoogle(data, compte);
      } on ApiException catch (e) {
        if (mounted)
          setState(() => _error = tr(messageErreurHumaineAuth(e.message)));
      } catch (_) {
        if (mounted) {
          setState(() => _error = tr(
              'Serveur injoignable. Vérifiez votre connexion, puis réessayez. Aucun compte local n’est créé.'));
        }
      }
    } finally {
      motDePasse.dispose();
    }
  }

  /// Nom complet Google incomplet, 5 déc. 2026 : le serveur
  /// exige prénom et nom pour créer le compte et le matricule.
  /// Le membre saisit son nom complet, puis la connexion reprend.
  Future<void> _demanderNomComplet(CompteGoogle compte) async {
    final nom = TextEditingController(text: compte.nom);
    try {
      final confirmer = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Nom et prénom')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(tr('Nom complet incomplet : écris ton prénom et ton nom.')),
              const SizedBox(height: Cp.s2),
              TextField(
                controller: nom,
                textCapitalization: TextCapitalization.characters,
                decoration: _dec(tr('Nom et prénom')),
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(tr('Annuler'))),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(tr('Continuer'))),
          ],
        ),
      );
      if (confirmer != true || !mounted) return;
      try {
        final data = await api.connexionGoogle(
          idToken: compte.idToken,
          nomComplet: nom.text,
          rememberMe: _rememberMe,
        );
        await _terminerConnexionGoogle(data, compte);
      } on ApiException catch (e) {
        if (mounted)
          setState(() => _error = tr(messageErreurHumaineAuth(e.message)));
      } catch (_) {
        if (mounted) {
          setState(() => _error = tr(
              'Serveur injoignable. Vérifiez votre connexion, puis réessayez. Aucun compte local n’est créé.'));
        }
      }
    } finally {
      nom.dispose();
    }
  }

  /// Erreur de saisie de l'identifiant, refonte du
  /// 22 déc. 2026 : affichée sous le champ, jamais en
  /// doublon avec l'erreur globale. Null quand la saisie
  /// peut partir. Mêmes messages qu'avant, mêmes règles :
  /// e-mail obligatoire à l'inscription, e-mail ou numéro
  /// plausible en connexion.
  String? _erreurIdentifiantSaisie() {
    final saisie = _identifiant.text.trim();
    if (_register) {
      if (_modeIdentifiant == ModeIdentifiant.telephone) {
        return tr(
            'L’inscription demande un e-mail. Le code de vérification y est envoyé, un numéro seul ne suffit pas.');
      }
      if (saisie.isEmpty) return tr('Renseignez votre e-mail.');
      if (!identifiantEmailValide(saisie)) {
        return tr('Saisis un e-mail valide.');
      }
      return null;
    }
    switch (_modeIdentifiant) {
      case ModeIdentifiant.email:
        return identifiantEmailValide(saisie)
            ? null
            : tr('Vérifiez votre e-mail. Il semble incomplet.');
      case ModeIdentifiant.telephone:
        return identifiantTelephoneValide(saisie)
            ? null
            : tr('Vérifiez votre numéro. Il semble incomplet.');
      case ModeIdentifiant.neutre:
        return tr('Saisissez votre e-mail ou votre numéro.');
    }
  }

  Future<void> _submit() async {
    final password = _password.text;
    // Erreurs sous les champs, refonte du 22 déc. 2026 :
    // identifiant invalide et mot de passe trop court se
    // lisent sous le champ concerné, les deux ensemble si
    // besoin, sans message global en doublon. La règle
    // des 8 caractères ne vaut qu'à la création. En
    // connexion, on demande seulement le mot de passe.
    final erreurIdentifiant = _erreurIdentifiantSaisie();
    final erreurMotDePasse = _register
        ? (password.length < 8 ? tr('Choisissez au moins 8 caractères.') : null)
        : (password.isEmpty ? tr('Entrez votre mot de passe.') : null);
    if (erreurIdentifiant != null || erreurMotDePasse != null) {
      setState(() {
        _erreurIdentifiant = erreurIdentifiant;
        _erreurMotDePasse = erreurMotDePasse;
        _error = null;
        _erreurGoogle = false;
      });
      return;
    }
    _erreurGoogle = false;
    String? etabId;
    String etabName = '';
    if (_etab != null) {
      final found = app.etabs.where((e) => e.name == _etab).toList();
      if (found.isNotEmpty) {
        etabId = found.first.id;
        etabName = found.first.name;
      } else {
        etabName = _etab!;
      }
    }
    setState(() {
      _busy = true;
      _error = null;
      _erreurIdentifiant = null;
      _erreurMotDePasse = null;
    });
    try {
      Map<String, dynamic> moi;
      if (_register) {
        final name = nomCompletMajuscules(_name.text);
        final mail = _identifiant.text.trim();
        if (name.isEmpty)
          throw ApiException(tr('Renseignez votre nom complet.'));
        // Carte 101, 8 nov. 2026 : un seul mot ne suffit pas pour
        // identifier la personne, la demande n'est pas envoyée.
        if (!nomCompletDeuxMots(name))
          throw ApiException(tr('Écris ton prénom et ton nom.'));
        // E-mail obligatoire, règle du 7 déc. 2026 gardée,
        // lot C comptes : déjà vérifié sous le champ avant
        // l'envoi, refonte du 22 déc. 2026. Le code de
        // vérification part à l'e-mail, un numéro seul ne
        // suffit pas, et un ancien compte avec ce numéro se
        // connecte puis ajoute son e-mail, sans doublon.
        // Lot C : Découvrir n'exige ni établissement ni
        // fonction. Devenir membre demande l'établissement,
        // Plateforme exceptée, carte 83. La fonction est
        // facultative ici, elle se règle aussi au Profil.
        if (_parcours == 'decouvrir') {
          _etab = null;
          etabId = null;
          etabName = '';
        } else if (_fonctionChoisie == 'Plateforme') {
          _etab = null;
          etabId = null;
          etabName = '';
        } else if (_etab == null) {
          throw ApiException(tr('Choisissez votre établissement.'));
        }
        final created = await api.register(
          nomComplet: name,
          motDePasse: password,
          email: mail,
          etablissementId: etabId,
          fonction: _fonctionChoisie,
          paysResidence: _paysResidence,
          parcours: _parcours,
        );
        // MO-25, 22 nov. 2026 : vérification d'e-mail, le serveur
        // renvoie 202 avec verification_requise et l'e-mail, sans
        // jetons. L'écran de saisie du code s'ouvre, et sans code
        // validé on reste sur le formulaire.
        if (created['verification_requise'] == true) {
          final emailVerif = (created['email'] ?? mail).toString();
          final verifie = await Navigator.of(context).push<bool>(
            MaterialPageRoute(
              builder: (_) => VerificationEmailPage(email: emailVerif),
            ),
          );
          if (verifie != true) return;
        }
        final m = created['membre'];
        if (m is Map<String, dynamic>) {
          moi = {...m, 'etablissement': etabName};
        } else {
          moi = await api.fetchMoi();
        }
      } else {
        // Champ unique, lot C comptes : le mode déduit de la
        // saisie dit ce qui part, e-mail tel quel, numéro
        // normalisé avec l'indicatif choisi, +225 d'abord.
        final saisie = _identifiant.text.trim();
        // Saisie déjà vérifiée sous le champ avant l'envoi,
        // refonte du 22 déc. 2026 : ici, seule la forme
        // envoyée au serveur se décide.
        final String ident;
        switch (_modeIdentifiant) {
          case ModeIdentifiant.email:
          case ModeIdentifiant.neutre:
            ident = saisie;
          case ModeIdentifiant.telephone:
            ident = normalizePhone(saisie, _dialCode);
        }
        final logged =
            await api.login(ident, password, rememberMe: _rememberMe);
        // MO-25, 22 nov. 2026 : double authentification, le serveur
        // renvoie double_authentification_requise avec un identifiant,
        // sans jetons. L'écran de saisie du code s'ouvre, et sans code
        // validé on reste sur le formulaire.
        if (logged['double_authentification_requise'] == true) {
          final confirme = await Navigator.of(context).push<bool>(
            MaterialPageRoute(
              builder: (_) => Connexion2faPage(
                identifiant: (logged['identifiant'] ?? ident).toString(),
              ),
            ),
          );
          if (confirme != true) return;
        }
        // Temporaire, 29 oct. 2026 : le membre doit choisir un nouveau
        // mot de passe avant tout autre usage, sinon il reste bloqué
        // sur l'écran de changement.
        if (logged['mot_de_passe_temporaire'] == true) {
          try {
            await motDePasseForce.loadLibrary();
          } catch (_) {
            toast(context,
                tr('Impossible de charger cette page. Vérifiez votre connexion, puis réessayez.'));
            return;
          }
          final changed = await Navigator.of(context).push<bool>(
            MaterialPageRoute(
                builder: (_) => motDePasseForce.ForcedPasswordPage()),
          );
          if (changed != true) return;
        }
        moi = await api.fetchMoi();
        // Suppression douce, carte 92 : un compte desactive par
        // sa propre demande ne se reconnecte que pour annuler.
        // L'application montre seulement ce choix, jamais le
        // profil normal, tant que la suppression n'est pas annulee.
        if (logged['suppression_demandee'] == true ||
            _suppressionEnCours(moi)) {
          final annulee = await _proposerAnnulationSuppression();
          if (!annulee) {
            app.logout();
            return;
          }
          moi = await api.fetchMoi();
        }
      }
      // Lot C : compte visiteur, Découvrir ou demande en
      // attente du Bureau. Aucune fiche membre locale, aucun
      // matricule inventé, la racine publique s'ouvre, avec
      // l'invitation douce. Favoris, notes et progression de
      // l'appareil restent intacts sur le même compte.
      if (api.estVisiteur && (moi['matricule'] ?? '').toString().isEmpty) {
        unawaited(app.syncFromServer());
        if (mounted) {
          toast(
              context,
              _register && _parcours == 'membre'
                  ? tr(
                      'Demande envoyée. Le Bureau la valide, vous gardez l’accès public en attendant.')
                  : tr(
                      'Bienvenue. Le contenu public est ouvert, sans engagement.'));
          Navigator.of(context).pushAndRemoveUntil(
            MaterialPageRoute(builder: (_) => _racineNouvelle()),
            (_) => false,
          );
        }
        return;
      }
      await app.setServerMember(moi,
          fonction: _fonctionChoisie ?? '', photoPath: '');
      // Pays de résidence, cartes 64 et 127 : gardé en local après
      // l'inscription, en repli si la réponse ne le renvoie pas.
      if (_register && _paysResidence != null && _paysResidence!.isNotEmpty)
        app.setPaysResidence(_paysResidence!);
      // Programmer la notification locale si le jour J est dans les
      // 7 prochains jours.
      unawaited(scheduleBirthdayIfSoon());
      // La synchronisation des contenus publics se relance, avec le profil serveur.
      unawaited(app.syncFromServer());
      // Présentation après inscription, 3 nov. 2026 : seulement
      // quand ce formulaire vient de créer un compte (_register),
      // jamais en connexion, jamais pour un visiteur, et une
      // seule fois par appareil, grâce au drapeau vérifié ici.
      // La page elle-même marque le drapeau sur Passer ou sur
      // Commencer, puis revient ici, qui ferme le profil.
      if (_register && mounted) {
        try {
          final prefs = await SharedPreferences.getInstance();
          // Carte 99, 8 nov. 2026 : présentation APK seulement,
          // jamais sur le web, même juste après l'inscription.
          if (presentationActive(
              isWeb: kIsWeb,
              dejaVue:
                  prefs.getBool(kPresentationApresInscriptionFlag) == true)) {
            await Navigator.of(context).push(
              MaterialPageRoute(
                  builder: (_) => const PresentationApresInscriptionPage()),
            );
          }
        } catch (_) {}
        // Carte 83 : une fois l'inscription terminée, la
        // personne Plateforme souscrit à l'abonnement, 100 000
        // FCFA par an, paiement unique au moment de l'inscription.
        if (_fonctionChoisie == 'Plateforme') {
          go(context, PageAbonnement(service: ServiceT9Reel()));
        }
      }
      if (mounted) {
        Navigator.of(context).pushAndRemoveUntil(
          MaterialPageRoute(builder: (_) => _racineNouvelle()),
          (_) => false,
        );
      }
    } on ApiException catch (e) {
      if (mounted)
        setState(() => _error = tr(messageErreurHumaineAuth(e.message)));
    } catch (_) {
      if (mounted) {
        setState(() => _error = tr(
            'Serveur injoignable. Vérifiez votre connexion, puis réessayez. Aucun compte local n’est créé.'));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  bool _suppressionEnCours(Map<String, dynamic> moi) {
    final brut = moi['supprime_le'];
    if (brut is! String || brut.isEmpty) return false;
    final fin = DateTime.tryParse(brut);
    return fin != null && fin.isAfter(DateTime.now());
  }

  /// Apres une connexion pour annuler, carte 92 : un seul choix,
  /// annuler la suppression, ou se deconnecter. Renvoie vrai
  /// quand la suppression est annulee, faux sinon.
  Future<bool> _proposerAnnulationSuppression() async {
    final annulee = await showDialog<bool>(
      context: context,
      barrierDismissible: false,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Suppression demandée')),
        content: Text(tr(
            'Ton compte est désactivé pendant 30 jours. Tu peux annuler la suppression maintenant, ou te déconnecter.')),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Se déconnecter'))),
          FilledButton(
            onPressed: () async {
              try {
                await api.annulerSuppressionCompte();
                if (mounted)
                  toast(context,
                      tr('Suppression annulée. Ton compte est réactivé.'));
                if (ctx.mounted) Navigator.pop(ctx, true);
              } on ApiException catch (e) {
                if (mounted) toast(context, e.message);
                if (ctx.mounted) Navigator.pop(ctx, false);
              } catch (_) {
                if (mounted)
                  toast(context,
                      tr('Impossible d’annuler la suppression. Vérifie ta connexion, puis réessaie.'));
                if (ctx.mounted) Navigator.pop(ctx, false);
              }
            },
            child: Text(tr('Annuler la suppression')),
          ),
        ],
      ),
    );
    return annulee == true;
  }

  /// Mot valorisant sous la salutation, 18 déc. 2026 :
  /// pastille bleu pâle, cible 44, toucher avance, fondu
  /// doux sauf mouvement réduit, changement net alors.
  Widget _phraseValorisante(BuildContext context) {
    final reduit = MediaQuery.disableAnimationsOf(context);
    final phrase = tr(kPhrasesValorisantesConnexion[_indexPhrase]);
    return Align(
      alignment: Alignment.centerLeft,
      child: Semantics(
        button: true,
        label: phrase,
        hint: tr('Toucher pour un autre mot'),
        child: IntrinsicWidth(
          child: InkWell(
            key: const ValueKey('phraseValorisante'),
            onTap: _toucherPhrase,
            borderRadius: BorderRadius.circular(22),
            child: Container(
              constraints: const BoxConstraints(minHeight: 44),
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(22),
              ),
              child: AnimatedSwitcher(
                duration:
                    reduit ? Duration.zero : const Duration(milliseconds: 450),
                transitionBuilder: (child, animation) => FadeTransition(
                  opacity: animation,
                  child: SlideTransition(
                    position: Tween<Offset>(
                            begin: const Offset(0, 0.18), end: Offset.zero)
                        .animate(animation),
                    child: child,
                  ),
                ),
                child: Text(
                  phrase,
                  key: ValueKey('phrase-$_indexPhrase-$currentLang'),
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.accentTexte(context),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// Champ unique d'identification, lot C comptes, 12 déc.
  /// 2026 : indicatif +225 d'abord, +1 en choix dans la
  /// feuille, lettre tapée bascule en e-mail et masque
  /// l'indicatif, champ vidé l'indicatif revient.
  Widget _champIdentifiant() {
    return ChampIdentifiantConnexion(
      controller: _identifiant,
      codes: _codesIndicatif,
      indicatifIndex: _indicatifIndex,
      focusNode: _focusIdentifiant,
      // Erreur sous le champ, refonte du 22 déc. 2026 :
      // la décoration du parent porte le message, le
      // champ unique garde son indicatif intégré.
      decoration: (label) =>
          _dec(label).copyWith(errorText: _erreurIdentifiant),
      onIndicatifChanged: (index) => setState(() {
        _indicatifIndex = index;
        _dialCode = _codesIndicatif[index].$1;
      }),
      onModeChanged: (mode) {
        if (mounted && mode != _modeIdentifiant) {
          setState(() => _modeIdentifiant = mode);
        }
      },
    );
  }

  /// Barre de force du mot de passe, inscription seulement,
  /// refonte du 22 déc. 2026 : barre et libellé Faible,
  /// Moyen ou Fort, mis à jour à chaque frappe, fondu doux
  /// sauf mouvement réduit. Repère seulement, la règle
  /// des 8 caractères minimum reste la seule qui bloque.
  Widget _barreForceMotDePasse(BuildContext context) {
    final force = forceMotDePasse(_password.text);
    final (fraction, libelle, couleur) = switch (force) {
      ForceMotDePasse.faible => (
          1 / 3,
          tr('Mot de passe faible'),
          PaletteNouvelle.rougeBadge
        ),
      ForceMotDePasse.moyen => (
          2 / 3,
          tr('Mot de passe moyen'),
          CouleursTheme.accentIcone(context)
        ),
      ForceMotDePasse.fort => (
          1.0,
          tr('Mot de passe fort'),
          CouleursTheme.accentTexte(context)
        ),
    };
    final reduit = MediaQuery.disableAnimationsOf(context);
    return Semantics(
      liveRegion: true,
      label: libelle,
      child: Row(
        key: const ValueKey('forceMotDePasse'),
        children: [
          Expanded(
            child: TweenAnimationBuilder<double>(
              tween: Tween<double>(end: fraction),
              duration:
                  reduit ? Duration.zero : const Duration(milliseconds: 250),
              builder: (context, valeur, _) => ClipRRect(
                borderRadius: BorderRadius.circular(3),
                child: LinearProgressIndicator(
                  value: valeur,
                  minHeight: 6,
                  backgroundColor: CouleursTheme.pastille(context),
                  color: couleur,
                ),
              ),
            ),
          ),
          const SizedBox(width: 10),
          Text(libelle,
              style: TextStyle(
                  fontSize: 13, fontWeight: FontWeight.w700, color: couleur)),
        ],
      ),
    );
  }

  /// Panneau court, confidentialité et conditions : une
  /// ligne à l'écran, le détail ici, maquette du 12 déc.
  void _panneauTexte(String titre, String texte) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: reglageTheme.sombreEffectif
          ? PaletteNouvelle.carteSombre
          : Colors.white,
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
          child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(titre,
                    style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(ctx))),
                const SizedBox(height: Cp.s1),
                Text(texte, style: TextStyle(color: CouleursTheme.encre(ctx))),
                const SizedBox(height: Cp.s2),
                Align(
                  alignment: Alignment.centerRight,
                  child: TextButton(
                      onPressed: () => Navigator.pop(ctx),
                      child: Text(tr('Compris'))),
                ),
              ]),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    // Clair et sombre, maquette du 12 déc. 2026 : l'écran
    // suit le réglage de thème, comme la coquille.
    return ValueListenableBuilder<ThemeMode>(
      valueListenable: reglageTheme.mode,
      builder: (ctx, _, __) => reglageTheme.sombreEffectif
          ? Theme(
              data: buildThemeSombre(),
              child: Builder(builder: _buildEcran),
            )
          : Builder(builder: _buildEcran),
    );
  }

  Widget _buildEcran(BuildContext context) {
    // Le formulaire ne s'affiche que s'il n'y a aucun membre :
    // un membre connecté arrive ici par la coquille, jamais par
    // ce formulaire, dont la branche connectée a disparu en T11.
    // Maquette du 12 déc. 2026 : Bienvenue, pas Mon profil,
    // personne n'est connecté. Google premier bouton, puis
    // ou par e-mail, visiteur ou membre, confidentialité
    // courte en bas. Refonte du 22 déc. 2026 : bleu doux
    // et blanc, carte blanche centrée, erreurs sous les
    // champs, force du mot de passe à l'inscription.
    return basic(tr('Bienvenue'), [
      // Salutation selon l'heure locale, 18 déc. 2026,
      // jamais de Bon retour figé, aucun titre doublon
      // avec les pastilles visiteur et membre.
      Text(tr(salutationConnexion(_maintenant)),
          style: Theme.of(context).textTheme.titleLarge?.copyWith(
              fontSize: 27,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context))),
      const SizedBox(height: Cp.s1),
      _phraseValorisante(context),
      const SizedBox(height: Cp.s1),
      Text(
          _register
              ? (_parcours == 'decouvrir'
                  ? tr(
                      'Sans engagement. Bible, Média Chrétien, camps et prière ouverts, sans matricule.')
                  : tr(
                      'Quelques informations. Le Bureau valide, votre matricule et votre carte suivent.'))
              : tr('Bible, prière et vie de la structure, au même endroit.'),
          style: Theme.of(context)
              .textTheme
              .bodyMedium
              ?.copyWith(color: CouleursTheme.encreSecondaire(context))),
      const SizedBox(height: Cp.s2),
      BoutonConnexionGoogle(
        enCours: _googleEnCours,
        onPressed: _googleEnCours ? null : _seConnecterGoogle,
      ),
      const SizedBox(height: Cp.s1),
      Row(children: [
        const Expanded(child: Divider()),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          child: Text(tr('ou'),
              style: Theme.of(context)
                  .textTheme
                  .bodyMedium
                  ?.copyWith(color: CouleursTheme.encreSecondaire(context))),
        ),
        const Expanded(child: Divider()),
      ]),
      const SizedBox(height: Cp.s1),
      SegmentedButton<bool>(
        // Segment moderne bleu doux blanc, refonte du
        // 22 déc. 2026 : fond pastille, choix bleu plein,
        // cible 48, libellés jamais coupés à 390 px.
        style: SegmentedButton.styleFrom(
          minimumSize: const Size(0, 48),
          tapTargetSize: MaterialTapTargetSize.padded,
          backgroundColor: CouleursTheme.pastille(context),
          foregroundColor: CouleursTheme.encreSecondaire(context),
          selectedBackgroundColor: PaletteNouvelle.bleu,
          selectedForegroundColor: PaletteNouvelle.blanc,
          side: BorderSide(color: CouleursTheme.ligne(context)),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        ),
        segments: [
          ButtonSegment(
              value: true,
              label: FittedBox(
                  fit: BoxFit.scaleDown, child: Text(tr('Créer un compte')))),
          ButtonSegment(
              value: false,
              label: FittedBox(
                  fit: BoxFit.scaleDown, child: Text(tr('Se connecter')))),
        ],
        selected: {_register},
        onSelectionChanged: (sel) => setState(() {
          _register = sel.first;
          _error = null;
          _erreurGoogle = false;
          _erreurIdentifiant = null;
          _erreurMotDePasse = null;
        }),
      ),
      if (_register) ...[
        const SizedBox(height: Cp.s2),
        // Visiteur ou membre, discret, lot C comptes : deux
        // pastilles, pas un second grand sélecteur.
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            ChoiceChip(
              materialTapTargetSize: MaterialTapTargetSize.padded,
              selectedColor: CouleursTheme.pastille(context),
              side: BorderSide(color: CouleursTheme.ligne(context)),
              label: Text(tr('Découvrir en visiteur')),
              selected: _parcours == 'decouvrir',
              onSelected: (_) => setState(() {
                _parcours = 'decouvrir';
                _error = null;
              }),
            ),
            ChoiceChip(
              materialTapTargetSize: MaterialTapTargetSize.padded,
              selectedColor: CouleursTheme.pastille(context),
              side: BorderSide(color: CouleursTheme.ligne(context)),
              label: Text(tr('Devenir membre')),
              selected: _parcours == 'membre',
              onSelected: (_) => setState(() {
                _parcours = 'membre';
                _error = null;
              }),
            ),
          ],
        ),
      ],
      const SizedBox(height: Cp.s2),
      if (_register) ...[
        // Inscription allégée, lot C comptes, 12 déc. 2026 :
        // nom, identification, pays, mot de passe. Groupe
        // sanguin, naissance et photo se règlent au Profil.
        // E-mail obligatoire, règle du 7 déc. 2026 : en mode
        // numéro, la limite est dite sous le champ, sans
        // charger l'écran, et l'ancien compte est orienté
        // vers la connexion puis l'ajout d'e-mail.
        TextField(
          controller: _name,
          textCapitalization: TextCapitalization.characters,
          textInputAction: TextInputAction.next,
          autofillHints: const [AutofillHints.name],
          decoration: _dec(tr('Nom et prénom')),
        ),
        const SizedBox(height: Cp.s2),
        _champIdentifiant(),
        // Aide masquée quand l'erreur sous le champ dit
        // déjà la même chose, aucun doublon de message.
        if (_modeIdentifiant == ModeIdentifiant.telephone &&
            _erreurIdentifiant == null) ...[
          const SizedBox(height: Cp.s1),
          Text(
            tr('L’inscription demande un e-mail. Le code de vérification y est envoyé, un numéro seul ne suffit pas. Déjà un compte avec ce numéro ? Connectez-vous avec ce numéro, puis ajoutez votre e-mail dans les Paramètres.'),
            style: Theme.of(context)
                .textTheme
                .bodyMedium
                ?.copyWith(color: CouleursTheme.encreSecondaire(context)),
          ),
        ],
        const SizedBox(height: Cp.s2),
        // Pays de résidence, carte 64 : liste fermée, Côte
        // d'Ivoire en premier, facultatif, jamais deviné.
        DropdownButtonFormField<String>(
          value: _paysResidence,
          isExpanded: true,
          items: [
            for (final p in kPaysResidence)
              DropdownMenuItem(value: p, child: Text(p))
          ],
          onChanged: (v) => setState(() => _paysResidence = v),
          decoration: _dec(tr('Pays de résidence')),
        ),
        // Carte 83 : fonction Plateforme choisie, aucun
        // établissement n'est proposé, le champ disparaît.
        if (_parcours == 'membre' && _fonctionChoisie != 'Plateforme') ...[
          const SizedBox(height: Cp.s2),
          DropdownButtonFormField<String>(
            value: _etab,
            isExpanded: true,
            items: [
              for (final e in app.etabs)
                DropdownMenuItem(
                    value: e.name, child: Text(etabDisplayName(e.name))),
              DropdownMenuItem(value: 'Autre', child: Text(tr('Autre')))
            ],
            onChanged: (v) => setState(() => _etab = v),
            decoration: _dec(tr('Établissement')),
          ),
        ],
        if (_parcours == 'membre') ...[
          const SizedBox(height: Cp.s1),
          // Facultatif replié, lot C comptes : partenaire et
          // fonction restent possibles, sans charger l'écran.
          ExpansionTile(
            tilePadding: EdgeInsets.zero,
            childrenPadding: EdgeInsets.zero,
            title: Text(tr('Plus d’informations (facultatif)')),
            children: [
              Card(
                child: ListTile(
                  leading: const Icon(Icons.workspace_premium_outlined,
                      color: PaletteNouvelle.bleuFonce),
                  title: Text(tr('Devenir partenaire'),
                      style: TextStyle(
                          fontWeight: _fonctionChoisie == 'Plateforme'
                              ? FontWeight.w800
                              : FontWeight.w600,
                          color: CouleursTheme.encre(context))),
                  subtitle: Text(tr(gardeIosPaiementsActive
                      ? 'Publier vos enseignements, validation par la structure.'
                      : 'Publier vos enseignements, 100 000 FCFA par an, validation par la structure.')),
                  trailing: _fonctionChoisie == 'Plateforme'
                      ? const Icon(Icons.check_circle_outlined,
                          color: PaletteNouvelle.bleuFonce)
                      : null,
                  onTap: () => setState(() => _fonctionChoisie =
                      _fonctionChoisie == 'Plateforme' ? null : 'Plateforme'),
                ),
              ),
              const SizedBox(height: Cp.s2),
              Card(
                child: ListTile(
                  title: Text(_fonctionChoisie ?? tr('Fonction')),
                  subtitle: _fonctionChoisie == null
                      ? Text(tr(
                          'Touchez pour rechercher, puis choisir une seule fonction.'))
                      : null,
                  trailing: const Icon(Icons.keyboard_arrow_down_outlined),
                  onTap: _pickFonction,
                ),
              ),
              if (_fonctionChoisie == 'Plateforme') ...[
                const SizedBox(height: Cp.s1),
                Text(
                    tr(gardeIosPaiementsActive
                        ? 'Fonction Plateforme : aucun établissement ne vous sera proposé. Votre accès reconnu par votre compte reste affiché ici.'
                        : 'Fonction Plateforme : aucun établissement ne vous sera proposé. Après votre inscription, vous souscrirez à l’abonnement Plateforme, 100 000 FCFA par an, pour mettre vos enseignements en ligne.'),
                    style: Theme.of(context).textTheme.bodyMedium),
              ],
            ],
          ),
        ],
      ] else ...[
        _champIdentifiant(),
      ],
      const SizedBox(height: Cp.s2),
      TextField(
        controller: _password,
        obscureText: !_showPassword,
        autofillHints: [
          _register ? AutofillHints.newPassword : AutofillHints.password
        ],
        decoration: _dec(tr('Mot de passe')).copyWith(
          helperText: _register ? tr('8 caractères minimum.') : null,
          // Erreur sous le champ, refonte du 22 déc. 2026.
          errorText: _erreurMotDePasse,
          suffixIcon: IconButton(
            tooltip: _showPassword
                ? tr('Masquer le mot de passe')
                : tr('Afficher le mot de passe'),
            icon: Icon(_showPassword
                ? Icons.visibility_off_outlined
                : Icons.visibility_outlined),
            onPressed: () => setState(() => _showPassword = !_showPassword),
          ),
        ),
      ),
      // Force du mot de passe, inscription seulement, dès
      // la première frappe, refonte du 22 déc. 2026.
      if (_register && _password.text.isNotEmpty) ...[
        const SizedBox(height: Cp.s1),
        _barreForceMotDePasse(context),
      ],
      // Case « Rester connecté », 29 oct. 2026, en connexion
      // seulement : cochée par défaut, comme aujourd'hui. Décochée,
      // la session n'est pas conservée sur l'appareil.
      if (!_register) ...[
        SwitchListTile(
          value: _rememberMe,
          onChanged: (v) => setState(() => _rememberMe = v),
          title: Text(tr('Rester connecté')),
          contentPadding: EdgeInsets.zero,
          dense: true,
        ),
      ],
      // Mot de passe oublié, 2 nov. 2026 : réinitialisation
      // autonome en deux étapes, e-mail puis code et nouveau mot
      // de passe. La réinitialisation assistée par l'administrateur
      // général reste possible pour un membre sans e-mail.
      if (!_register) ...[
        const SizedBox(height: Cp.s1),
        Align(
          alignment: Alignment.centerRight,
          child: TextButton(
            style: TextButton.styleFrom(
                minimumSize: const Size(44, 44),
                tapTargetSize: MaterialTapTargetSize.padded),
            onPressed: () {
              final emailC = TextEditingController(
                  text: _modeIdentifiant == ModeIdentifiant.email
                      ? _identifiant.text.trim()
                      : '');
              final codeC = TextEditingController();
              final nouveauC = TextEditingController();
              final confirmationC = TextEditingController();
              var etape = 1;
              var enCours = false;
              String? erreur;
              String? info;
              showDialog(
                context: context,
                builder: (ctx) => StatefulBuilder(
                  builder: (ctx, setDialog) => AlertDialog(
                    title: Text(tr('Mot de passe oublié ?')),
                    content: SingleChildScrollView(
                      child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            if (etape == 1) ...[
                              Text(tr(
                                  'Saisis l’e-mail de ton compte : un code à 6 chiffres, valable 15 minutes, te sera envoyé.')),
                              const SizedBox(height: Cp.s2),
                              TextField(
                                  controller: emailC,
                                  keyboardType: TextInputType.emailAddress,
                                  decoration: _dec(tr('E-mail'))),
                              const SizedBox(height: Cp.s1),
                              Text(tr(
                                  'Sans e-mail sur ton compte, contacte la structure : un administrateur général te remettra un mot de passe temporaire.')),
                            ] else ...[
                              Text(tr(
                                  'Saisis le code reçu par e-mail, puis ton nouveau mot de passe.')),
                              const SizedBox(height: Cp.s2),
                              TextField(
                                  controller: codeC,
                                  keyboardType: TextInputType.number,
                                  decoration: _dec(tr('Code à 6 chiffres'))),
                              const SizedBox(height: Cp.s2),
                              TextField(
                                  controller: nouveauC,
                                  obscureText: true,
                                  decoration: _dec(tr(
                                      'Nouveau mot de passe (au moins 8 caractères)'))),
                              const SizedBox(height: Cp.s2),
                              TextField(
                                  controller: confirmationC,
                                  obscureText: true,
                                  decoration: _dec(
                                      tr('Confirmer le nouveau mot de passe'))),
                            ],
                            if (info != null) ...[
                              const SizedBox(height: Cp.s2),
                              Text(info!,
                                  style: const TextStyle(color: Cp.navy)),
                            ],
                            if (erreur != null) ...[
                              const SizedBox(height: Cp.s2),
                              Text(erreur!,
                                  style: const TextStyle(color: Cp.danger)),
                            ],
                          ]),
                    ),
                    actions: [
                      TextButton(
                          onPressed: enCours ? null : () => Navigator.pop(ctx),
                          child: Text(tr('Annuler'))),
                      // Renvoyer le code, carte 46 : nouvelle demande,
                      // donc nouvel envoi, ancien code invalidé, nouveau
                      // valable 30 minutes, limite serveur de 5 demandes
                      // par e-mail et par heure (429 en cas de dépassement).
                      if (etape == 2)
                        TextButton(
                          onPressed: enCours
                              ? null
                              : () async {
                                  setDialog(() {
                                    enCours = true;
                                    erreur = null;
                                    info = null;
                                  });
                                  try {
                                    codeC.clear();
                                    await api.requestPasswordResetCode(
                                        emailC.text.trim());
                                    setDialog(() {
                                      enCours = false;
                                      info =
                                          tr('Un nouveau code a été envoyé.');
                                    });
                                  } on ApiException catch (e) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = e.message;
                                    });
                                  } catch (_) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = tr(
                                          'Serveur injoignable. Vérifie ta connexion, puis réessaie.');
                                    });
                                  }
                                },
                          child: Text(tr('Renvoyer le code')),
                        ),
                      if (etape == 1)
                        FilledButton(
                          onPressed: enCours
                              ? null
                              : () async {
                                  final email = emailC.text.trim();
                                  if (email.isEmpty || !email.contains('@')) {
                                    setDialog(() => erreur =
                                        tr('Saisis un e-mail valide.'));
                                    return;
                                  }
                                  setDialog(() {
                                    enCours = true;
                                    erreur = null;
                                  });
                                  try {
                                    await api.requestPasswordResetCode(email);
                                    setDialog(() {
                                      enCours = false;
                                      etape = 2;
                                      info = tr(
                                          'Si un compte est associé à cet e-mail, un code a été envoyé.');
                                    });
                                  } on ApiException catch (e) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = e.message;
                                    });
                                  } catch (_) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = tr(
                                          'Serveur injoignable. Vérifie ta connexion, puis réessaie.');
                                    });
                                  }
                                },
                          child: Text(enCours
                              ? tr('En cours…')
                              : tr('Envoyer le code')),
                        )
                      else
                        FilledButton(
                          onPressed: enCours
                              ? null
                              : () async {
                                  final code = codeC.text.trim();
                                  final nouveau = nouveauC.text;
                                  if (code.length != 6 ||
                                      int.tryParse(code) == null) {
                                    setDialog(() => erreur = tr(
                                        'Saisis le code à 6 chiffres reçu par e-mail.'));
                                    return;
                                  }
                                  if (nouveau.length < 8) {
                                    setDialog(() => erreur = tr(
                                        'Le nouveau mot de passe doit avoir au moins 8 caractères.'));
                                    return;
                                  }
                                  if (nouveau != confirmationC.text) {
                                    setDialog(() => erreur = tr(
                                        'Les deux mots de passe ne correspondent pas.'));
                                    return;
                                  }
                                  setDialog(() {
                                    enCours = true;
                                    erreur = null;
                                  });
                                  try {
                                    // Carte 46 : le serveur renvoie des
                                    // jetons, enregistrés par
                                    // resetPasswordWithCode comme après
                                    // une connexion normale, avec la case
                                    // Rester connecté respectée. Le membre
                                    // est connecté directement, sans
                                    // retaper son nouveau mot de passe.
                                    await api.resetPasswordWithCode(
                                        emailC.text.trim(), code, nouveau,
                                        rememberMe: _rememberMe);
                                    if (ctx.mounted) Navigator.pop(ctx);
                                    if (!mounted) return;
                                    try {
                                      final moi = await api.fetchMoi();
                                      await app.setServerMember(moi);
                                      unawaited(app.syncFromServer());
                                      if (mounted) {
                                        Navigator.of(context)
                                            .pushAndRemoveUntil(
                                          MaterialPageRoute(
                                              builder: (_) =>
                                                  _racineNouvelle()),
                                          (_) => false,
                                        );
                                      }
                                    } catch (_) {
                                      // Repli : pas d'auto-connexion
                                      // partielle, retour à l'écran de
                                      // connexion avec le message habituel.
                                      if (mounted) {
                                        showDialog(
                                          context: context,
                                          builder: (ctx2) => AlertDialog(
                                            title:
                                                Text(tr('Mot de passe changé')),
                                            content: Text(tr(
                                                'Connecte-toi avec ton nouveau mot de passe.')),
                                            actions: [
                                              FilledButton(
                                                  onPressed: () =>
                                                      Navigator.pop(ctx2),
                                                  child: Text(tr('Compris'))),
                                            ],
                                          ),
                                        );
                                      }
                                    }
                                  } on ApiException catch (e) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = e.message;
                                    });
                                  } catch (_) {
                                    setDialog(() {
                                      enCours = false;
                                      erreur = tr(
                                          'Serveur injoignable. Vérifie ta connexion, puis réessaie.');
                                    });
                                  }
                                },
                          child: Text(enCours
                              ? tr('En cours…')
                              : tr('Changer mon mot de passe')),
                        ),
                    ],
                  ),
                ),
              );
            },
            child: Text(tr('Mot de passe oublié ?')),
          ),
        ),
      ],
      if (_error != null) ...[
        const SizedBox(height: Cp.s2),
        Container(
          padding: const EdgeInsets.all(Cp.s2),
          decoration: BoxDecoration(
            color: CouleursTheme.carte(context),
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: Cp.danger),
          ),
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Icon(Icons.error_outline, color: Cp.danger, size: 20),
              const SizedBox(width: Cp.s1),
              Expanded(
                  child: Text(_error!,
                      style: TextStyle(color: CouleursTheme.encre(context)))),
            ]),
            if (_erreurGoogle) ...[
              const SizedBox(height: Cp.s1),
              Wrap(spacing: 8, children: [
                TextButton(
                  onPressed: _googleEnCours ? null : _seConnecterGoogle,
                  child: Text(tr('Réessayer')),
                ),
                TextButton(
                  onPressed: () {
                    setState(() {
                      _error = null;
                      _erreurGoogle = false;
                    });
                    _focusIdentifiant.requestFocus();
                  },
                  child: Text(tr('Continuer par e-mail')),
                ),
              ]),
            ],
          ]),
        ),
      ],
      const SizedBox(height: Cp.s2),
      SizedBox(
        height: 56,
        child: FilledButton(
          style: FilledButton.styleFrom(
            backgroundColor: PaletteNouvelle.bleu,
            foregroundColor: Colors.white,
            shape:
                RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
          ),
          onPressed: _busy ? null : _submit,
          child: FittedBox(
            fit: BoxFit.scaleDown,
            child: Text(
              _busy
                  ? tr('En cours…')
                  : (_register ? tr('Créer mon compte') : tr('Continuer')),
              maxLines: 1,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
            ),
          ),
        ),
      ),
      const SizedBox(height: Cp.s2),
      // Confidentialité courte, une ligne, détail en panneau.
      Wrap(
        alignment: WrapAlignment.center,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text(tr('Vos données restent privées.'),
              style: Theme.of(context)
                  .textTheme
                  .bodyMedium
                  ?.copyWith(color: CouleursTheme.encreSecondaire(context))),
          TextButton(
            style: TextButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 6),
                minimumSize: const Size(44, 44),
                tapTargetSize: MaterialTapTargetSize.padded),
            onPressed: () => _panneauTexte(
              tr('Conditions'),
              tr('En créant un compte, vous acceptez les conditions de CONNEXION PROPHÉTIQUE. Le compte visiteur reste sans engagement.'),
            ),
            child: Text(tr('Conditions'), maxLines: 1, softWrap: false),
          ),
          Text('·',
              style: TextStyle(color: CouleursTheme.encreSecondaire(context))),
          TextButton(
            style: TextButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 6),
                minimumSize: const Size(44, 44),
                tapTargetSize: MaterialTapTargetSize.padded),
            onPressed: () => _panneauTexte(
              tr('Confidentialité'),
              tr('Google partage seulement votre nom et votre e-mail. Vos données servent à votre compte, votre carte et la vie de la structure. Elles ne sont pas vendues.'),
            ),
            child: Text(tr('Confidentialité'), maxLines: 1, softWrap: false),
          ),
        ],
      ),
    ]);
  }
}

Future<void> supprimerMonCompte(BuildContext context) async {
  final continuer = await showDialog<bool>(
    context: context,
    builder: (ctx) => AlertDialog(
      title: Text(tr('Supprimer mon compte ?')),
      content: Text(tr(
          'Ton compte est désactivé pendant 30 jours, tu peux te reconnecter pour annuler, après 30 jours tes données sont totalement effacées, paiements et audit conservés affichés compte supprimé, matricule jamais réutilisé.')),
      actions: [
        TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text(tr('Annuler'))),
        FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: Text(tr('Continuer'))),
      ],
    ),
  );
  if (continuer != true || !context.mounted) return;
  final motDePasse = TextEditingController();
  try {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setS) => AlertDialog(
          title: Text(tr('Supprimer mon compte ?')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                  tr('Saisis ton mot de passe pour confirmer la suppression.')),
              const SizedBox(height: Cp.s2),
              TextField(
                controller: motDePasse,
                obscureText: true,
                onChanged: (_) => setS(() {}),
                decoration: InputDecoration(
                  labelText: tr('Mot de passe'),
                  filled: true,
                  fillColor: Cp.card,
                  border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(Cp.radiusTile)),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(tr('Annuler'))),
            FilledButton(
              onPressed: motDePasse.text.isEmpty
                  ? null
                  : () => Navigator.pop(ctx, true),
              child: Text(tr('Supprimer définitivement')),
            ),
          ],
        ),
      ),
    );
    if (confirmer != true || !context.mounted) return;
    try {
      await api.supprimerMonCompte(motDePasse.text);
    } on ApiException catch (e) {
      if (context.mounted) toast(context, e.message);
      return;
    } catch (_) {
      if (context.mounted)
        toast(context,
            tr('Impossible de supprimer ton compte. Vérifie ta connexion, puis réessaie.'));
      return;
    }
    app.logout();
    if (context.mounted) {
      Navigator.of(context).pushAndRemoveUntil(
        MaterialPageRoute(builder: (_) => const ProfilePage()),
        (_) => false,
      );
    }
  } finally {
    motDePasse.dispose();
  }
}

// Compteurs de signalements pour la section Sécurité du tiroir,
// 19 nov. 2026 : le nombre de mes signalements ouverts et le nombre
// de signalements en attente pour la structure. Chargés quand le
// tiroir s'ouvre, gardés deux minutes, jamais bloquants : sans
String etabDisplayName(String name) {
  switch (name) {
    case 'ISPAM':
      return 'Groupe Scolaire ISPAM';
    case 'Céleste':
      return 'Groupe Scolaire Céleste';
    case 'La Silhouette':
      return 'Collège La Silhouette';
    default:
      return name;
  }
}

// Fonctions proposées à l'inscription, 28 oct. 2026 : une seule
// fonction cochée par membre, dans cette liste, sans texte libre.
const List<String> kFonctions = [
  // Carte 83, 7 nov. 2026 : « Plateforme », en tête, fonction
  // déterminante. Choisie, aucun établissement n'est proposé
  // à l'inscription, et le parcours devient celui de l'abonnement
  // Plateforme, 100 000 FCFA par an, pour publier des enseignements.
  'Plateforme',
  'Président',
  'Secrétaire',
  'Trésorier',
  'Chantre',
  'Organisateur',
  'Responsable',
  'Leader',
  'PCA',
  'Coordinateur',
  'Membre',
  'Membre Actif',
  'Intercesseur',
  'Ancien',
  'Diacre',
  'Nouveau membre',
  'Aucun',
];

// Recherche sans accents, 28 oct. 2026 : taper « president »
/// sans accent retrouve « Président », comme « tresorier »
/// retrouve « Trésorier ».
String sansAccents(String v) {
  var out = v.toLowerCase();
  const repl = {
    'à': 'a',
    'â': 'a',
    'ä': 'a',
    'é': 'e',
    'è': 'e',
    'ê': 'e',
    'ë': 'e',
    'î': 'i',
    'ï': 'i',
    'ô': 'o',
    'ö': 'o',
    'ù': 'u',
    'û': 'u',
    'ü': 'u',
    'ç': 'c',
    'ÿ': 'y'
  };
  repl.forEach((k, r) => out = out.replaceAll(k, r));
  return out;
}
