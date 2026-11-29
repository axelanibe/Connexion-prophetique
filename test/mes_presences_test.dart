// Mes présences, 28 nov. 2026 : modèle de la ligne
// GET /moi/presences, libellés de statut et de méthode.
import 'package:connexion_prophetique/nouveau/page_mes_presences.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('PresenceMembre.depuisJson lit la ligne du serveur', () {
    final p = PresenceMembre.depuisJson({
      'activite_id': '11111111-1111-4111-8111-111111111111',
      'statut': 'present',
      'methode': 'scan',
      'scanne_le': '2026-11-28T09:00:00.000Z',
      'activite_nom': 'Culte du dimanche',
      'activite_date': '2026-11-29',
      'activite_type': 'culte',
    });
    expect(p.activiteId, '11111111-1111-4111-8111-111111111111');
    expect(p.activiteNom, 'Culte du dimanche');
    expect(p.activiteDate, DateTime(2026, 11, 29));
    expect(p.activiteType, 'culte');
    expect(p.libelleStatut, 'Présent');
    expect(p.libelleMethode, 'Scan');
  });

  test('PresenceMembre : annulée, saisie manuelle, sans date', () {
    final p = PresenceMembre.depuisJson({
      'activite_id': '22222222-2222-4222-8222-222222222222',
      'statut': 'annule',
      'methode': 'manuel',
      'scanne_le': null,
      'activite_nom': null,
      'activite_date': null,
      'activite_type': null,
    });
    expect(p.activiteNom, isNull);
    expect(p.activiteDate, isNull);
    expect(p.libelleStatut, 'Annulée');
    expect(p.libelleMethode, 'Saisie');
  });

  test('PresenceMembre : confirmation', () {
    final p = PresenceMembre.depuisJson({
      'activite_id': '33333333-3333-4333-8333-333333333333',
      'statut': 'present',
      'methode': 'confirmation',
      'scanne_le': '2026-11-28T09:00:00.000Z',
      'activite_nom': 'Culte du dimanche',
      'activite_date': '2026-11-29',
      'activite_type': 'culte',
    });
    expect(p.libelleMethode, 'Confirmation');
  });
}
