// Modèles du module Comptabilité, 28 nov. 2026.
// Montants en unités mineures entières, jamais en décimaux
// approximatifs. Aucune donnée inventée : chaque champ vient
// d'une route /compta, ou reste vide. Les montants de la
// maquette ne sont jamais repris ici.
// Devise par défaut XOF, devise de référence CAD, ECO prêt
// en réglage mais non sélectionnable tant qu'inactif.
library;

import '../i18n.dart';

// ------------------------------------------------------------------
// Devises
// ------------------------------------------------------------------

/// Devises acceptées en opération, dans l'ordre d'affichage.
const devisesCompta = ['XOF', 'CAD', 'USD', 'EUR', 'XAF'];

/// Nombre de décimales de l'unité mineure : XOF, XAF et ECO
/// n'ont pas de centimes, CAD, USD et EUR en ont deux.
int decimalesDevise(String devise) {
  switch (devise) {
    case 'CAD':
    case 'USD':
    case 'EUR':
      return 2;
    default:
      return 0;
  }
}

/// ECO, future devise régionale, prête en réglage seulement.
const deviseEcoInactive = true;

/// Montant mineur vers montant majeur, 100000 XOF donne 100000,
/// 50000 CAD donne 500,00.
double montantMajeur(int minor, String devise) {
  if (decimalesDevise(devise) == 0) return minor.toDouble();
  return minor / 100;
}

/// Montant majeur saisi vers unités mineures, arrondi à
/// l'unité mineure la plus proche.
int montantMineur(double majeur, String devise) {
  if (decimalesDevise(devise) == 0) return majeur.round();
  return (majeur * 100).round();
}

/// Montant mineur mis en forme, « 650 000 XOF », « 500,00 CAD ».
String formaterMontant(int minor, String devise) {
  final negatif = minor < 0;
  final abs = minor.abs();
  final dec = decimalesDevise(devise);
  final entier = dec == 0 ? abs : abs ~/ 100;
  final s = entier.toString();
  final b = StringBuffer();
  for (var i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 == 0) b.write(' ');
    b.write(s[i]);
  }
  final texte = dec == 0
      ? b.toString()
      : '$b,${(abs % 100).toString().padLeft(2, '0')}';
  return '${negatif ? '-' : ''}$texte $devise';
}

/// Ligne de conversion affichée, origine et converti avec
/// le taux et sa date, RG07.
String texteConversion({
  required int origineMinor,
  required String origineDevise,
  required int convertiMinor,
  required String deviseReference,
  String? taux,
  String? dateTaux,
}) {
  final base =
      '${formaterMontant(origineMinor, origineDevise)} = ${formaterMontant(convertiMinor, deviseReference)}';
  if (taux == null || taux.isEmpty) return base;
  final date = dateTaux == null || dateTaux.isEmpty ? '' : ', taux du $dateTaux';
  return '$base (taux $taux$date)';
}

// ------------------------------------------------------------------
// Validateurs purs, testés sans widget
// ------------------------------------------------------------------

/// Montant saisi : obligatoire, numérique, strictement positif.
String? validerMontantSaisi(String? valeur) {
  final texte = (valeur ?? '').trim().replaceAll(' ', '').replaceAll(',', '.');
  if (texte.isEmpty) return tr('Le montant est obligatoire.');
  final nombre = double.tryParse(texte);
  if (nombre == null) return tr('Le montant doit être un nombre.');
  if (nombre <= 0) return tr('Le montant doit être supérieur à 0.');
  return null;
}

/// Libellé : obligatoire, au moins 3 caractères.
String? validerLibelle(String? valeur) {
  final texte = (valeur ?? '').trim();
  if (texte.isEmpty) return tr('Le libellé est obligatoire.');
  if (texte.length < 3) return tr('Le libellé est trop court.');
  return null;
}

/// Motif de rejet : obligatoire, RG03 du cahier, un rejet
/// sans motif est refusé.
String? validerMotifRejet(String? valeur) {
  final texte = (valeur ?? '').trim();
  if (texte.isEmpty) return tr('Le motif du rejet est obligatoire.');
  return null;
}

