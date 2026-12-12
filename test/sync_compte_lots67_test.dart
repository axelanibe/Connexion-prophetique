// Tests des lots 6 et 7, 11 déc. 2026 nuit : file locale
// de synchronisation, migration sans perte ni doublon,
// erreur avec Réessayer, export sans secrets, Bible hors
// ligne honnête. Serveur simulé en mémoire, aucun réseau.
import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible_hors_ligne.dart';
import 'package:connexion_prophetique/bible_sync.dart';
import 'package:connexion_prophetique/export_donnees.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('lot 6, migration locale sans perte ni doublon', () async {
    SharedPreferences.setMockInitialValues({
      'plan_annee': ['1', '2', '2', '365'],
      'bible_last_fr': '42:3:16',
      'bible_favorites_fr': ['42:3:16'],
    });
    Map<String, dynamic>? envoye;
    final sync = BibleSync.pourTest(
      connecte: () => true,
      envoyeur: (payload) async {
        envoye = payload;
        return payload;
      },
    );
    await sync.sync();
    final plan = envoye!['plan_lecture'] as List;
    expect(plan.length, 3);
    expect(
      plan.map((e) => (e as Map)['jour']).toSet(),
      {1, 2, 365},
    );
    final dernier = envoye!['dernier_chapitre'] as List;
    expect(dernier.length, 1);
    expect((dernier.single as Map)['livre'], 42);
    expect(sync.etat.value, EtatSyncCompte.aJour);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getBool('bible_sync_dirty'), false);
    expect(prefs.getStringList('plan_annee')!.length, 3);
  });

  test('lot 6, hors ligne en file, sync au retour', () async {
    SharedPreferences.setMockInitialValues({
      'plan_annee': ['7']
    });
    var connecte = false;
    var envois = 0;
    final sync = BibleSync.pourTest(
      connecte: () => connecte,
      envoyeur: (payload) async {
        envois++;
        return payload;
      },
    );
    await sync.notePlanChanged(7, false);
    expect(sync.etat.value, EtatSyncCompte.enAttente);
    expect(envois, 0);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getBool('bible_sync_dirty'), true);
    connecte = true;
    await sync.syncIfNeeded();
    expect(envois, 1);
    expect(sync.etat.value, EtatSyncCompte.aJour);
    expect(prefs.getBool('bible_sync_dirty'), false);
  });

  test('lot 6, erreur gardée en file, Réessayer repart', () async {
    SharedPreferences.setMockInitialValues({
      'plan_annee': ['3']
    });
    var essais = 0;
    final sync = BibleSync.pourTest(
      connecte: () => true,
      envoyeur: (payload) async {
        essais++;
        if (essais == 1) throw Exception('réseau');
        return payload;
      },
    );
    await sync.sync();
    expect(sync.etat.value, EtatSyncCompte.erreur);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getBool('bible_sync_dirty'), true);
    await sync.reessayer();
    expect(sync.etat.value, EtatSyncCompte.aJour);
    expect(prefs.getBool('bible_sync_dirty'), false);
  });

  test('lot 6, état venu d’un autre appareil appliqué', () async {
    SharedPreferences.setMockInitialValues({});
    final sync = BibleSync.pourTest(
      connecte: () => true,
      envoyeur: (payload) async => {
        'favoris': [],
        'surlignages': [],
        'plan_lecture': [
          {
            'jour': 5,
            'modifie_le': '2026-12-11T20:00:00.000Z',
            'supprime': false,
          },
        ],
        'dernier_chapitre': [
          {
            'livre': 0,
            'chapitre': 1,
            'verset': 1,
            'langue': 'en',
            'modifie_le': '2026-12-11T20:00:00.000Z',
            'supprime': false,
          },
        ],
        'taille_texte': null,
      },
    );
    await sync.sync();
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getStringList('plan_annee'), ['5']);
    expect(prefs.getString('bible_last_en'), '0:1:1');
  });

  test('lot 7, export sans secrets, même imbriqués', () {
    final texte = utf8.decode(octetsExport({
      'profil': {'nom_complet': 'Membre', 'mot_de_passe_hash': 'x'},
      'inscriptions': [
        {'evenement': 'Camp', 'code_pass': 'abc'},
      ],
      'token': 'y',
    }));
    expect(texte.contains('mot_de_passe'), false);
    expect(texte.contains('code_pass'), false);
    expect(texte.contains('token'), false);
    expect(texte.contains('Membre'), true);
  });

  test('lot 7, Bible hors ligne, taille mesurée et marque locale', () async {
    SharedPreferences.setMockInitialValues({});
    expect(tailleBibleEmbarqueeOctets, 8595162);
    expect(tailleBibleLisible(4411282, anglais: false), '4,2 Mo');
    expect(tailleBibleLisible(4246539, anglais: true), '4.0 MB');
    expect(await BibleHorsLigne.instance.estActive('fr'), false);
    await BibleHorsLigne.instance.desactiver('fr');
    expect(await BibleHorsLigne.instance.estActive('fr'), false);
  });
}
