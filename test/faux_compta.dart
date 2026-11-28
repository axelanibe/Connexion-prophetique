// Faux service Comptabilité pour les tests, 28 nov. 2026.
// Données de test seulement, jamais de vraies opérations.
import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/service_compta.dart';

ComptaTransaction _transactionTest({
  required String id,
  required String reference,
  required String statut,
  int montantMinor = 450000,
  String type = 'depense',
  String libelle = 'Location salle, conférence',
  String compteId = 'c1',
}) =>
    ComptaTransaction(
      id: id,
      reference: reference,
      type: type,
      libelle: libelle,
      montantMinor: montantMinor,
      devise: 'XOF',
      statut: statut,
      montantConvertiMinor: 99000,
      deviseReference: 'CAD',
      taux: '1 CAD = 455 XOF',
      dateTaux: '2026-11-22',
      categorie: 'Location',
      departement: 'Événementiel',
      compte: 'Banque principale',
      compteId: compteId,
      dateOperation: '2026-11-22',
      ecritureReference: 'JE-2026-000142',
      validations: const [
        ComptaValidation(etape: 1, statut: 'validee', par: 'Comptable'),
      ],
    );

class FauxServiceCompta implements ServiceCompta {
  var tableau = const ComptaTableauBord(
    recettesMinor: 4850000,
    depensesPayeesMinor: 3120000,
    engageesMinor: 480000,
    devise: 'XOF',
    budgetConsommePct: 68,
    enAttente: 3,
    alertes: ['Budget Communication à 88 %'],
    dernieres: [],
  );
  var listeTransactions = <ComptaTransaction>[
    _transactionTest(
        id: 't1', reference: 'DEP-2026-0089', statut: 'en_attente'),
    _transactionTest(
        id: 't2',
        reference: 'DEP-2026-0090',
        statut: 'validee_1',
        montantMinor: 68000,
        libelle: 'Impression, formation'),
  ];
  var ecritures = <ComptaEcriture>[
    const ComptaEcriture(
      id: 'e1',
      reference: 'JE-2026-000142',
      libelle: 'Dons',
      lignes: [
        ComptaLigneEcriture(
            compteCode: '512', compteNom: 'Banque', debitMinor: 650000),
        ComptaLigneEcriture(
            compteCode: '754', compteNom: 'Dons reçus', creditMinor: 650000),
      ],
    ),
    const ComptaEcriture(
      id: 'e2',
      reference: 'JE-2026-000143',
      libelle: 'Écriture de test déséquilibrée',
      lignes: [
        ComptaLigneEcriture(
            compteCode: '512', compteNom: 'Banque', debitMinor: 100000),
        ComptaLigneEcriture(
            compteCode: '754', compteNom: 'Dons reçus', creditMinor: 90000),
      ],
    ),
  ];
  var appelsValider = <(String, int)>[];
  var appelsRejeter = <(String, String)>[];
  var depensesCreees = 0;
  var recettesCreees = 0;
  String? dernierCompteRecette;
  String? dernierCompteDepense;
  String? dernierBeneficiaireDepense;
  String? dernierDepartementRecette;
  String? derniereActiviteRecette;
  String? dernierDepartementDepense;
  String? derniereActiviteDepense;
  var budgetsCrees = <Map<String, dynamic>>[];
  var budgetsModifies = <(String, Map<String, dynamic>)>[];
  var comptesCrees = <Map<String, dynamic>>[];
  var plansCrees = <Map<String, dynamic>>[];
  var plansModifies = <(String, Map<String, dynamic>)>[];
  var rolesCrees = <Map<String, dynamic>>[];
  var rolesSupprimes = <String>[];
  var appelsPointer = <(String, String, String?)>[];
  String? dernierePeriodeBudgets;
  String? dernierePeriodeAudit;
  String? derniereActiviteRapport;

  @override
  Future<ComptaTableauBord> tableauDeBord(
          {String? periode, String? departementId, String? deviseAffichage}) async =>
      tableau;

  @override
  Future<List<ComptaTransaction>> transactions(
          {String? recherche,
          String? type,
          String? statut,
          String? devise,
          String? departementId,
          String? periode,
          int page = 1}) async =>
      listeTransactions;

  @override
  Future<ComptaTransaction> transaction(String id) async =>
      listeTransactions.firstWhere((t) => t.id == id,
          orElse: () => listeTransactions.first);

