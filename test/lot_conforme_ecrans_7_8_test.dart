// Lot « tout conforme », écrans 7 et 8, 1er déc. 2026 :
// Nos établissements, Planning des responsables, Documents,
// Nos élections, Journal d'audit, maquette b8f783a.
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_etablissements.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'nouveau_t18_test.dart' as t18;

Future<void> _telephone(WidgetTester tester) async {
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
}

class _ServicePlanning extends t18.FauxServiceT18 {
  Map<String, dynamic>? dernierPlanning;

  @override
  Future<bool> creerPlanning(Map<String, dynamic> corps) async {
    dernierPlanning = corps;
    return true;
  }
}

MembreAdmin _membrePlanning() => const MembreAdmin(
      id: 'm1',
      matricule: 'CP-AA-2526',
      nomComplet: 'ANIBE ADJA MAURICE AXEL',
      fonction: 'Responsable',
      etablissementId: '',
      etablissement: '',
      cotisationStatut: '',
      dernierPaiementCotisation: null,
      photo: null,
      valideJusqua: '',
      inscritLe: '',
      statutAdhesion: '',
      dateNaissance: '',
      telephone: '',
      email: '',
      roleCompte: 'membre',
    );

void main() {
  group('Établissements : maquette', () {
    testWidgets('une carte, Renommer partout, pas de ville inventée',
        (tester) async {
      await _telephone(tester);
      final service = t18.FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageEtablissements(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Groupe Scolaire Test'), findsOneWidget);
      expect(find.text('Collège Test'), findsOneWidget);
      expect(find.text('Structure (tous)'), findsOneWidget);
      // Pastille bâtiment et pastille or sur l'établissement mien.
      expect(find.byIcon(Icons.apartment_outlined), findsNWidgets(3));
      expect(find.text('Mon établissement'), findsNWidgets(2));
      expect(find.text('Renommer'), findsNWidgets(3));
      // Sous-titres réels du serveur, jamais la ville ni un
      // nombre de membres inventés.
      expect(find.textContaining('membres'), findsNothing);
      expect(find.textContaining('Siège'), findsNothing);
      expect(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Rechercher un établissement...',
        ),
        findsOneWidget,
      );
    });

    testWidgets('Renommer Structure montre un message, sans appel serveur',
        (tester) async {
      await _telephone(tester);
      final service = t18.FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageEtablissements(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Renommer').last);
      await tester.pump();
      expect(
        find.text('La structure ne se renomme pas depuis cet écran.'),
        findsOneWidget,
      );
    });

    testWidgets('en anglais, recherche, puce et Renommer traduits',
        (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEtablissements(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Search for an establishment...',
        ),
        findsOneWidget,
      );
      expect(find.text('My establishment'), findsNWidgets(2));
      expect(find.text('Rename'), findsNWidgets(3));
      expect(find.text('Renommer'), findsNothing);
    });
  });

  group('Planning des responsables : maquette', () {
    testWidgets('ligne : pastille, plage, date à zéros, rôle entre parenthèses',
        (tester) async {
      await _telephone(tester);
      final service = t18.FauxServiceT18();
      service.plannings = [
        PlanningResponsable(
          id: 'p1',
          titre: 'Accueil & Protocole culte',
          date: DateTime(2026, 12, 6),
          heureDebut: '08:00',
          heureFin: '12:00',
          membreNom: 'ANIBE ADJA MAURICE AXEL',
          membreId: 'm1',
          roleService: 'Responsable équipe',
        ),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PagePlanningResponsables(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('+ Nouveau créneau'), findsOneWidget);
      expect(find.text('Nouveau créneau'), findsNothing);
      expect(find.text('Accueil & Protocole culte'), findsOneWidget);
      expect(find.text('08:00 – 12:00'), findsOneWidget);
      expect(
        find.text(
          '06/12/2026 · ANIBE ADJA MAURICE AXEL (Responsable équipe)',
        ),
        findsOneWidget,
      );
      expect(find.byIcon(Icons.event_available_outlined), findsOneWidget);
      expect(find.byIcon(Icons.edit_outlined), findsOneWidget);
    });

    testWidgets('vide en carte', (tester) async {
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PagePlanningResponsables(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Aucun créneau planifié.'), findsOneWidget);
      expect(
        find.ancestor(
          of: find.text('Aucun créneau planifié.'),
          matching: find.byType(Card),
        ),
        findsOneWidget,
      );
    });

    testWidgets('création par feuille, plage unique, sans événement',
        (tester) async {
      await _telephone(tester);
      final service = _ServicePlanning();
      service.membresAdmin = [_membrePlanning()];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PagePlanningResponsables(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('+ Nouveau créneau'));
      await tester.pumpAndSettle();
      expect(find.text('Choisir une personne'), findsOneWidget);
      await tester.tap(find.text('ANIBE ADJA MAURICE AXEL'));
      await tester.pumpAndSettle();
      expect(
        find.text('Créneau pour ANIBE ADJA MAURICE AXEL'),
        findsOneWidget,
      );
      expect(find.text('Activité'), findsOneWidget);
      expect(find.text('Date'), findsOneWidget);
      expect(find.text('Plage horaire'), findsOneWidget);
      expect(find.text('Rôle de service (facultatif)'), findsOneWidget);
      expect(find.text('Début (HH:MM)'), findsNothing);
      expect(find.text('Fin (HH:MM)'), findsNothing);
      expect(find.text('Événement (facultatif)'), findsNothing);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Activité',
        ),
        'Accueil & Protocole culte',
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField && w.decoration?.labelText == 'Plage horaire',
        ),
        '08:00 – 12:00',
      );
      await tester.tap(find.text('Créer'));
      await tester.pumpAndSettle();
      expect(find.text('Créneau créé.'), findsOneWidget);
      expect(service.dernierPlanning?['heure_debut'], '08:00');
      expect(service.dernierPlanning?['heure_fin'], '12:00');
      expect(service.dernierPlanning?.containsKey('evenement_id'), isFalse);
    });

    testWidgets('en anglais, bouton et vide traduits', (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PagePlanningResponsables(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('+ New slot'), findsOneWidget);
      expect(find.text('No slot scheduled.'), findsOneWidget);
    });
  });

  group('Documents : maquette', () {
    testWidgets('titre de section, vide en carte, formulaire de rédaction',
        (tester) async {
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDocumentsAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Documents'), findsOneWidget);
      expect(find.text('Titre du document'), findsOneWidget);
      expect(find.text('Publier le document'), findsOneWidget);
      await tester.tap(find.text('Documents publiés (0)'));
      await tester.pumpAndSettle();
      expect(find.text('Aucun document pour le moment.'), findsOneWidget);
    });

    testWidgets('en anglais, vide traduit', (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDocumentsAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Published documents (0)'));
      await tester.pumpAndSettle();
      expect(find.text('No document for now.'), findsOneWidget);
    });
  });

  group('Nos élections : maquette', () {
    testWidgets('titre, bouton, vide en carte', (tester) async {
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageElectionsAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Nos élections'), findsOneWidget);
      expect(find.text('+ Nouvelle élection'), findsOneWidget);
      expect(find.text('Nouvelle élection'), findsNothing);
      expect(find.text('Aucune élection en cours.'), findsOneWidget);
      expect(
        find.ancestor(
          of: find.text('Aucune élection en cours.'),
          matching: find.byType(Card),
        ),
        findsOneWidget,
      );
    });

    testWidgets('une élection listée, sans vide', (tester) async {
      await _telephone(tester);
      final service = t18.FauxServiceT18();
      service.elections = [
        ElectionAdmin(
          id: 'e1',
          titre: 'Élection du bureau',
          poste: 'Président',
          dateDebut: DateTime(2026, 12, 1),
          dateFin: DateTime(2027, 1, 15),
          nbVotes: 12,
        ),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageElectionsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Élection du bureau'), findsOneWidget);
      expect(find.text('Aucune élection en cours.'), findsNothing);
    });

    testWidgets('en anglais, titre, bouton et vide traduits',
        (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageElectionsAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Our elections'), findsOneWidget);
      expect(find.text('+ New election'), findsOneWidget);
      expect(find.text('No election in progress.'), findsOneWidget);
    });
  });

  group('Journal d’audit : maquette', () {
    testWidgets('titre or, vide en carte, note de traçabilité',
        (tester) async {
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageAuditAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('JOURNAL D’AUDIT'), findsOneWidget);
      expect(
        find.text('Aucune entrée d’audit pour le moment.'),
        findsOneWidget,
      );
      expect(find.text('Aucune ligne d’audit.'), findsNothing);
      expect(
        find.ancestor(
          of: find.text('Aucune entrée d’audit pour le moment.'),
          matching: find.byType(Card),
        ),
        findsOneWidget,
      );
      expect(
        find.text(
          'Traçabilité des actions de la structure. Contenu à confirmer.',
        ),
        findsOneWidget,
      );
    });

    testWidgets('une entrée listée, sans vide', (tester) async {
      await _telephone(tester);
      final service = t18.FauxServiceT18();
      service.audit = [
        LigneAudit(
          id: 'a1',
          action: 'Paiement validé',
          entite: 'Cotisation',
          acteurNom: 'AXEL',
          horodatage: DateTime(2026, 11, 30),
          details: '1 000 FCFA',
        ),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageAuditAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Paiement validé'), findsOneWidget);
      expect(find.text('Aucune entrée d’audit pour le moment.'), findsNothing);
      expect(
        find.text(
          'Traçabilité des actions de la structure. Contenu à confirmer.',
        ),
        findsOneWidget,
      );
    });

    testWidgets('en anglais, vide et note traduits', (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageAuditAdmin(service: t18.FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('No audit entry for now.'), findsOneWidget);
      expect(
        find.text(
          'Traceability of the organisation’s actions. Content to be confirmed.',
        ),
        findsOneWidget,
      );
    });
  });
}
