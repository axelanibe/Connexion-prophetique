// Widgets partagés du module Comptabilité, 28 nov. 2026.
// Palette de l'application, #084FAE et #0B5ED7, fond
// papier #F5F6FA, or foncé #084FAE. Icônes Lucide seulement.
// État vide simple partout : une icône, une ligne, une action,
// jamais une page blanche.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'modeles_compta.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

/// Affiche un message court en bas d'écran.
void messageCompta(BuildContext context, String texte) {
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(texte)),
  );
}

/// Écran du module : AppBar blanche, titre bleu nuit,
/// fond papier, comme PageAdmin.
class ComptaScaffold extends StatelessWidget {
  const ComptaScaffold({
    super.key,
    required this.titre,
    required this.enfant,
    this.actions,
  });
  final String titre;
  final Widget enfant;
  final List<Widget>? actions;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text(
          tr(titre),
          style: const TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
        actions: actions,
      ),
      body: enfant,
    );
  }
}

/// Titre de bloc, même taille que dans la Comptabilité actuelle.
class ComptaTitre extends StatelessWidget {
  const ComptaTitre(this.texte, {super.key});
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 20, bottom: 8),
      child: Text(
        texte,
        style: const TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w700,
          color: PaletteNouvelle.bleuNuit,
        ),
      ),
    );
  }
}

/// Carte blanche, coins 16, bordure #E5E9F0, sans ombre,
/// maquette.
class ComptaCarte extends StatelessWidget {
  const ComptaCarte({super.key, required this.enfant, this.onTap});
  final Widget enfant;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: enfant,
        ),
      ),
    );
  }
}

/// Indicateur de performance : libellé, valeur, sous-ligne.
class ComptaKpi extends StatelessWidget {
  const ComptaKpi({
    super.key,
    required this.libelle,
    required this.valeur,
    this.sousLigne,
    this.icone,
  });
  final String libelle;
  final String valeur;
  final String? sousLigne;
  final IconData? icone;

  @override
  Widget build(BuildContext context) {
    return ComptaCarte(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              if (icone != null) ...[
                Icon(icone, size: 16, color: PaletteNouvelle.orFonce),
                const SizedBox(width: 6),
              ],
              Expanded(
                child: Text(
                  libelle,
                  style: const TextStyle(fontSize: 12, color: Colors.black54),
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            valeur,
            style: const TextStyle(
              fontSize: 19,
              fontWeight: FontWeight.w700,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          if (sousLigne != null && sousLigne!.isNotEmpty) ...[
            const SizedBox(height: 2),
            Text(
              sousLigne!,
              style: const TextStyle(fontSize: 12, color: Colors.black54),
            ),
          ],
        ],
      ),
    );
  }
}

/// État vide : une icône, une ligne, une action.
class ComptaVide extends StatelessWidget {
  const ComptaVide({
    super.key,
    required this.icone,
    required this.texte,
    this.actionLibelle,
    this.onAction,
  });
  final IconData icone;
  final String texte;
  final String? actionLibelle;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 28),
      child: Column(
        children: [
          Icon(icone, size: 36, color: PaletteNouvelle.orFonce),
          const SizedBox(height: 10),
          Text(
            texte,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 14, color: Colors.black54),
          ),
          if (actionLibelle != null && onAction != null) ...[
            const SizedBox(height: 12),
            OutlinedButton(onPressed: onAction, child: Text(actionLibelle!)),
          ],
        ],
      ),
    );
  }
}

/// État d'erreur de chargement, avec réessai.
class ComptaErreur extends StatelessWidget {
  const ComptaErreur(
      {super.key, required this.texte, required this.onReessayer});
  final String texte;
  final VoidCallback onReessayer;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(LucideIcons.circleAlert,
                size: 36, color: Colors.redAccent),
            const SizedBox(height: 10),
            Text(texte, textAlign: TextAlign.center),
            const SizedBox(height: 12),
            FilledButton(
              onPressed: onReessayer,
              child: Text(tr('Réessayer')),
            ),
          ],
        ),
      ),
    );
  }
}