  @override
  Future<Map<String, dynamic>> creerRecette({
    required int montantMinor,
    required String devise,
    required String categorie,
    required String dateOperation,
    String? departementId,
    String? activite,
    String? compteId,
    required String libelle,
    List<int>? justificatifOctets,
    String? justificatifNom,
  }) async {
    recettesCreees++;
    dernierCompteRecette = compteId;
    dernierDepartementRecette = departementId;
    derniereActiviteRecette = activite;
    return {'reference': 'REC-2026-0143'};
  }

  @override
  Future<Map<String, dynamic>> creerDepense({
    required int montantMinor,
    required String devise,
    required String categorie,
    required String dateOperation,
    String? departementId,
    String? activite,
    String? compteId,
    required String libelle,
    String? beneficiaire,
    required List<int> justificatifOctets,
    required String justificatifNom,
  }) async {
    depensesCreees++;
    dernierCompteDepense = compteId;
    dernierBeneficiaireDepense = beneficiaire;
    dernierDepartementDepense = departementId;
    derniereActiviteDepense = activite;
    return {'reference': 'DEP-2026-0092'};
  }

  @override
  Future<void> valider(String id, int etape) async {
    appelsValider.add((id, etape));
  }

  @override
  Future<void> rejeter(String id, String motif) async {
    appelsRejeter.add((id, motif));
  }

  @override
  Future<void> payer(String id) async {}

  @override
  Future<void> transfert({
    required String compteSourceId,
    required String compteCibleId,
    required int montantMinor,
    required String devise,
    required String libelle,
  }) async {}

  @override
  Future<List<ComptaCompte>> comptes() async => const [
        ComptaCompte(
            id: 'c1',
            nom: 'Banque principale',
            devise: 'XOF',
            soldeMinor: 4900000),
      ];

  @override
  Future<ComptaCompte> compte(String id) async =>
      const ComptaCompte(
          id: 'c1',
          nom: 'Banque principale',
          devise: 'XOF',
          soldeInitialMinor: 1800000,
          entreesMinor: 5200000,
          sortiesMinor: 2100000,
          soldeMinor: 4900000);

  @override
  Future<void> creerCompte(Map<String, dynamic> corps) async {
    comptesCrees.add(corps);
  }

  @override
  Future<ComptaRapprochement> rapprocher(String compteId,
          {required List<int> csvOctets, required String csvNom}) async =>
      const ComptaRapprochement(id: 'r1', compteId: 'c1', total: 2, pointes: 1, aVerifier: 1);

  @override
  Future<ComptaRapprochement> rapprochement(String id) async =>
      const ComptaRapprochement(
        id: 'r1',
        compteId: 'c1',
        total: 2,
        pointes: 1,
        aVerifier: 1,
        mouvements: [
          {
            'id': 'l1',
            'libelle': 'Virement reçu',
            'date_mouvement': '2026-11-05',
            'montant_minor': 50000,
            'transaction_id': null,
            'pointe': false,
          },
          {
            'id': 'l2',
            'libelle': 'Retrait',
            'date_mouvement': '2026-11-06',
            'montant_minor': 20000,
            'transaction_id': null,
            'pointe': false,
          },
        ],
      );

  @override
  Future<void> pointer(String rapprochementId, String mouvementId,
      {String? transactionId}) async {
    appelsPointer.add((rapprochementId, mouvementId, transactionId));
  }

  @override
  Future<void> saisirSoldeInitial(
      {required String compteId, required int soldeInitialMinor}) async {}

  @override
  Future<List<ComptaBudget>> budgets(
          {String? periode, String? departementId}) async {
    dernierePeriodeBudgets = periode;
    return const [
      ComptaBudget(
          id: 'b1',
          nom: 'Conférence annuelle',
          prevuMinor: 2000000,
          payeMinor: 1200000,
          engageMinor: 450000,
          devise: 'XOF'),
    ];
  }

  @override
  Future<ComptaBudget> budget(String id) async => const ComptaBudget(
      id: 'b1',
      nom: 'Conférence annuelle',
      prevuMinor: 2000000,
      payeMinor: 1200000,
      engageMinor: 450000,
      devise: 'XOF');

  @override
  Future<void> creerBudget(Map<String, dynamic> corps) async {
    budgetsCrees.add(corps);
  }

