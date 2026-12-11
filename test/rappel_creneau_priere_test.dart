// Tests du rappel de créneau de prière, maquette validée par
// Axel le 11 déc. 2026 : 15 minutes avant mon créneau,
// invitation pour le prochain créneau libre, interrupteur
// qui coupe tout, texte exact de la maquette.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';
import 'package:connexion_prophetique/rappel_creneau_priere.dart';

class _FauxService implements ServiceT9 {
  final _creneaux = [
    for (var h = 0; h < 24; h++)
      CreneauPriere(
        heure: h,
        veilleurs: h == 5
            ? const [VeilleurChaine(nom: 'Axel Test', mien: true)]
            : h == 6 || h == 7
                ? const [VeilleurChaine(nom: 'KOFFI Marie')]
                : const [],
      ),
  ];

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<void> chargerMembre() async {}

  @override
  Member? get membre => Member(
        'Axel Test',
        'CP-AA-2526',
        '',
        DateTime(2025, 3, 2),
        fonction: 'Membre',
      );

  @override
  Future<void> chargerChaine({String? jour}) async {}

  @override
  List<CreneauPriere> get creneaux => _creneaux;

  @override
  List<VeilleChaine> get veilles => veillesChaine;

  @override
  bool get veillesAConfirmer => true;

  @override
  int get couverts => heuresCouvertesChaine(_creneaux);

  @override
  int get totalCreneaux => 24;

  @override
  List<int> get mesHeures => mesHeuresChaine(_creneaux);

  @override
  bool get chaineEstAdmin => false;

  @override
  Future<void> chargerRequetes() async {}

  @override
  List<RequeteChaine> get requetes => const [];
}

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('mon créneau : rappel 15 minutes avant, texte maquette', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [5],
      heuresLibres: const [],
      maintenant: DateTime(2026, 12, 11, 4, 0),
      actif: true,
    );
    expect(rappels.length, 1);
    expect(rappels.single.quand, DateTime(2026, 12, 11, 4, 45));
    expect(rappels.single.debut, DateTime(2026, 12, 11, 5, 0));
    expect(titreRappelCreneau(rappels.single, 'fr'),
        'Ton créneau de prière approche');
    expect(
      corpsRappelCreneau(rappels.single, 'fr'),
      'Ton créneau de prière commence à 05 h 00, dans 15 minutes. '
      'Prépare ton cœur à prendre le relais.',
    );
    expect(titreRappelCreneau(rappels.single, 'en'),
        'Your prayer slot is coming up');
  });

  test('rappel déjà passé : le lendemain, jamais dans le passé', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [5],
      heuresLibres: const [],
      maintenant: DateTime(2026, 12, 11, 4, 50),
      actif: true,
    );
    expect(rappels.single.quand, DateTime(2026, 12, 12, 4, 45));
  });

  test('plusieurs heures du membre : un rappel par heure', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [5, 21, 5],
      heuresLibres: const [],
      maintenant: DateTime(2026, 12, 11, 4, 0),
      actif: true,
    );
    expect(rappels.map((r) => r.heure).toList(), [5, 21]);
  });

  test('créneau libre : une seule invitation, le prochain', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [5],
      heuresLibres: const [8, 9, 10, 3],
      maintenant: DateTime(2026, 12, 11, 4, 0),
      actif: true,
    );
    final libres = rappels.where((r) => r.libre).toList();
    expect(libres.length, 1);
    expect(libres.single.heure, 8);
    expect(libres.single.quand, DateTime(2026, 12, 11, 7, 45));
    expect(titreRappelCreneau(libres.single, 'fr'),
        'Un créneau attend un intercesseur');
    expect(
      corpsRappelCreneau(libres.single, 'fr'),
      'Le créneau de 08 h 00 à 09 h 00 n’est pas encore pris. '
      'Tu peux le prendre si tu es disponible.',
    );
  });

  test('créneau libre de minuit : demain dans le texte', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [],
      heuresLibres: const [0],
      maintenant: DateTime(2026, 12, 11, 23, 0),
      actif: true,
    );
    expect(rappels.single.quand, DateTime(2026, 12, 11, 23, 45));
    expect(
      corpsRappelCreneau(rappels.single, 'fr'),
      'Le créneau de 00 h 00 à 01 h 00, demain, n’est pas encore pris. '
      'Tu peux le prendre si tu es disponible.',
    );
  });

  test('aucun créneau libre : aucune invitation', () {
    final rappels = calculerRappelsCreneau(
      mesHeures: const [5],
      heuresLibres: const [],
      maintenant: DateTime(2026, 12, 11, 4, 0),
      actif: true,
    );
    expect(rappels.where((r) => r.libre), isEmpty);
  });

  test('interrupteur coupé : aucun rappel', () {
    expect(
      calculerRappelsCreneau(
        mesHeures: const [5],
        heuresLibres: const [8],
        maintenant: DateTime(2026, 12, 11, 4, 0),
        actif: false,
      ),
      isEmpty,
    );
  });

  test('interrupteur et instantané gardés en local', () async {
    expect(await rappelCreneauActif(), isTrue);
    await definirRappelCreneauActif(false);
    expect(await rappelCreneauActif(), isFalse);
    await garderInstantaneChaine(
      mesHeures: const [5, 21],
      heuresLibres: const [8, 9],
    );
    final instantane = await instantaneChaine();
    expect(instantane?.mesHeures, [5, 21]);
    expect(instantane?.heuresLibres, [8, 9]);
  });

  testWidgets('page : carte rappel, interrupteur coupe et rallume',
      (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageChainePriere(service: _FauxService())),
      ),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    await tester.scrollUntilVisible(
      find.text('Rappel de mon créneau'),
      200,
      scrollable: find.byType(Scrollable).first,
    );
    await tester.pump();
    expect(find.text('Rappel de mon créneau'), findsOneWidget);
    expect(find.text('Activé'), findsOneWidget);
    expect(
      find.textContaining('Ton créneau 05 h 00 à 06 h 00'),
      findsOneWidget,
    );
    await tester.tap(find.byType(Switch));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Coupé'), findsOneWidget);
    expect(
      find.text(
        'Rappel coupé. Aucune notification ne sera envoyée, '
        'ni pour ton créneau, ni pour un créneau libre.',
      ),
      findsOneWidget,
    );
    expect(await rappelCreneauActif(), isFalse);
    await tester.tap(find.byType(Switch));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Activé'), findsOneWidget);
    expect(await rappelCreneauActif(), isTrue);
    expect(tester.takeException(), isNull);
  });
}
