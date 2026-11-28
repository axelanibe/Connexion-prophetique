// Accueil du module Comptabilité, 28 nov. 2026.
// Grille des sections, ouverte depuis PageComptabiliteAdmin
// par l'entrée Comptabilité complète, sans doublon avec
// l'existant : la Comptabilité actuelle reste en place.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'page_compta_admin.dart';
import 'page_compta_budgets.dart';
import 'page_compta_departements.dart';
import 'page_compta_devises.dart';
import 'page_compta_etats.dart';
import 'page_compta_journal.dart';
import 'page_compta_nouvelle.dart';
import 'page_compta_rapports.dart';
import 'page_compta_tableau_bord.dart';
import 'page_compta_transactions.dart';
import 'page_compta_tresorerie.dart';
import 'page_compta_validations.dart';
import 'service_compta.dart';

class PageComptaAccueil extends StatelessWidget {
  const PageComptaAccueil({super.key, required this.service});
  final ServiceCompta service;

  void _aller(BuildContext context, Widget page) {
    Navigator.of(context).push(
      MaterialPageRoute(builder: (_) => page),
    );
  }

  @override
  Widget build(BuildContext context) {
    final sections = [
      (
        'Tableau de bord',
        'Recettes, dépenses, trésorerie, alertes',
        LucideIcons.layoutDashboard,
        () => PageComptaTableauBord(service: service),
      ),
      (
        'Transactions',
        'Historique, recherche, détail complet',
        LucideIcons.arrowLeftRight,
        () => PageComptaTransactions(service: service),
      ),
      (
        'Nouvelle opération',
        'Recette ou dépense, avec justificatif',
        LucideIcons.plus,
        () => PageComptaNouvelle(service: service),
      ),
      (
        'Validations',
        'Double validation des dépenses',
        LucideIcons.checkCheck,
        () => PageComptaValidations(service: service),
      ),
      (
        'Trésorerie',
        'Comptes, rapprochement, transferts',
        LucideIcons.wallet,
        () => PageComptaTresorerie(service: service),
      ),
      (
        'Budgets',
        'Prévu, engagé, payé, disponible',
        LucideIcons.chartPie,
        () => PageComptaBudgets(service: service),
      ),
      (
        'Départements',
        'Fiches, responsable, solde analytique',
        LucideIcons.building2,
        () => PageComptaDepartements(service: service),
      ),
      (
        'Journal comptable',
        'Partie double, plan, grand livre, balance',
        LucideIcons.bookOpen,
        () => PageComptaJournal(service: service),
      ),
      (
        'Bilan et résultats',
        'Bilan OBNL, résultat, trésorerie',
        LucideIcons.landmark,
        () => PageComptaEtats(service: service),
      ),
      (
        'Rapports',
        'PDF et Excel, période et devise',
        LucideIcons.download,
        () => PageComptaRapports(service: service),
      ),
      (
        'Multi-devises',
        'Taux, référence CAD, convertisseur',
        LucideIcons.coins,
        () => PageComptaDevises(service: service),
      ),
      (
        'Rôles, audit, réglages',
        'Droits, journal, paramètres, clôture',
        LucideIcons.settings,
        () => PageComptaAdmin(service: service),
      ),
    ];
    return ComptaScaffold(
      titre: 'Comptabilité complète',
      enfant: ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        children: [
          const Text(
            'Le département finance actuel et le vrai logiciel comptable réunis. Partie double, double validation, budgets, trésorerie et bilans.',
            style: TextStyle(fontSize: 14, color: Colors.black54),
          ),
          const SizedBox(height: 8),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
              childAspectRatio: 1.35,
            ),
            itemCount: sections.length,
            itemBuilder: (context, i) {
              final s = sections[i];
              return ComptaCarte(
                onTap: () => _aller(context, s.$4()),
                enfant: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Icon(s.$3, size: 22, color: const Color(0xFF8A6A12)),
                    const SizedBox(height: 8),
                    Text(
                      s.$1,
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      s.$2,
                      style:
                          const TextStyle(fontSize: 12, color: Colors.black54),
                    ),
                  ],
                ),
              );
            },
          ),
        ],
      ),
    );
  }
}