  @override
  Future<void> modifierBudget(
      String id, Map<String, dynamic> corps) async {
    budgetsModifies.add((id, corps));
  }

  @override
  Future<List<ComptaDepartement>> departements() async => const [
        ComptaDepartement(
            id: 'd1',
            nom: 'Événementiel',
            responsable: 'Responsable Événementiel',
            budgetMinor: 800000,
            recettesMinor: 120000,
            depensesMinor: 350000),
      ];

  @override
  Future<ComptaDepartement> departement(String id) async =>
      const ComptaDepartement(
          id: 'd1',
          nom: 'Événementiel',
          responsable: 'Responsable Événementiel',
          budgetMinor: 800000,
          recettesMinor: 120000,
          depensesMinor: 350000);

  @override
  Future<List<ComptaEcriture>> journal(
          {String? journal, String? periode}) async =>
      ecritures;

  @override
  Future<List<ComptaComptePlan>> plan() async => const [
        ComptaComptePlan(code: '512', nom: 'Banque'),
        ComptaComptePlan(code: '754', nom: 'Dons reçus'),
      ];

  @override
  Future<void> creerPlan(Map<String, dynamic> corps) async {
    plansCrees.add(corps);
  }

  @override
  Future<void> modifierPlan(String id, Map<String, dynamic> corps) async {
    plansModifies.add((id, corps));
  }

  @override
  Future<List<ComptaComptePlan>> grandLivre(
          {String? compteCode, String? periode}) async =>
      const [];

  @override
  Future<Map<String, dynamic>> balance({String? periode}) async => {
        'lignes': [
          {
            'code': '512',
            'nom': 'Banque',
            'solde_debit_minor': 5200000,
            'solde_credit_minor': 2100000
          },
        ],
      };

  @override
  Future<Map<String, dynamic>> creerEcriture(
          Map<String, dynamic> corps) async =>
      {'reference': 'JE-2026-000144'};

  @override
  Future<void> extournerEcriture(String id, String motif) async {}

  @override
  Future<List<ComptaEtatLigne>> etat(String nom,
          {String? exercice, String? periode, String? devise}) async =>
      const [ComptaEtatLigne(libelle: 'Trésorerie et banque', montantMinor: 1371000)];

  @override
  Future<List<int>> telechargerRapport(String type,
      {String? periode,
      String? departementId,
      String? activite,
      String? devise,
      String format = 'pdf'}) async {
    derniereActiviteRapport = activite;
    return [1, 2, 3];
  }

  @override
  Future<List<ComptaDevise>> devises() async => const [
        ComptaDevise(code: 'XOF', role: 'Devise par défaut des opérations', tauxVersCad: '1 CAD = 455 XOF'),
        ComptaDevise(code: 'CAD', role: 'Devise de référence, bilans consolidés', tauxVersCad: '1,00'),
      ];

  @override
  Future<Map<String, dynamic>> convertir(
          {required int montantMinor,
          required String deviseOrigine,
          required String deviseCible}) async =>
      {
        'montant_converti_minor': 22000,
        'taux': '1 CAD = 455 XOF',
      };

  @override
  Future<List<ComptaRole>> roles() async => const [
        ComptaRole(id: 'r1', code: 'admin_general', libelle: 'Administrateur général', droits: ['Seconde validation', 'Rapports', 'Paramètres']),
      ];

  @override
  Future<void> creerRole(Map<String, dynamic> corps) async {
    rolesCrees.add(corps);
  }

  @override
  Future<void> supprimerRole(String id) async {
    rolesSupprimes.add(id);
  }

  @override
  Future<List<ComptaAudit>> audit({String? periode}) async {
    dernierePeriodeAudit = periode;
    return const [
      ComptaAudit(
          date: '2026-11-24',
          auteur: 'Comptable',
          action: 'Validation étape 1, DEP-2026-0089',
          avant: 'en attente',
          apres: 'validée 1 sur 2'),
    ];
  }

  @override
  Future<ComptaParametres> parametres() async =>
      const ComptaParametres(
          deviseDefaut: 'XOF', deviseReference: 'CAD', exercice: '2026');

  @override
  Future<void> modifierParametres(Map<String, dynamic> corps) async {}

  @override
  Future<void> cloturerPeriode(String id) async {}

  @override
  Future<void> importerHistorique(
          {required List<int> csvOctets, required String csvNom}) async {}
}