/// Justificatif de dépense : obligatoire, sans lui l'envoi
/// est refusé. Critère de validation du cahier des charges.
String? validerJustificatifDepense(bool aJustificatif) {
  if (!aJustificatif) return tr('Le justificatif est obligatoire pour une dépense.');
  return null;
}

/// Catégories de recettes du cahier des charges.
const categoriesRecettes = [
  'Dons',
  'Offrandes',
  'Cotisations',
  'Contributions des membres',
  'Partenariats',
  'Sponsoring',
  'Collectes',
  "Recettes d'événements",
  'Autres revenus',
];

/// Catégories de dépenses du cahier des charges.
const categoriesDepenses = [
  'Transport',
  'Logistique',
  'Communication',
  'Restauration',
  'Hébergement',
  'Location',
  'Administration',
  'Événementiel',
  'Social',
  'Autres',
];

// ------------------------------------------------------------------
// Lecture JSON tolérante
// ------------------------------------------------------------------

int _entier(dynamic v) {
  if (v is num) return v.toInt();
  return int.tryParse((v ?? '').toString()) ?? 0;
}

String _texte(dynamic v) => (v ?? '').toString();

List<Map<String, dynamic>> _liste(dynamic v) {
  if (v is List) {
    return v.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
  }
  return const [];
}

/// Liste de textes, pour les alertes, activités, droits
/// et périodes clôturées : _liste ne garde que les Map.
/// Une alerte serveur est un objet {type, message} : on
/// garde son message, pas sa représentation brute.
List<String> _textes(dynamic v) {
  if (v is List) {
    return v.map((e) {
      if (e is Map) {
        final m = Map<String, dynamic>.from(e);
        return (m['message'] ?? m['libelle'] ?? m['nom'] ?? e.toString())
            .toString();
      }
      return e.toString();
    }).toList();
  }
  return const [];
}

Map<String, dynamic> _objet(dynamic v) {
  if (v is Map) return Map<String, dynamic>.from(v);
  return const {};
}

// ------------------------------------------------------------------
// Transactions
// ------------------------------------------------------------------

/// Libellé lisible d'un statut de transaction.
/// Statuts du serveur : en_attente, validee_1, validee_2,
/// a_payer, payee, comptabilisee, rejetee.
String libelleStatutCompta(String statut) {
  switch (statut) {
    case 'validee':
    case 'comptabilisee':
    case 'payee':
      return tr('Comptabilisée');
    case 'en_attente':
      return tr('En attente du comptable');
    case 'validee_1':
      return tr("En attente de l'administrateur général");
    case 'validee_2':
      return tr('Validée, à payer');
    case 'a_payer':
      return tr('À payer');
    case 'rejetee':
      return tr('Rejetée');
    default:
      return statut.isEmpty ? tr('En attente') : statut;
  }
}

/// Étape du workflow, 1 à 5, du cahier des charges : demande,
/// comptable, administrateur général, à payer, comptabilisée.
int etapeValidation(String statut) {
  switch (statut) {
    case 'en_attente':
      return 2;
    case 'validee_1':
      return 3;
    case 'validee_2':
    case 'a_payer':
      return 4;
    case 'validee':
    case 'comptabilisee':
    case 'payee':
      return 5;
    default:
      return 1;
  }
}

List<String> get etapesValidation => [
      tr('Demande envoyée'),
      tr('Comptable'),
      tr('Administrateur général'),
      tr('À payer'),
      tr('Comptabilisée'),
    ];

/// Une validation d'une transaction.
class ComptaValidation {
  const ComptaValidation({
    required this.etape,
    required this.statut,
    this.par = '',
    this.date,
    this.motif = '',
  });
  final int etape;
  final String statut;
  final String par;
  final String? date;
  final String motif;

  factory ComptaValidation.depuisJson(Map<String, dynamic> j) =>
      ComptaValidation(
        etape: _entier(j['etape']),
        statut: _texte(j['decision'] ?? j['statut']),
        par: _texte(
            j['par'] ?? j['valide_par'] ?? j['valideur_id'] ?? j['auteur']),
        date: _texte(j['date'] ?? j['cree_le']).isEmpty
            ? null
            : _texte(j['date'] ?? j['cree_le']),
        motif: _texte(j['motif']),
      );
}