/// Pastille de statut, couleur selon le statut.
class ComptaBadgeStatut extends StatelessWidget {
  const ComptaBadgeStatut(this.statut, {super.key});
  final String statut;

  @override
  Widget build(BuildContext context) {
    final texte = libelleStatutCompta(statut);
    final Color fond;
    final Color encre;
    if (statut == 'rejetee') {
      fond = const Color(0xFFFDE3E0);
      encre = const Color(0xFF7A1A12);
    } else if (statut == 'validee' ||
        statut == 'comptabilisee' ||
        statut == 'payee') {
      fond = const Color(0xFFDFF5E8);
      encre = const Color(0xFF14532D);
    } else if (statut == 'validee_1' ||
        statut == 'validee_2' ||
        statut == 'a_payer') {
      fond = const Color(0xFFDCE8FF);
      encre = const Color(0xFF1E3A6B);
    } else {
      fond = const Color(0xFFFFF0B8);
      encre = const Color(0xFF7A5200);
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration:
          BoxDecoration(color: fond, borderRadius: BorderRadius.circular(999)),
      child: Text(
        texte,
        style:
            TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: encre),
      ),
    );
  }
}

/// Barre de consommation de budget, dorée, rouge dès 90 %.
class ComptaBarre extends StatelessWidget {
  const ComptaBarre(this.pct, {super.key});
  final int pct;

  @override
  Widget build(BuildContext context) {
    final valeur = pct.clamp(0, 100);
    final couleur = pct >= 90
        ? const Color(0xFFB42318)
        : pct >= 70
            ? PaletteNouvelle.or
            : const Color(0xFF1B7A4D);
    return ClipRRect(
      borderRadius: BorderRadius.circular(99),
      child: LinearProgressIndicator(
        value: valeur / 100,
        minHeight: 9,
        backgroundColor: const Color(0xFFEEF1F6),
        valueColor: AlwaysStoppedAnimation<Color>(couleur),
      ),
    );
  }
}

/// Étapes 1 à 5 du workflow de validation, RG02.
class ComptaEtapes extends StatelessWidget {
  const ComptaEtapes(this.etapeCourante, {super.key});
  final int etapeCourante;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        for (var i = 1; i <= 5; i++)
          Expanded(
            child: Container(
              margin: EdgeInsets.only(right: i < 5 ? 4 : 0),
              padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 4),
              decoration: BoxDecoration(
                color: i < etapeCourante
                    ? PaletteNouvelle.bleuNuit
                    : i == etapeCourante
                        ? PaletteNouvelle.or
                        : const Color(0xFFEEF1F6),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                '$i · ${etapesValidation[i - 1]}',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: i < etapeCourante
                      ? Colors.white
                      : i == etapeCourante
                          ? Colors.black
                          : Colors.black54,
                ),
              ),
            ),
          ),
      ],
    );
  }
}

/// Ligne de liste : titre, sous-titre, fin de ligne, toucher.
class ComptaLigne extends StatelessWidget {
  const ComptaLigne({
    super.key,
    required this.titre,
    this.sousTitre,
    this.trailing,
    this.onTap,
  });
  final String titre;
  final String? sousTitre;
  final Widget? trailing;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return ComptaCarte(
      onTap: onTap,
      enfant: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  titre,
                  style: const TextStyle(fontWeight: FontWeight.w600),
                ),
                if (sousTitre != null && sousTitre!.isNotEmpty) ...[
                  const SizedBox(height: 2),
                  Text(
                    sousTitre!,
                    style: const TextStyle(fontSize: 13, color: Colors.black54),
                  ),
                ],
              ],
            ),
          ),
          if (trailing != null) ...[
            const SizedBox(width: 8),
            trailing!,
          ],
        ],
      ),
    );
  }
}
