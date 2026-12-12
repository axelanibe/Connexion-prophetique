// États UX partagés, lot 8, 11 déc. 2026, maquette validée.
// Chargement en squelette, erreur avec Réessayer, bandeau
// hors ligne, annulation de suppression pendant 5 secondes.
// Les messages d'erreur disent la cause et l'action. Aucun
// code technique n'est affiché au membre.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:shimmer/shimmer.dart';

import '../api.dart' show ApiException;
import '../i18n.dart';
import 'palette.dart';
import 'veille_reseau.dart';

/// Message humain pour une erreur, cause et action, en
/// français ou en anglais selon la langue de l'application.
/// Le code HTTP, le nom de l'exception et la pile technique
/// ne sortent jamais de cette fonction.
String messageErreurHumain(Object? erreur) {
  final statut = erreur is ApiException ? erreur.status : null;
  final brut = (erreur ?? '').toString().toLowerCase();
  if (statut == 401 || statut == 403) {
    return tr(
        'Votre session n’est plus valable. Reconnectez-vous, puis réessayez.');
  }
  if (statut == 404) {
    return tr('Ce contenu n’existe plus. Revenez en arrière, puis réessayez.');
  }
  if (statut == 409) {
    return tr(
        'Cette action a déjà été faite. Actualisez la page pour voir le résultat.');
  }
  if (statut == 413) {
    return tr(
        'Ce fichier est trop lourd. Choisissez un fichier plus petit, puis réessayez.');
  }
  if (statut == 429) {
    return tr(
        'Trop de demandes en peu de temps. Attendez un moment, puis réessayez.');
  }
  if (statut != null && statut >= 500) {
    return tr('Le serveur a un souci passager. Réessayez dans un moment.');
  }
  if (brut.contains('timeout') || brut.contains('timed out')) {
    return tr(
        'La connexion est trop lente. Vérifiez votre réseau, puis réessayez.');
  }
  if (brut.contains('socket') ||
      brut.contains('failed host lookup') ||
      brut.contains('clientexception') ||
      brut.contains('connection') ||
      brut.contains('network') ||
      brut.contains('injoignable') ||
      brut.contains('hors ligne')) {
    return tr(
        'Pas de connexion au serveur. Vérifiez votre réseau, puis réessayez.');
  }
  // Message métier du serveur, déjà écrit pour le membre.
  // Il passe seulement sans trace technique visible.
  if (erreur is ApiException) {
    final message = erreur.message.trim();
    final technique = RegExp(
      r'(exception|http|socket|stack|null|typeerror|formaterror|\b\d{3}\b)',
      caseSensitive: false,
    );
    if (message.isNotEmpty &&
        message.length <= 160 &&
        !technique.hasMatch(message)) {
      return tr(message);
    }
  }
  return tr('Quelque chose n’a pas marché. Réessayez dans un moment.');
}

/// Squelette de chargement, barres grisées à la place de la
/// liste attendue. Le lecteur d'écran entend Chargement.
/// Le mouvement réduit coupe l'animation.
class EtatChargement extends StatelessWidget {
  const EtatChargement({super.key, this.lignes = 4});
  final int lignes;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    final base = sombre ? PaletteNouvelle.carteSombre : const Color(0xFFE4E7EF);
    final reflet = sombre ? PaletteNouvelle.ligneSombre : Colors.white;
    final barres = Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        for (var i = 0; i < lignes; i++)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Container(
              height: 64,
              decoration: BoxDecoration(
                color: base,
                borderRadius: BorderRadius.circular(16),
              ),
            ),
          ),
      ],
    );
    return Semantics(
      label: tr('Chargement en cours'),
      liveRegion: true,
      child: ExcludeSemantics(
        child: MediaQuery.of(context).disableAnimations
            ? barres
            : Shimmer.fromColors(
                baseColor: base,
                highlightColor: reflet,
                child: barres,
              ),
      ),
    );
  }
}