/// Une transaction, recette, dépense ou transfert.
class ComptaTransaction {
  const ComptaTransaction({
    required this.id,
    required this.reference,
    required this.type,
    required this.libelle,
    required this.montantMinor,
    required this.devise,
    required this.statut,
    this.montantConvertiMinor = 0,
    this.deviseReference = 'CAD',
    this.taux = '',
    this.dateTaux = '',
    this.categorie = '',
    this.departement = '',
    this.departementId = '',
    this.activite = '',
    this.compte = '',
    this.compteId = '',
    this.dateOperation = '',
    this.justificatifNom = '',
    this.justificatifFichierId = '',
    this.justificatifUrl = '',
    this.validations = const [],
    this.ecritureId = '',
    this.ecritureReference = '',
  });
  final String id;
  final String reference;
  final String type;
  final String libelle;
  final int montantMinor;
  final String devise;
  final String statut;
  final int montantConvertiMinor;
  final String deviseReference;
  final String taux;
  final String dateTaux;
  final String categorie;
  final String departement;
  final String departementId;
  final String activite;
  final String compte;
  final String compteId;
  final String dateOperation;
  final String justificatifNom;
  final String justificatifFichierId;
  final String justificatifUrl;
  final List<ComptaValidation> validations;
  final String ecritureId;
  final String ecritureReference;

  bool get estRecette => type == 'recette';
  bool get estDepense => type == 'depense';
  bool get estTransfert => type == 'transfert';

  /// Texte de conversion, origine et converti, RG07.
  String get conversion => texteConversion(
        origineMinor: montantMinor,
        origineDevise: devise,
        convertiMinor: montantConvertiMinor,
        deviseReference: deviseReference,
        taux: taux,
        dateTaux: dateTaux,
      );

  factory ComptaTransaction.depuisJson(Map<String, dynamic> j) {
    final conv = _objet(j['conversion']);
    final devise = _texte(j['devise']).isEmpty ? 'XOF' : _texte(j['devise']);
    final deviseReference =
        _texte(conv['devise_reference'] ?? conv['devise'] ?? j['devise_reference'])
                .isEmpty
            ? 'CAD'
            : _texte(
                conv['devise_reference'] ?? conv['devise'] ?? j['devise_reference']);
    // Taux du serveur en millionièmes, 1 unité de la devise
    // vaut taux_million / 1 000 000 en devise de référence.
    final tauxMillion = conv['taux_million'] ?? j['taux_million'];
    final tauxTexte = _texte(conv['taux'] ?? j['taux']);
    final taux = tauxTexte.isNotEmpty
        ? tauxTexte
        : tauxMillion is num
            ? '1 $devise = ${(tauxMillion / 1000000).toString()} $deviseReference'
            : '';
    final justificatifId = _texte(j['justificatif_fichier_id']);
    final justificatifNom = _texte(j['justificatif_nom'] ?? j['justificatif']);
    return ComptaTransaction(
      id: _texte(j['id']),
      reference: _texte(j['reference']),
      type: _texte(j['type']),
      libelle: _texte(j['libelle'] ?? j['description']),
      montantMinor: _entier(j['montant_minor'] ?? j['montantMinor']),
      devise: devise,
      statut: _texte(j['statut']),
      montantConvertiMinor: _entier(conv['montant_minor'] ??
          j['montant_ref_minor'] ??
          j['montant_converti_minor']),
      deviseReference: deviseReference,
      taux: taux,
      dateTaux: _texte(conv['date_taux'] ?? j['date_taux']),
      categorie: _texte(j['categorie']),
      departement: _texte(j['departement'] ?? j['departement_nom']),
      departementId: _texte(j['departement_id']),
      activite: _texte(j['activite'] ?? j['activite_nom']),
      compte: _texte(j['compte'] ?? j['compte_nom']),
      compteId: _texte(j['compte_id']),
      dateOperation: _texte(j['date_operation'] ?? j['date']),
      justificatifNom: justificatifNom.isNotEmpty
          ? justificatifNom
          : justificatifId.isNotEmpty
              ? tr('Justificatif joint')
              : '',
      justificatifFichierId: justificatifId,
      justificatifUrl: _texte(j['justificatif_url']),
      validations: _liste(j['validations'])
          .map(ComptaValidation.depuisJson)
          .toList(),
      ecritureId: _texte(_objet(j['ecriture'])['id']),
      ecritureReference: _texte(_objet(j['ecriture'])['reference']),
    );
  }
}

