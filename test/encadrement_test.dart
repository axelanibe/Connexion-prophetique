// Tests de l'encadrement spirituel, 9 déc. 2026 : l'écran
// Suivi devient Encadrement, trois vues Jeune, Structure et
// Responsable, plus les prières. Les membres ci-dessous sont
// des membres de test, jamais de vrais membres.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_encadrement.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_encadrement.dart';
import 'package:connexion_prophetique/nouveau/service_encadrement.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

class _FauxServiceT9 implements ServiceT9 {
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<void> chargerSuivi() async {}

  @override
  List<DemandeSuivi> get demandes => const [];

  @override
  ParrainageSuivi? get monParrain => null;

  @override
  List<ParrainageSuivi> get filleuls => const [];

  @override
  Future<bool> envoyerDemande(String texte) async => true;
}

class _FauxServiceEncadrement implements ServiceEncadrement {
  _FauxServiceEncadrement({
    this.monResponsable,
    this.mesJeunes = const [],
    this.accesAdmin = false,
    this.membres = const [],
    this.candidats = const [],
  });

  @override
  ResponsableEncadrement? monResponsable;

  @override
  List<JeuneEncadre> mesJeunes;

  @override
  var demandeEnCours = false;

  @override
  bool accesAdmin;

  @override
  List<MembreEncadrement> membres;

  final List<CandidatResponsable> candidats;
  var demandeAppelee = false;
  final affectations = <(String, String)>[];
  final contactsNotes = <(String, String)>[];

  @override
  Future<void> chargerEncadrement() async {}

  @override
  Future<bool> demanderResponsable() async {
    demandeAppelee = true;
    demandeEnCours = true;
    return true;
  }

  @override
  Future<void> chargerAdmin() async {}

  @override
  Future<bool> affecterResponsable(
      String jeuneId, String responsableId) async {
    affectations.add((jeuneId, responsableId));
    return true;
  }

  @override
  Future<bool> noterContact(String affectationId, String note) async {
    contactsNotes.add((affectationId, note));
    return true;
  }

  @override
  Future<List<CandidatResponsable>> chercherResponsable(
          String saisie) async =>
      candidats;
}

const _responsable = ResponsableEncadrement(
  affectationId: 'aff-1',
  responsableId: 'resp-1',
  nom: 'Marie Exemple',
);

const _jeanSuivi = MembreEncadrement(
  id: 'jean-1',
  nom: 'Jean Exemple',
  matricule: 'CP-00-0001',
  affectationId: 'aff-1',
  responsableId: 'resp-1',
  responsableNom: 'Marie Exemple',
);

const _davidSansSuivi = MembreEncadrement(
  id: 'david-1',
  nom: 'David Exemple',
  matricule: 'CP-00-0002',
);

final _estherDemande = MembreEncadrement(
  id: 'esther-1',
  nom: 'Esther Exemple',
  matricule: 'CP-00-0003',
  demandeLe: DateTime(2026, 12, 9),
);

const _jeuneNote = JeuneEncadre(
  affectationId: 'aff-2',
  jeuneId: 'jean-1',
  nom: 'Jean Exemple',
  dernierContact: null,
  note: '',
);

final _jeuneContact = JeuneEncadre(
  affectationId: 'aff-3',
  jeuneId: 'ruth-1',
  nom: 'Ruth Exemple',
  dernierContact: DateTime(2026, 12, 8),
  note: 'Échange après le culte.',
);