/// Erreur de liste, icône libellée, cause et action, bouton
/// Réessayer de 48 px au moins. Le texte passe à la ligne.
/// Rien ne déborde à 320 px, même en grande taille système.
class EtatErreur extends StatelessWidget {
  const EtatErreur({
    super.key,
    required this.message,
    required this.onReessayer,
  });
  final String message;
  final VoidCallback onReessayer;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 16),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Semantics(
            label: tr('Erreur de chargement'),
            child: Icon(
              Icons.cloud_off_outlined,
              size: 40,
              color: sombre ? const Color(0xFFE57373) : const Color(0xFFB3261E),
            ),
          ),
          const SizedBox(height: 12),
          Text(
            message,
            textAlign: TextAlign.center,
            style: TextStyle(
              color: CouleursTheme.encre(context),
              fontSize: 15,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 16),
          FilledButton.icon(
            onPressed: onReessayer,
            style: FilledButton.styleFrom(
              backgroundColor:
                  sombre ? PaletteNouvelle.or : PaletteNouvelle.bleuNuit,
              foregroundColor: sombre ? PaletteNouvelle.bleuNuit : Colors.white,
              minimumSize: const Size(48, 48),
              padding: const EdgeInsets.symmetric(horizontal: 20),
            ),
            icon: const Icon(Icons.refresh, size: 18),
            label: Text(tr('Réessayer')),
          ),
        ],
      ),
    );
  }
}

/// Bandeau hors ligne, visible tant que le réseau est absent.
/// Il écoute la veille réseau partagée. Une réponse du
/// serveur, même refusée, ne le déclenche jamais.
/// Fond bleu nuit, texte blanc, contraste 18 pour 1.
class BandeauHorsLigne extends StatelessWidget {
  const BandeauHorsLigne({super.key, this.veille});
  final VeilleReseau? veille;

  @override
  Widget build(BuildContext context) {
    final v = veille ?? VeilleReseau.partage;
    return ValueListenableBuilder<bool>(
      valueListenable: v.enLigne,
      builder: (context, enLigne, _) {
        if (enLigne) return const SizedBox.shrink();
        return Semantics(
          liveRegion: true,
          label: tr('Hors ligne'),
          child: Container(
            width: double.infinity,
            color: PaletteNouvelle.bleuNuit,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            child: Row(
              children: [
                const Icon(
                  Icons.wifi_off_outlined,
                  size: 18,
                  color: PaletteNouvelle.or,
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    tr('Hors ligne. Les contenus affichés sont ceux déjà chargés.'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 13,
                      height: 1.35,
                    ),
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

/// Suppression différée de 5 secondes. La suppression réelle
/// part seulement à la fin du délai. Annuler la coupe net.
/// Une nouvelle demande remplace l'ancienne en attente.
class SuppressionDifferee {
  SuppressionDifferee({this.delai = const Duration(seconds: 5)});
  final Duration delai;
  Timer? _minuteur;
  Future<void> Function()? _action;

  bool get enAttente => _minuteur?.isActive ?? false;

  void programmer(Future<void> Function() action) {
    _minuteur?.cancel();
    _action = action;
    _minuteur = Timer(delai, () {
      final a = _action;
      _action = null;
      _minuteur = null;
      if (a != null) unawaited(a());
    });
  }

  /// Annulation par le membre, rien n'est supprimé.
  void annuler() {
    _minuteur?.cancel();
    _minuteur = null;
    _action = null;
  }

  /// Départ de l'écran, la suppression en attente part tout
  /// de suite, elle n'est jamais perdue en silence.
  Future<void> confirmerMaintenant() async {
    _minuteur?.cancel();
    _minuteur = null;
    final a = _action;
    _action = null;
    if (a != null) await a();
  }
}

/// Bandeau d'annulation, 5 secondes, action Annuler de
/// 48 px au moins. Le membre garde la main sur sa suppression.
void montrerAnnulationSuppression(
  BuildContext context, {
  required String message,
  required VoidCallback onAnnuler,
}) {
  final messager = ScaffoldMessenger.of(context);
  messager.hideCurrentSnackBar();
  messager.showSnackBar(
    SnackBar(
      content: Text(message),
      duration: const Duration(seconds: 5),
      action: SnackBarAction(
        label: tr('Annuler'),
        onPressed: onAnnuler,
      ),
    ),
  );
}