// ------------------------------------------------------------------
// Tableau de bord
// ------------------------------------------------------------------

class ComptaTableauBord {
  const ComptaTableauBord({
    this.recettesMinor = 0,
    this.depensesPayeesMinor = 0,
    this.engageesMinor = 0,
    this.devise = 'XOF',
    this.tresorerieParCompte = const [],
    this.budgetConsommePct = 0,
    this.enAttente = 0,
    this.alertes = const [],
    this.dernieres = const [],
    this.evolution = const [],
  });
  final int recettesMinor;
  final int depensesPayeesMinor;
  final int engageesMinor;
  final String devise;
  final List<ComptaCompte> tresorerieParCompte;
  final int budgetConsommePct;
  final int enAttente;
  final List<String> alertes;
  final List<ComptaTransaction> dernieres;
  final List<Map<String, dynamic>> evolution;

  factory ComptaTableauBord.depuisJson(Map<String, dynamic> j) =>
      ComptaTableauBord(
        recettesMinor: _entier(j['recettes_minor'] ?? j['recettes']),
        depensesPayeesMinor:
            _entier(j['depenses_payees_minor'] ?? j['depenses_payees']),
        engageesMinor: _entier(j['engagees_minor'] ??
            j['engagees_non_payees_minor'] ??
            j['engagees']),
        devise: _texte(j['devise_affichage'] ?? j['devise']).isEmpty
            ? 'XOF'
            : _texte(j['devise_affichage'] ?? j['devise']),
        tresorerieParCompte:
            _liste(j['tresorerie'] ?? j['tresorerie_par_compte'])
                .map(ComptaCompte.depuisJson)
                .toList(),
        budgetConsommePct: _entier(j['budget_consomme_pct']),
        enAttente: _entier(j['en_attente']),
        alertes: _textes(j['alertes']),
        dernieres: _liste(j['dernieres_operations'])
            .map(ComptaTransaction.depuisJson)
            .toList(),
        evolution: _liste(j['evolution']),
      );
}

// ------------------------------------------------------------------
// Trésorerie et comptes
// ------------------------------------------------------------------

class ComptaCompte {
  const ComptaCompte({
    required this.id,
    required this.nom,
    required this.devise,
    this.type = '',
    this.soldeInitialMinor = 0,
    this.entreesMinor = 0,
    this.sortiesMinor = 0,
    this.soldeMinor = 0,
  });
  final String id;
  final String nom;
  final String devise;
  final String type;
  final int soldeInitialMinor;
  final int entreesMinor;
  final int sortiesMinor;
  final int soldeMinor;

  factory ComptaCompte.depuisJson(Map<String, dynamic> j) => ComptaCompte(
        id: _texte(j['id'] ?? j['compte_id']),
        nom: _texte(j['nom'] ?? j['libelle']),
        devise: _texte(j['devise']).isEmpty ? 'XOF' : _texte(j['devise']),
        type: _texte(j['type']),
        soldeInitialMinor: _entier(j['solde_initial_minor']),
        entreesMinor: _entier(j['entrees_minor']),
        sortiesMinor: _entier(j['sorties_minor']),
        soldeMinor: _entier(j['solde_minor'] ?? j['solde']),
      );
}

class ComptaRapprochement {
  const ComptaRapprochement({
    required this.id,
    required this.compteId,
    this.total = 0,
    this.pointes = 0,
    this.aVerifier = 0,
    this.mouvements = const [],
  });
  final String id;
  final String compteId;
  final int total;
  final int pointes;
  final int aVerifier;
  final List<Map<String, dynamic>> mouvements;

