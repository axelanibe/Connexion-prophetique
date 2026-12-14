// Carte de membre, modèle Apple, 14 déc. 2026.
// La carte numérique et son QR sont gratuits et actifs
// immédiatement pour tout membre. Aucun paiement, aucune
// validation et aucun masque ne les conditionnent.
// La carte physique reste optionnelle. Elle suit une
// demande séparée, avec retrait au siège.
import 'package:flutter/foundation.dart';

import 'garde_ios_paiements.dart';

/// État de la carte numérique. Un seul état existe.
enum EtatCarte { active }

/// La carte numérique est active dès que le membre existe.
EtatCarte etatCarteDepuis() => EtatCarte.active;

/// Paiement de la carte physique visible seulement sur
/// Android et sur le site web. Sur iOS, la demande de
/// retrait reste possible, sans prix ni bouton de paiement.
bool paiementCartePhysiqueVisible({
  bool? surWeb,
  TargetPlatform? plateforme,
}) =>
    !paiementsMasquesIos(
      estWeb: surWeb ?? kIsWeb,
      plateforme: plateforme,
    );

/// Statut d'une demande de carte physique.
enum StatutCartePhysique { aucune, enAttente, prete, retiree }

StatutCartePhysique statutCartePhysiqueDepuis(Object? valeur) {
  return switch ((valeur ?? '').toString()) {
    'en_attente' => StatutCartePhysique.enAttente,
    'prete' => StatutCartePhysique.prete,
    'retiree' => StatutCartePhysique.retiree,
    _ => StatutCartePhysique.aucune,
  };
}

String statutCartePhysiqueVersServeur(StatutCartePhysique statut) {
  return switch (statut) {
    StatutCartePhysique.aucune => '',
    StatutCartePhysique.enAttente => 'en_attente',
    StatutCartePhysique.prete => 'prete',
    StatutCartePhysique.retiree => 'retiree',
  };
}

/// Demande de carte physique renvoyée par le serveur.
/// Le montant n'est jamais porté par ce modèle. La page
/// décide seule de l'affichage du prix selon la plateforme.
class DemandeCartePhysique {
  const DemandeCartePhysique({
    this.id = '',
    this.statut = StatutCartePhysique.aucune,
    this.paiementStatut = '',
    this.paiementReference = '',
    this.demandeeLe,
    this.preteLe,
    this.retireeLe,
    this.nomMembre = '',
    this.matricule = '',
    this.etablissement = '',
  });

  final String id;
  final StatutCartePhysique statut;
  final String paiementStatut;
  final String paiementReference;
  final DateTime? demandeeLe;
  final DateTime? preteLe;
  final DateTime? retireeLe;
  final String nomMembre;
  final String matricule;
  final String etablissement;

  bool get existe => statut != StatutCartePhysique.aucune;
  bool get active =>
      statut == StatutCartePhysique.enAttente ||
      statut == StatutCartePhysique.prete;
  bool get paiementConfirme => paiementStatut == 'confirme';
  bool get paiementEnAttente => paiementStatut == 'en_attente';

  factory DemandeCartePhysique.depuisJson(Map<String, dynamic> j) {
    DateTime? date(Object? valeur) =>
        DateTime.tryParse((valeur ?? '').toString());
    return DemandeCartePhysique(
      id: (j['id'] ?? '').toString(),
      statut: statutCartePhysiqueDepuis(j['statut']),
      paiementStatut: (j['paiement_statut'] ?? '').toString(),
      paiementReference: (j['paiement_reference'] ?? '').toString(),
      demandeeLe: date(j['demandee_le'] ?? j['cree_le']),
      preteLe: date(j['prete_le']),
      retireeLe: date(j['retiree_le']),
      nomMembre: (j['nom_complet'] ?? '').toString(),
      matricule: (j['matricule'] ?? '').toString(),
      etablissement: (j['etablissement'] ?? '').toString(),
    );
  }
}
