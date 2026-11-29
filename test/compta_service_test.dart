// Service Comptabilité réel, désenveloppement des réponses
// serveur, 28 nov. 2026. Vérifie les deux corrections de
// vérification finale : les lignes du rapprochement, sœurs
// de l'objet, et les entrées et sorties d'un compte, qui ne
// comptent que les flux effectifs, comme le solde serveur.
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/nouveau/service_compta.dart';

class _FauxApiCompta extends ApiClient {
  @override
  Future<Map<String, dynamic>> fetchComptaRapprochement(String id) async =>
      {
        'rapprochement': {
          'id': 'r1',
          'compte_id': 'c1',
          'total_lignes': 2,
          'pointees': 0,
          'statut': 'en_cours',
        },
        'lignes': [
          {
            'id': 'l1',
            'rapprochement_id': 'r1',
            'date_mouvement': '2026-11-05',
            'libelle': 'Virement reçu',
            'montant_minor': 50000,
            'transaction_id': null,
            'pointe': false,
          },
          {
            'id': 'l2',
            'rapprochement_id': 'r1',
            'date_mouvement': '2026-11-06',
            'libelle': 'Retrait',
            'montant_minor': 20000,
            'transaction_id': null,
            'pointe': false,
          },
        ],
      };

  @override
  Future<Map<String, dynamic>> fetchComptaCompte(String id) async => {
        'compte': {
          'id': 'c1',
          'code': 'BANQUE',
          'libelle': 'Banque principale',
          'type': 'banque',
          'devise': 'XOF',
          'solde_initial_minor': 100000,
          'solde_minor': 180000,
          'actif': true,
        },
        'mouvements': [
          {
            'type': 'recette',
            'statut': 'comptabilisee',
            'montant_minor': 50000,
            'devise': 'XOF',
          },
          {
            'type': 'depense',
            'statut': 'en_attente',
            'montant_minor': 20000,
            'devise': 'XOF',
          },
          {
            'type': 'depense',
            'statut': 'payee',
            'montant_minor': 30000,
            'devise': 'XOF',
          },
          {
            'type': 'transfert',
            'statut': 'comptabilisee',
            'montant_minor': 40000,
            'devise': 'XOF',
          },
        ],
      };
}

void main() {
  test('rapprochement : les lignes du serveur sont gardées', () async {
    final service = ServiceComptaReel(client: _FauxApiCompta());
    final rapprochement = await service.rapprochement('r1');
    expect(rapprochement.total, 2);
    expect(rapprochement.mouvements.length, 2);
    expect(rapprochement.mouvements.first['libelle'], 'Virement reçu');
    expect(rapprochement.aVerifier, 2);
  });

  test('compte : sorties sans les demandes en attente', () async {
    final service = ServiceComptaReel(client: _FauxApiCompta());
    final compte = await service.compte('c1');
    expect(compte.entreesMinor, 50000);
    expect(compte.sortiesMinor, 30000);
    expect(compte.soldeMinor, 180000);
  });
}