  factory ComptaRapprochement.depuisJson(Map<String, dynamic> j) {
    final total = _entier(j['total'] ?? j['total_lignes']);
    final pointes = _entier(j['pointes'] ?? j['pointees']);
    return ComptaRapprochement(
      id: _texte(j['id']),
      compteId: _texte(j['compte_id']),
      total: total,
      pointes: pointes,
      aVerifier: _entier(j['a_verifier']) == 0 && total > 0
          ? total - pointes
          : _entier(j['a_verifier']),
      mouvements: _liste(j['mouvements'] ?? j['lignes']),
    );
  }
}

// ------------------------------------------------------------------
// Budgets
// ------------------------------------------------------------------

/// Alerte de consommation : 70, 90 ou 100 pour cent.
String? alerteBudget(int consommePct) {
  if (consommePct >= 100) return tr('Budget dépassé');
  if (consommePct >= 90) return tr('Alerte 90 %');
  if (consommePct >= 70) return tr('Alerte 70 %');
  return null;
}

class ComptaBudget {
  const ComptaBudget({
    required this.id,
    required this.nom,
    required this.prevuMinor,
    required this.payeMinor,
    required this.engageMinor,
    required this.devise,
    this.periode = '',
    this.departement = '',
    this.departementId = '',
    this.activite = '',
    this.type = '',
    this.annee = 0,
    this.mois,
  });
  final String id;
  final String nom;
  final int prevuMinor;
  final int payeMinor;
  final int engageMinor;
  final String devise;
  final String periode;
  final String departement;
  final String departementId;
  final String activite;
  final String type;
  final int annee;
  final int? mois;

  int get disponibleMinor => prevuMinor - payeMinor - engageMinor;

  /// Consommation, payé et engagé sur prévu, RG11.
  int get consommePct {
    if (prevuMinor <= 0) return 0;
    return ((payeMinor + engageMinor) * 100 / prevuMinor).round();
  }

  String? get alerte => alerteBudget(consommePct);

  factory ComptaBudget.depuisJson(Map<String, dynamic> j) => ComptaBudget(
        id: _texte(j['id']),
        nom: _texte(j['nom'] ?? j['libelle']),
        prevuMinor: _entier(j['prevu_minor'] ?? j['prevu']),
        payeMinor: _entier(j['paye_minor'] ?? j['paye']),
        engageMinor: _entier(j['engage_minor'] ?? j['engage']),
        devise: _texte(j['devise']).isEmpty ? 'XOF' : _texte(j['devise']),
        periode: _texte(j['periode']),
        departement: _texte(j['departement'] ?? j['departement_nom']),
        departementId: _texte(j['departement_id']),
        activite: _texte(j['activite']),
        type: _texte(j['type']),
        annee: _entier(j['annee']),
        mois: j['mois'] == null ? null : _entier(j['mois']),
      );
}

// ------------------------------------------------------------------
// Départements
// ------------------------------------------------------------------

class ComptaDepartement {
  const ComptaDepartement({
    required this.id,
    required this.nom,
    this.responsable = '',
    this.budgetMinor = 0,
    this.recettesMinor = 0,
    this.depensesMinor = 0,
    this.devise = 'XOF',
    this.activites = const [],
  });
  final String id;
  final String nom;
  final String responsable;
  final int budgetMinor;
  final int recettesMinor;
  final int depensesMinor;
  final String devise;
  final List<String> activites;

  /// Solde analytique : recettes moins dépenses.
  int get soldeMinor => recettesMinor - depensesMinor;

  factory ComptaDepartement.depuisJson(Map<String, dynamic> j) =>
      ComptaDepartement(
        id: _texte(j['id']),
        nom: _texte(j['nom']),
        responsable: _texte(j['responsable'] ?? j['responsable_nom']),
        budgetMinor: _entier(
            j['budget_minor'] ?? j['budget_ref_minor'] ?? j['budget']),
        recettesMinor: _entier(
            j['recettes_minor'] ?? j['recettes_ref_minor'] ?? j['recettes']),
        depensesMinor: _entier(
            j['depenses_minor'] ?? j['depenses_ref_minor'] ?? j['depenses']),
        devise: _texte(j['devise']).isEmpty ? 'XOF' : _texte(j['devise']),
        activites: _textes(j['activites']),
      );
}

