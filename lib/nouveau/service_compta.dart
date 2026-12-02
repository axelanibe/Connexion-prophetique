// Service du module Comptabilité, 28 nov. 2026.
// Les pages parlent à cette interface, jamais directement
// au client HTTP : les tests branchent un faux service.
// Lecture seule en GET, aucune écriture en base lors
// d'une lecture, règle d'or read-heavy.
import '../api.dart';
import 'modeles_compta.dart';
import '../i18n.dart';

List<Map<String, dynamic>> _items(dynamic data) {
  if (data is List) {
    return data.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
  }
  if (data is Map<String, dynamic>) {
    // Enveloppes du serveur : transactions, budgets, comptes,
    // departements, roles, audit, ecritures, plan.
    for (final cle in [
      'items',
      'data',
      'lignes',
      'transactions',
      'budgets',
      'comptes',
      'departements',
      'roles',
      'audit',
      'ecritures',
      'plan',
    ]) {
      final inner = data[cle];
      if (inner is List) {
        return inner
            .whereType<Map>()
            .map((e) => Map<String, dynamic>.from(e))
            .toList();
      }
    }
  }
  return const [];
}

Map<String, dynamic> _objet(dynamic data) {
  if (data is Map<String, dynamic>) {
    // Enveloppes simples du serveur : {budget}, {compte},
    // {departement}, {parametres}, {transaction}, {rapprochement}.
    for (final cle in [
      'data',
      'budget',
      'compte',
      'departement',
      'parametres',
      'transaction',
      'rapprochement',
      'ecriture',
      'plan',
      'role',
    ]) {
      final inner = data[cle];
      if (inner is Map) return Map<String, dynamic>.from(inner);
    }
    return data;
  }
  return const {};
}

abstract class ServiceCompta {
  Future<ComptaTableauBord> tableauDeBord(
      {String? periode, String? departementId, String? deviseAffichage});
  Future<List<ComptaTransaction>> transactions(
      {String? recherche,
      String? type,
      String? statut,
      String? devise,
      String? departementId,
      String? periode,
      int page = 1});
  Future<ComptaTransaction> transaction(String id);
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
  });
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
  });
  Future<void> valider(String id, int etape);
  Future<void> rejeter(String id, String motif);
  Future<void> payer(String id);
  Future<void> transfert({
    required String compteSourceId,
    required String compteCibleId,
    required int montantMinor,
    required String devise,
    required String libelle,
  });
  Future<List<ComptaCompte>> comptes();
  Future<ComptaCompte> compte(String id);
  Future<void> creerCompte(Map<String, dynamic> corps);
  Future<ComptaRapprochement> rapprocher(String compteId,
      {required List<int> csvOctets, required String csvNom});
  Future<ComptaRapprochement> rapprochement(String id);
  Future<void> pointer(String rapprochementId, String mouvementId,
      {String? transactionId});
  Future<void> saisirSoldeInitial(
      {required String compteId, required int soldeInitialMinor});
  Future<List<ComptaBudget>> budgets({String? periode, String? departementId});
  Future<ComptaBudget> budget(String id);
  Future<void> creerBudget(Map<String, dynamic> corps);
  Future<void> modifierBudget(String id, Map<String, dynamic> corps);
  Future<List<ComptaDepartement>> departements();
  Future<ComptaDepartement> departement(String id);
  Future<List<ComptaEcriture>> journal({String? journal, String? periode});
  Future<List<ComptaComptePlan>> plan();
  Future<void> creerPlan(Map<String, dynamic> corps);
  Future<void> modifierPlan(String id, Map<String, dynamic> corps);
  Future<List<ComptaComptePlan>> grandLivre(
      {String? compteCode, String? periode});
  Future<Map<String, dynamic>> balance({String? periode});
  Future<Map<String, dynamic>> creerEcriture(Map<String, dynamic> corps);
  Future<void> extournerEcriture(String id, String motif);
  Future<List<ComptaEtatLigne>> etat(String nom,
      {String? exercice, String? periode, String? devise});
  Future<List<int>> telechargerRapport(String type,
      {String? periode,
      String? departementId,
      String? activite,
      String? devise,
      String format = 'pdf'});
  Future<List<ComptaDevise>> devises();
  Future<Map<String, dynamic>> convertir(
      {required int montantMinor,
      required String deviseOrigine,
      required String deviseCible});
  Future<List<ComptaRole>> roles();
  Future<void> creerRole(Map<String, dynamic> corps);
  Future<void> supprimerRole(String id);
  Future<List<ComptaAudit>> audit({String? periode});
  Future<ComptaParametres> parametres();
  Future<void> modifierParametres(Map<String, dynamic> corps);
  Future<void> cloturerPeriode(String id);
  Future<void> importerHistorique(
      {required List<int> csvOctets, required String csvNom});
}