Future<void> _pomper(
  WidgetTester tester,
  _FauxServiceEncadrement encadrement, {
  List<(String, String)>? contacts,
}) async {
  tester.view.physicalSize = const Size(390, 3000);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  final appeles = contacts ?? <(String, String)>[];
  await tester.pumpWidget(MaterialApp(
      home: Scaffold(
          body: PageEncadrement(
    service: _FauxServiceT9(),
    encadrement: encadrement,
    onContacter: (id, nom) async {
      appeles.add((id, nom));
    },
  ))));
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('jeune sans responsable, en attente et demande',
      (tester) async {
    final encadrement = _FauxServiceEncadrement();
    await _pomper(tester, encadrement);
    expect(find.text('Jeune'), findsOneWidget);
    expect(find.text('Prières'), findsOneWidget);
    expect(find.text('Structure'), findsNothing);
    expect(find.text('Mes jeunes'), findsNothing);
    expect(find.text('À confirmer'), findsOneWidget);
    expect(find.text('En attente'), findsOneWidget);
    expect(find.text('Contacter'), findsNothing);
    expect(find.text('Aucun responsable attribué pour le moment.'),
        findsOneWidget);
    expect(find.text('Demander un responsable'), findsOneWidget);
    await tester.tap(find.text('Demander un responsable'));
    await tester.pumpAndSettle();
    expect(encadrement.demandeAppelee, isTrue);
    expect(find.text('Demande envoyée'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('jeune avec responsable, contacter appelle le rappel',
      (tester) async {
    final encadrement =
        _FauxServiceEncadrement(monResponsable: _responsable);
    final contacts = <(String, String)>[];
    await _pomper(tester, encadrement, contacts: contacts);
    expect(find.text('Marie Exemple'), findsOneWidget);
    expect(find.text('Affecté'), findsOneWidget);
    expect(find.text('Suivi actif'), findsOneWidget);
    await tester.tap(find.text('Contacter'));
    await tester.pumpAndSettle();
    expect(contacts, [('resp-1', 'Marie Exemple')]);
    expect(tester.takeException(), isNull);
  });

  testWidgets('structure, compteurs, filtres et affectation',
      (tester) async {
    final encadrement = _FauxServiceEncadrement(
      accesAdmin: true,
      membres: [_jeanSuivi, _davidSansSuivi, _estherDemande],
      candidats: const [
        CandidatResponsable(
            id: 'resp-1', nom: 'Marie Exemple', matricule: 'CP-00-0009'),
      ],
    );
    await _pomper(tester, encadrement);
    await tester.tap(find.text('Structure'));
    await tester.pumpAndSettle();
    expect(find.text('Suivis'), findsNWidgets(2));
    expect(find.text('Sans suivi'), findsNWidgets(2));
    expect(find.text('Jean Exemple'), findsOneWidget);
    expect(find.text('David Exemple'), findsOneWidget);
    expect(find.text('Esther Exemple'), findsOneWidget);
    expect(find.text('Suivi actif'), findsOneWidget);
    expect(find.text('Demande reçue'), findsOneWidget);
    expect(find.text('Pas encore suivi'), findsOneWidget);
    await tester.tap(find.text('Sans suivi').last);
    await tester.pumpAndSettle();
    expect(find.text('Jean Exemple'), findsNothing);
    expect(find.text('David Exemple'), findsOneWidget);
    expect(find.text('Esther Exemple'), findsOneWidget);
    await tester.tap(find.text('Tous'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Affecter').first);
    await tester.pumpAndSettle();
    expect(find.text('Affecter un responsable'), findsWidgets);
    await tester.enterText(find.byType(TextField).last, 'marie');
    await tester.pumpAndSettle();
    expect(find.text('Marie Exemple'), findsWidgets);
    await tester.tap(find.text('Marie Exemple').last);
    await tester.pumpAndSettle();
    expect(encadrement.affectations, [('david-1', 'resp-1')]);
    expect(find.text('Responsable affecté.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsable, mes jeunes, contact et note', (tester) async {
    final encadrement = _FauxServiceEncadrement(
      monResponsable: _responsable,
      mesJeunes: [_jeuneNote, _jeuneContact],
    );
    await _pomper(tester, encadrement);
    await tester.tap(find.text('Mes jeunes').first);
    await tester.pumpAndSettle();
    expect(find.text('Ruth Exemple'), findsOneWidget);
    expect(find.text('Dernier contact : 08/12/2026'), findsOneWidget);
    expect(find.text('Dernier contact : À planifier'), findsOneWidget);
    expect(find.text('Dernier échange : Échange après le culte.'),
        findsOneWidget);
    await tester.tap(find.text('Noter un échange').first);
    await tester.pumpAndSettle();
    expect(find.text('Noter un échange'), findsWidgets);
    await tester.enterText(
        find.byType(TextField).last, 'Appel après le culte.');
    await tester.tap(find.text('Enregistrer'));
    await tester.pumpAndSettle();
    expect(encadrement.contactsNotes, [('aff-2', 'Appel après le culte.')]);
    expect(find.text('Échange noté.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('en anglais, onglets et statuts traduits', (tester) async {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    final encadrement = _FauxServiceEncadrement(
      monResponsable: _responsable,
      mesJeunes: [_jeuneNote],
      accesAdmin: true,
      membres: [_jeanSuivi],
    );
    await _pomper(tester, encadrement);
    expect(find.text('Youth'), findsOneWidget);
    expect(find.text('Structure'), findsOneWidget);
    expect(find.text('My mentees'), findsOneWidget);
    expect(find.text('Prayers'), findsOneWidget);
    expect(find.text('MY ASSIGNED MENTOR'), findsOneWidget);
    expect(find.text('Assigned'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