// ------------------------------------------------------------------
// Journal, partie double, RG06
// ------------------------------------------------------------------

class ComptaLigneEcriture {
  const ComptaLigneEcriture({
    required this.compteCode,
    required this.compteNom,
    this.debitMinor = 0,
    this.creditMinor = 0,
  });
  final String compteCode;
  final String compteNom;
  final int debitMinor;
  final int creditMinor;

  factory ComptaLigneEcriture.depuisJson(Map<String, dynamic> j) =>
      ComptaLigneEcriture(
        compteCode: _texte(j['compte_code'] ?? j['code']),
        compteNom: _texte(j['compte_nom'] ?? j['libelle']),
        debitMinor: _entier(j['debit_minor'] ?? j['debit']),
        creditMinor: _entier(j['credit_minor'] ?? j['credit']),
      );
}

class ComptaEcriture {
  const ComptaEcriture({
    required this.id,
    required this.reference,
    this.journal = '',
    this.date = '',
    this.libelle = '',
    this.statut = '',
    this.lignes = const [],
  });
  final String id;
  final String reference;
  final String journal;
  final String date;
  final String libelle;
  final String statut;
  final List<ComptaLigneEcriture> lignes;

  int get totalDebit =>
      lignes.fold(0, (s, l) => s + l.debitMinor);
  int get totalCredit =>
      lignes.fold(0, (s, l) => s + l.creditMinor);

  /// RG06 : une écriture n'est enregistrable que si
  /// le total débit égale le total crédit.
  bool get equilibree => totalDebit == totalCredit && totalDebit > 0;

  factory ComptaEcriture.depuisJson(Map<String, dynamic> j) =>
      ComptaEcriture(
        id: _texte(j['id']),
        reference: _texte(j['reference']),
        journal: _texte(j['journal']),
        date: _texte(j['date'] ?? j['date_ecriture']),
        libelle: _texte(j['libelle'] ?? j['description']),
        statut: _texte(j['statut']),
        lignes: _liste(j['lignes'])
            .map(ComptaLigneEcriture.depuisJson)
            .toList(),
      );
}

class ComptaComptePlan {
  const ComptaComptePlan({
    required this.code,
    required this.nom,
    this.id = '',
    this.type = '',
    this.actif = true,
    this.soldeDebitMinor = 0,
    this.soldeCreditMinor = 0,
  });
  final String code;
  final String nom;
  final String id;
  final String type;
  final bool actif;
  final int soldeDebitMinor;
  final int soldeCreditMinor;

  factory ComptaComptePlan.depuisJson(Map<String, dynamic> j) =>
      ComptaComptePlan(
        code: _texte(j['code'] ?? j['compte_code']),
        nom: _texte(j['nom'] ?? j['libelle']),
        id: _texte(j['id']),
        type: _texte(j['type']),
        actif: j['actif'] != false,
        soldeDebitMinor: _entier(j['solde_debit_minor'] ??
            j['debit_minor'] ??
            j['debit']),
        soldeCreditMinor: _entier(j['solde_credit_minor'] ??
            j['credit_minor'] ??
            j['credit']),
      );
}

// ------------------------------------------------------------------
// États, devises, rôles, audit, paramètres
// ------------------------------------------------------------------

class ComptaEtatLigne {
  const ComptaEtatLigne({required this.libelle, required this.montantMinor});
  final String libelle;
  final int montantMinor;

  factory ComptaEtatLigne.depuisJson(Map<String, dynamic> j) =>
      ComptaEtatLigne(
        libelle: _texte(j['libelle']),
        montantMinor: _entier(j['montant_minor'] ?? j['montant']),
      );
}

class ComptaDevise {
  const ComptaDevise({
    required this.code,
    required this.role,
    this.tauxVersCad = '',
    this.active = true,
  });
  final String code;
  final String role;
  final String tauxVersCad;
  final bool active;

  factory ComptaDevise.depuisJson(Map<String, dynamic> j) => ComptaDevise(
        code: _texte(j['code'] ?? j['devise']),
        role: _texte(j['role']),
        tauxVersCad: _texte(j['taux_vers_cad'] ?? j['taux']),
        active: j['active'] != false && _texte(j['statut']) != 'inactive',
      );
}