class ServiceComptaReel implements ServiceCompta {
  ServiceComptaReel({ApiClient? client}) : _api = client ?? api;
  final ApiClient _api;

  @override
  Future<ComptaTableauBord> tableauDeBord(
          {String? periode,
          String? departementId,
          String? deviseAffichage}) async =>
      ComptaTableauBord.depuisJson(_objet(await _api.fetchComptaTableauDeBord(
        periode: periode,
        departementId: departementId,
        deviseAffichage: deviseAffichage,
      )));

  @override
  Future<List<ComptaTransaction>> transactions(
          {String? recherche,
          String? type,
          String? statut,
          String? devise,
          String? departementId,
          String? periode,
          int page = 1}) async =>
      _items(await _api.fetchComptaTransactions(
        recherche: recherche,
        type: type,
        statut: statut,
        devise: devise,
        departementId: departementId,
        periode: periode,
        page: page,
      ))
          .map(ComptaTransaction.depuisJson)
          .toList();

  @override
  Future<ComptaTransaction> transaction(String id) async {
    final data = await _api.fetchComptaTransaction(id);
    // Détail serveur : {transaction, validations, ecriture,
    // conversion}. On fusionne avant lecture du modèle.
    final fusion = <String, dynamic>{};
    final tx = data['transaction'];
    if (tx is Map) fusion.addAll(Map<String, dynamic>.from(tx));
    fusion['validations'] = data['validations'];
    fusion['ecriture'] = data['ecriture'];
    fusion['conversion'] = data['conversion'];
    return ComptaTransaction.depuisJson(fusion);
  }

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
  }) =>
      _api.creerComptaRecette(
        montantMinor: montantMinor,
        devise: devise,
        categorie: categorie,
        dateOperation: dateOperation,
        departementId: departementId,
        activite: activite,
        compteId: compteId,
        libelle: libelle,
        justificatifOctets: justificatifOctets,
        justificatifNom: justificatifNom,
      );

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
  }) =>
      _api.creerComptaDepense(
        montantMinor: montantMinor,
        devise: devise,
        categorie: categorie,
        dateOperation: dateOperation,
        departementId: departementId,
        activite: activite,
        compteId: compteId,
        libelle: libelle,
        beneficiaire: beneficiaire,
        justificatifOctets: justificatifOctets,
        justificatifNom: justificatifNom,
      );

  @override
  Future<void> valider(String id, int etape) async {
    await _api.validerComptaTransaction(id, etape);
  }

  @override
  Future<void> rejeter(String id, String motif) async {
    await _api.rejeterComptaTransaction(id, motif);
  }

  @override
  Future<void> payer(String id) async {
    await _api.payerComptaTransaction(id);
  }

  @override
  Future<void> transfert({
    required String compteSourceId,
    required String compteCibleId,
    required int montantMinor,
    required String devise,
    required String libelle,
  }) async {
    await _api.creerComptaTransfert(
      compteSourceId: compteSourceId,
      compteCibleId: compteCibleId,
      montantMinor: montantMinor,
      devise: devise,
      libelle: libelle,
    );
  }

  @override
  Future<List<ComptaCompte>> comptes() async =>
      (await _api.fetchComptaComptes())
          .map(ComptaCompte.depuisJson)
          .toList();

  @override
  Future<void> creerCompte(Map<String, dynamic> corps) async {
    await _api.creerComptaCompte(corps);
  }

  @override
  Future<ComptaCompte> compte(String id) async {
    final data = await _api.fetchComptaCompte(id);
    final base = ComptaCompte.depuisJson(_objet(data));
    // Le serveur renvoie les entrées et sorties complètes,
    // calculées sur tous les mouvements, pas seulement les
    // 50 derniers. On les prend telles quelles quand elles
    // sont là, le calcul local ne sert plus que de repli.
    final compteJson = _objet(data);
    if (compteJson['entrees_minor'] is num &&
        compteJson['sorties_minor'] is num) {
      return base;
    }
    var entrees = 0;
    var sorties = 0;
    {
      for (final m in _items(data['mouvements'])) {
        final montant = (m['montant_minor'] is num)
            ? (m['montant_minor'] as num).toInt()
            : int.tryParse((m['montant_minor'] ?? '').toString()) ?? 0;
        if ((m['devise'] ?? '').toString() != base.devise) continue;
        // Comme le solde serveur : recette comptabilisée
        // seulement, dépense payée ou comptabilisée seulement.
        // Une demande en attente n'est pas une sortie.
        if (m['type'] == 'recette' && m['statut'] == 'comptabilisee') {
          entrees += montant;
        } else if (m['type'] == 'depense' &&
            (m['statut'] == 'payee' || m['statut'] == 'comptabilisee')) {
          sorties += montant;
        }
      }
    }
    return ComptaCompte(
      id: base.id,
      nom: base.nom,
      devise: base.devise,
      type: base.type,
      soldeInitialMinor: base.soldeInitialMinor,
      entreesMinor: entrees,
      sortiesMinor: sorties,
      soldeMinor: base.soldeMinor,
    );
  }

  @override
  Future<ComptaRapprochement> rapprocher(String compteId,
          {required List<int> csvOctets, required String csvNom}) async =>
      ComptaRapprochement.depuisJson(_objet(
          await _api.rapprocherComptaCompte(compteId,
              csvOctets: csvOctets, csvNom: csvNom)));

  @override
  Future<ComptaRapprochement> rapprochement(String id) async {
    final data = await _api.fetchComptaRapprochement(id);
    // Le serveur renvoie {rapprochement, lignes} : les lignes
    // sont sœurs de l'objet, _objet seul les perdait, la page
    // n'affichait alors aucun mouvement à pointer.
    final fusion = <String, dynamic>{..._objet(data)};
    fusion['lignes'] = data['lignes'];
    return ComptaRapprochement.depuisJson(fusion);
  }

  @override
  Future<void> pointer(String rapprochementId, String mouvementId,
      {String? transactionId}) async {
    // Le serveur exige ligne_id et transaction_id : le
    // pointage lie le mouvement à sa transaction.
    await _api.pointerComptaRapprochement(rapprochementId, {
      'ligne_id': mouvementId,
      if (transactionId != null && transactionId.isNotEmpty)
        'transaction_id': transactionId,
    });
  }

  @override
  Future<void> saisirSoldeInitial(
      {required String compteId, required int soldeInitialMinor}) async {
    await _api.creerComptaSoldesInitiaux({
      'compte_id': compteId,
      'solde_initial_minor': soldeInitialMinor,
    });
  }

  @override
  Future<List<ComptaBudget>> budgets(
          {String? periode, String? departementId}) async =>
      (await _api.fetchComptaBudgets(
              periode: periode, departementId: departementId))
          .map(ComptaBudget.depuisJson)
          .toList();

  @override
  Future<ComptaBudget> budget(String id) async =>
      ComptaBudget.depuisJson(_objet(await _api.fetchComptaBudget(id)));

  @override
  Future<void> creerBudget(Map<String, dynamic> corps) async {
    await _api.creerComptaBudget(corps);
  }

  @override
  Future<void> modifierBudget(String id, Map<String, dynamic> corps) async {
    await _api.modifierComptaBudget(id, corps);
  }

  @override
  Future<List<ComptaDepartement>> departements() async =>
      (await _api.fetchComptaDepartements())
          .map(ComptaDepartement.depuisJson)
          .toList();

  @override
  Future<ComptaDepartement> departement(String id) async {
    final data = await _api.fetchComptaDepartement(id);
    // Détail serveur : {departement, budget_ref_minor,
    // recettes_ref_minor, depenses_ref_minor}, montants en
    // devise de référence CAD.
    final fusion = <String, dynamic>{};
    final dept = data['departement'];
    if (dept is Map) fusion.addAll(Map<String, dynamic>.from(dept));
    fusion['budget_minor'] = data['budget_ref_minor'];
    fusion['recettes_minor'] = data['recettes_ref_minor'];
    fusion['depenses_minor'] = data['depenses_ref_minor'];
    fusion['devise'] = 'CAD';
    return ComptaDepartement.depuisJson(fusion);
  }

  @override
  Future<List<ComptaEcriture>> journal(
          {String? journal, String? periode}) async =>
      (await _api.fetchComptaJournal(journal: journal, periode: periode))
          .map(ComptaEcriture.depuisJson)
          .toList();

  @override
  Future<List<ComptaComptePlan>> plan() async =>
      (await _api.fetchComptaPlan())
          .map(ComptaComptePlan.depuisJson)
          .toList();

  @override
  Future<void> creerPlan(Map<String, dynamic> corps) async {
    await _api.creerComptaPlan(corps);
  }

  @override
  Future<void> modifierPlan(String id, Map<String, dynamic> corps) async {
    await _api.modifierComptaPlan(id, corps);
  }

  @override
  Future<List<ComptaComptePlan>> grandLivre(
          {String? compteCode, String? periode}) async =>
      (await _api.fetchComptaGrandLivre(
              compteCode: compteCode, periode: periode))
          .map(ComptaComptePlan.depuisJson)
          .toList();

  @override
  Future<Map<String, dynamic>> balance({String? periode}) async =>
      _objet(await _api.fetchComptaBalance(periode: periode));

  @override
  Future<Map<String, dynamic>> creerEcriture(
          Map<String, dynamic> corps) =>
      _api.creerComptaEcriture(corps);

  @override
  Future<void> extournerEcriture(String id, String motif) async {
    await _api.extournerComptaEcriture(id, motif);
  }

  @override
  Future<List<ComptaEtatLigne>> etat(String nom,
      {String? exercice, String? periode, String? devise}) async {
    final data = await _api.fetchComptaEtat(nom,
        exercice: exercice, periode: periode, devise: devise);
    // Le serveur ne renvoie pas des lignes : bilan, résultat
    // et trésorerie ont chacun leur forme, toujours en CAD,
    // devise de référence. On les remet en lignes lisibles.
    int entier(dynamic v) {
      if (v is num) return v.toInt();
      return int.tryParse((v ?? '').toString()) ?? 0;
    }

    switch (nom) {
      case 'bilan':
        final actif = data['actif'] is Map
            ? Map<String, dynamic>.from(data['actif'] as Map)
            : const <String, dynamic>{};
        final passif = data['passif_et_actif_net'] is Map
            ? Map<String, dynamic>.from(data['passif_et_actif_net'] as Map)
            : const <String, dynamic>{};
        return [
          ComptaEtatLigne(
              libelle: tr('Trésorerie et actif'),
              montantMinor: entier(actif['total'])),
          ComptaEtatLigne(
              libelle: 'Fonds associatifs',
              montantMinor: entier(passif['fonds_associatifs'])),
          ComptaEtatLigne(
              libelle: tr('Dettes à court terme'),
              montantMinor: entier(passif['dettes'])),
          ComptaEtatLigne(
              libelle: tr('Excédent de la période'),
              montantMinor: entier(passif['excedent_periode'])),
          ComptaEtatLigne(
              libelle: tr('Total passif et actif net'),
              montantMinor: entier(passif['total'])),
        ];
      case 'resultat':
        return [
          ComptaEtatLigne(
              libelle: tr('Produits, dons et cotisations'),
              montantMinor: entier(data['produits_minor'])),
          ComptaEtatLigne(
              libelle: 'Charges',
              montantMinor: entier(data['charges_minor'])),
          ComptaEtatLigne(
              libelle: tr('Excédent de la période'),
              montantMinor: entier(data['excedent_minor'])),
        ];
      case 'tresorerie':
        return [
          ComptaEtatLigne(
              libelle: tr("Entrées d'exploitation"),
              montantMinor: entier(data['entrees_exploitation_minor'])),
          ComptaEtatLigne(
              libelle: tr("Sorties d'exploitation"),
              montantMinor: entier(data['sorties_exploitation_minor'])),
          ComptaEtatLigne(
              libelle: 'Variation nette',
              montantMinor: entier(data['variation_nette_minor'])),
          ComptaEtatLigne(
              libelle: tr('Solde de clôture'),
              montantMinor: entier(data['solde_cloture_minor'])),
        ];
      default:
        return _items(data).map(ComptaEtatLigne.depuisJson).toList();
    }
  }

  @override
  Future<List<int>> telechargerRapport(String type,
          {String? periode,
          String? departementId,
          String? activite,
          String? devise,
          String format = 'pdf'}) =>
      _api.telechargerComptaRapport(type,
          periode: periode,
          departementId: departementId,
          activite: activite,
          devise: devise,
          format: format);

  @override
  Future<List<ComptaDevise>> devises() async {
    final data = await _api.fetchComptaDevises();
    // Le serveur renvoie {devise_defaut, devise_reference,
    // taux: [{devise_source, devise_cible, taux_million,
    // date_taux}]}. La table des devises est construite ici,
    // rôles du contrat, taux vers CAD quand il existe.
    final taux = _items(data['taux']);
    String tauxVersCad(String code) {
      if (code == 'CAD') return '1,00';
      for (final t in taux) {
        if (t['devise_source'] == code && t['devise_cible'] == 'CAD') {
          final million = t['taux_million'];
          if (million is num) {
            return '1 $code = ${million / 1000000} CAD';
          }
        }
      }
      return tr('Selon taux du jour');
    }

    final roles = {
      'XOF': tr('Devise par défaut des opérations'),
      'CAD': tr('Devise de référence, bilans consolidés'),
      'USD': tr('Devise acceptée en opération'),
      'EUR': tr('Devise acceptée en opération'),
      'XAF': tr('Devise acceptée en opération'),
    };
    return [
      for (final code in ['XOF', 'CAD', 'USD', 'EUR', 'XAF'])
        ComptaDevise(
          code: code,
          role: roles[code] ?? '',
          tauxVersCad: tauxVersCad(code),
        ),
    ];
  }

  @override
  Future<Map<String, dynamic>> convertir(
          {required int montantMinor,
          required String deviseOrigine,
          required String deviseCible}) =>
      _api.convertirCompta(
          montantMinor: montantMinor,
          deviseOrigine: deviseOrigine,
          deviseCible: deviseCible);

  @override
  Future<List<ComptaRole>> roles() async =>
      (await _api.fetchComptaRoles()).map(ComptaRole.depuisJson).toList();

  @override
  Future<void> creerRole(Map<String, dynamic> corps) async {
    await _api.creerComptaRole(corps);
  }

  @override
  Future<void> supprimerRole(String id) async {
    await _api.supprimerComptaRole(id);
  }

  @override
  Future<List<ComptaAudit>> audit({String? periode}) async =>
      (await _api.fetchComptaAudit(periode: periode))
          .map(ComptaAudit.depuisJson)
          .toList();

  @override
  Future<ComptaParametres> parametres() async =>
      ComptaParametres.depuisJson(
          _objet(await _api.fetchComptaParametres()));

  @override
  Future<void> modifierParametres(Map<String, dynamic> corps) async {
    await _api.modifierComptaParametres(corps);
  }

  @override
  Future<void> cloturerPeriode(String id) async {
    await _api.cloturerComptaPeriode(id);
  }

  @override
  Future<void> importerHistorique(
      {required List<int> csvOctets, required String csvNom}) async {
    await _api.importerComptaHistorique(
        csvOctets: csvOctets, csvNom: csvNom);
  }
}