class ComptaRole {
  const ComptaRole({
    required this.id,
    required this.code,
    required this.libelle,
    this.droits = const [],
  });
  final String id;
  final String code;
  final String libelle;
  final List<String> droits;

  factory ComptaRole.depuisJson(Map<String, dynamic> j) {
    // Le serveur renvoie des affectations, {membre_nom, role,
    // departement_id}, pas des définitions de rôles.
    final role = _texte(j['code'] ?? j['role']);
    final membre = _texte(j['membre_nom']);
    return ComptaRole(
      id: _texte(j['id']),
      code: role,
      libelle: _texte(j['libelle'] ?? j['nom']).isNotEmpty
          ? _texte(j['libelle'] ?? j['nom'])
          : membre.isNotEmpty
              ? membre
              : role,
      droits: _textes(j['droits']).isNotEmpty
          ? _textes(j['droits'])
          : role.isNotEmpty
              ? ['Rôle : $role']
              : const [],
    );
  }
}

class ComptaAudit {
  const ComptaAudit({
    required this.date,
    required this.auteur,
    required this.action,
    this.avant = '',
    this.apres = '',
  });
  final String date;
  final String auteur;
  final String action;
  final String avant;
  final String apres;

  factory ComptaAudit.depuisJson(Map<String, dynamic> j) => ComptaAudit(
        date: _texte(j['date'] ?? j['cree_le']),
        auteur: _texte(j['auteur'] ?? j['acteur_id'] ?? j['qui']),
        action: _texte(j['action']),
        avant: _texte(j['avant']),
        apres: _texte(j['apres']),
      );
}

class ComptaParametres {
  const ComptaParametres({
    this.deviseDefaut = 'XOF',
    this.deviseReference = 'CAD',
    this.ecoActif = false,
    this.seuil70 = 70,
    this.seuil90 = 90,
    this.seuil100 = 100,
    this.exercice = '',
    this.periodesCloturees = const [],
  });
  final String deviseDefaut;
  final String deviseReference;
  final bool ecoActif;
  final int seuil70;
  final int seuil90;
  final int seuil100;
  final String exercice;
  final List<String> periodesCloturees;

  factory ComptaParametres.depuisJson(Map<String, dynamic> j) {
    // Le serveur renvoie seuils comme une liste [70, 90, 100].
    final seuils = _textes(j['seuils'])
        .map((s) => int.tryParse(s) ?? 0)
        .where((s) => s > 0)
        .toList();
    int seuil(int index, int defaut) =>
        seuils.length > index ? seuils[index] : defaut;
    return ComptaParametres(
      deviseDefaut:
          _texte(j['devise_defaut']).isEmpty ? 'XOF' : _texte(j['devise_defaut']),
      deviseReference: _texte(j['devise_reference']).isEmpty
          ? 'CAD'
          : _texte(j['devise_reference']),
      ecoActif: j['eco_actif'] == true,
      seuil70: _entier(j['seuil_70']) != 0 ? _entier(j['seuil_70']) : seuil(0, 70),
      seuil90: _entier(j['seuil_90']) != 0 ? _entier(j['seuil_90']) : seuil(1, 90),
      seuil100:
          _entier(j['seuil_100']) != 0 ? _entier(j['seuil_100']) : seuil(2, 100),
      exercice: _texte(j['exercice']),
      periodesCloturees: _textes(j['periodes_cloturees']),
    );
  }
}

/// Types de rapports du contrat, avec leur libellé.
List<(String, String)> get typesRapportsCompta => [
      ('bilan', tr('Bilan annuel consolidé')),
      ('resultat', tr('Compte de résultat')),
      ('tresorerie', tr('État de trésorerie')),
      ('balance', tr('Balance générale')),
      ('grand-livre', tr('Grand livre complet')),
      ('recettes', tr('Rapport des recettes')),
      ('depenses', tr('Rapport des dépenses')),
      ('departement', tr('Rapport par département')),
      ('evenement', tr('Rapport par événement')),
      ('budgets', tr('Rapport des budgets')),
      ('en-attente', tr('Opérations en attente')),
    ];
