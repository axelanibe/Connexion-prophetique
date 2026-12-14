// Tests de la tranche T18, 27 nov. 2026 : refonte de
// l'Espace Structure, lots 1 et 2 ensemble, page À propos,
// établissements. Les membres et les établissements ci-dessous
// sont des exemples de test, jamais de vraies données.
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:share_plus_platform_interface/share_plus_platform_interface.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'faux_compta.dart';

import 'package:connexion_prophetique/nouveau/modeles_bible.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_a_propos.dart';
import 'package:connexion_prophetique/nouveau/page_chronogramme.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/page_etablissements.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';
import 'package:connexion_prophetique/nouveau/service_t14.dart';
import 'package:connexion_prophetique/nouveau/service_t18.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

class FauxServiceT9 implements ServiceT9 {
  @override
  dynamic noSuchMethod(Invocation invocation) {
    final nom = invocation.memberName
        .toString()
        .replaceAll('Symbol("', '')
        .replaceAll('")', '');
    if (nom == 'accesAdmin') return true;
    if (nom == 'demandesBureau') return const <DemandeSuivi>[];
    if (nom == 'liensEnAttente') return const <EnfantLie>[];
    if (nom == 'chargerEspaceStructure') return Future<void>.value();
    return super.noSuchMethod(invocation);
  }
}

/// Service T14 minimal pour la page Exports : seul le format
/// Excel est testé, le service n'est jamais appelé.
class _FauxServiceT14 implements ServiceT14 {
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

/// Partage simulé : sur Linux, le partage de fichiers n'est pas
/// implémenté, le téléchargement s'arrêterait en erreur sans lui.
class _FauxSharePlatform extends SharePlatform {
  @override
  Future<ShareResult> share(ShareParams params) async =>
      const ShareResult('', ShareResultStatus.success);
}

class FauxServiceT18 implements ServiceT18 {
  @override
  bool accesAdmin = true;

  @override
  Future<void> chargerAccesAdmin() async {}

  @override
  List<ChiffreAdmin> chiffres = const [
    ChiffreAdmin(libelle: 'Membres inscrits', valeur: '128'),
    ChiffreAdmin(libelle: 'Présences ce mois', valeur: '54'),
    ChiffreAdmin(libelle: 'Cotisations, FCFA', valeur: '96 000'),
    ChiffreAdmin(libelle: 'Inscriptions au camp', valeur: '37'),
    ChiffreAdmin(libelle: 'Demandes en attente', valeur: '3'),
    ChiffreAdmin(libelle: 'Établissements', valeur: '—'),
  ];

  @override
  Future<void> chargerChiffres() async {}

  @override
  Future<void> chargerTableauDeBord() async {}

  @override
  ComptabiliteAdmin? comptabilite;

  @override
  Future<void> chargerComptabilite({
    String? mois,
    String? etablissementId,
  }) async {}

  @override
  List<PaiementAdmin> paiementsEnAttente = const [];

  @override
  Future<void> chargerPaiementsEnAttente() async {}

  @override
  Future<bool> validerPaiement(
    String id, {
    String? waveTransactionId,
    String? moyen,
  }) async =>
      true;

  @override
  @override
  List<DemandeCartePhysique> demandesCartePhysique = const [
    DemandeCartePhysique(
      id: 'demande-test',
      statut: StatutCartePhysique.enAttente,
      paiementStatut: 'confirme',
      nomMembre: 'Jean Test',
      matricule: 'CP-JT-0001',
      etablissement: 'Abidjan',
    ),
  ];

  @override
  Future<void> chargerDemandesCartePhysique() async {}

  @override
  Future<bool> changerStatutCartePhysique(
    String id,
    StatutCartePhysique statut, {
    bool reglementSiege = false,
  }) async =>
      true;

  @override
  Future<bool> refuserPaiement(String id, {String? motif}) async => true;

  @override
  Future<bool> reintegrerPaiement(String id) async => true;

  @override
  Future<Map<String, dynamic>?> toutValiderPaiements() async =>
      {'valides': 0, 'total': 0, 'echecs': []};

  @override
  Future<FicheCampEspeces?> resoudreCampEspeces(
    String code, {
    String? evenementId,
  }) async =>
      null;

  @override
  Future<Map<String, dynamic>?> encaisserCampEspeces({
    required String code,
    String? evenementId,
    required bool total,
  }) async =>
      null;

  @override
  Future<Map<String, dynamic>?> encaisserCarteEspeces(
    String matricule,
  ) async =>
      null;

  @override
  Future<List<int>> telechargerRecu(String reference) async => [];

  @override
  Map<String, dynamic> totauxPaiements = const {};

  @override
  Future<void> chargerTotauxPaiements() async {}

  @override
  int nbEnLigne = 0;

  @override
  Future<void> chargerEnLigne() async {}

  @override
  List<ActualiteAdmin> actualitesAdmin = const [];

  @override
  Future<void> chargerActualitesAdmin() async {}

  @override
  bool erreurActualitesAdmin = false;

  @override
  Future<bool> publierActualite({
    required String titre,
    required String texte,
    String? etablissementId,
    String? imageId,
    DateTime? programmeeLe,
    String? categorie,
    bool? epingle,
    bool? brouillon,
    String? audience,
    DateTime? dateEvenement,
    String? lieuEvenement,
    bool? inscriptionEnLigne,
    bool? notifier,
  }) async =>
      true;

  @override
  Future<bool> publierAnnonceAudio({
    required String titre,
    String? texte,
    String? audioId,
    String? lienAudio,
    String? etablissementId,
    DateTime? programmeeLe,
    String? categorie,
    String? audience,
    bool? epingle,
    bool? brouillon,
    bool? notifier,
    String? orateur,
    String? duree,
  }) async =>
      true;

  @override
  Future<bool> publierCarteVideo({
    required String titre,
    String? explication,
    required String lienVideo,
    String? etablissementId,
    DateTime? programmeeLe,
    String? miniatureId,
    String? categorie,
    String? audience,
    bool? epingle,
    bool? brouillon,
    bool? notifier,
  }) async =>
      true;

  @override
  Future<String?> televerserAudio(List<int> octets, String nomFichier) async =>
      null;

  @override
  Future<String?> televerserVideo(List<int> octets, String nomFichier) async =>
      null;

  @override
  Future<bool> modifierActualite(
    String id, {
    String? titre,
    String? texte,
    DateTime? programmeeLe,
    bool annulerProgrammation = false,
    bool? brouillon,
    String? categorie,
    String? audience,
    bool? epingle,
    bool? notifier,
    DateTime? dateEvenement,
    String? lieuEvenement,
    String? imageId,
  }) async {
    // Mise à jour en place, maquette 1er déc. 2026 : la liste
    // reflète la modification sans rechargement.
    final index = actualitesAdmin.indexWhere((a) => a.id == id);
    if (index < 0) return true;
    final a = actualitesAdmin[index];
    actualitesAdmin = [
      for (var i = 0; i < actualitesAdmin.length; i++)
        if (i == index)
          ActualiteAdmin(
            id: a.id,
            titre: titre ?? a.titre,
            texte: texte ?? a.texte,
            etablissementId: a.etablissementId,
            imageId: imageId ?? a.imageId,
            publieeLe: a.publieeLe,
            programmeeLe:
                annulerProgrammation ? null : (programmeeLe ?? a.programmeeLe),
            categorie: categorie ?? a.categorie,
            epingle: epingle ?? a.epingle,
            brouillon: brouillon ?? a.brouillon,
            audience: audience ?? a.audience,
            dateEvenement: dateEvenement ?? a.dateEvenement,
            lieuEvenement: lieuEvenement ?? a.lieuEvenement,
            notifier: notifier ?? a.notifier,
          )
        else
          actualitesAdmin[i],
    ];
    return true;
  }

  @override
  Future<bool> supprimerActualite(String id) async {
    actualitesAdmin = [
      for (final a in actualitesAdmin)
        if (a.id != id) a,
    ];
    return true;
  }

  @override
  List<EvenementAdmin> evenements = const [];

  @override
  Future<void> chargerEvenements() async {}

  @override
  List<InscriptionCampAdmin> inscriptionsCamp = const [];

  @override
  Future<void> chargerInscriptions(String evenementId) async {}

  @override
  SuiviVersements suiviVersements = SuiviVersements.vide();

  @override
  Future<void> chargerSuiviVersements(String evenementId) async {}

  @override
  List<PresenceLigne> presences = const [];

  @override
  Future<void> chargerPresences() async {}

  @override
  bool erreurPresences = false;

  @override
  List<PresenceActiviteEntree> presencesActivite = const [];

  @override
  String presencesActiviteNom = '';

  @override
  TauxPresence? tauxPresence;

  @override
  Future<void> chargerPresencesActivite(
    String activiteId,
    String nom,
  ) async {}

  // Correctif global, 27 nov. 2026 : pointage par scan QR.
  @override
  Future<bool> scannerPresence(String activiteId, String matricule) async {
    return true;
  }

  @override
  Future<bool> marquerEspeces(String matricule) async {
    return true;
  }

  @override
  List<DocumentStructure> documents = const [];

  @override
  Future<void> chargerDocuments() async {}

  @override
  bool erreurDocuments = false;

  @override
  Future<bool> publierDocument({
    required String titre,
    String? lien,
    String? fichierId,
    String? etablissementId,
    String? type,
    String? statut,
    String? signataire,
    String? visibilite,
    String? contenu,
    String? note,
    String? annexeFichierId,
  }) async =>
      true;

  @override
  Future<String?> enregistrerBrouillon({
    String? id,
    required String titre,
    String? type,
    String? signataire,
    String? visibilite,
    String? contenu,
    String? note,
    String? fichierId,
    String? annexeFichierId,
  }) async =>
      id ?? 'brouillon-test';

  @override
  Future<bool> modifierDocument({
    required String id,
    String? titre,
    String? lien,
    String? fichierId,
    String? type,
    String? statut,
    String? signataire,
    String? visibilite,
    String? contenu,
    String? note,
    String? annexeFichierId,
  }) async =>
      true;

  @override
  Future<bool> publierBrouillon(String id) async => true;

  @override
  Future<DocumentStructure?> chargerDocument(String id) async => null;

  @override
  Future<int> enregistrerVue(String id) async => 1;

  @override
  Future<List<int>?> telechargerDocumentPdf(String id) async => [1, 2, 3];

  @override
  Future<List<int>?> telechargerDocumentFichier(String id) async => [1, 2, 3];

  @override
  Future<List<int>?> telechargerDocumentAnnexe(String id) async => [1, 2, 3];

  @override
  Future<String?> televerserAnnexe(List<int> octets, String nomFichier) async =>
      'fichier-test';

  @override
  Future<bool> supprimerDocument(String id) async => true;

  /// Dictionnaire et personnages, 9 déc. 2026 : listes
  /// modifiables par les tests de la page admin.
  @override
  List<MotDictionnaire> dictionnaireMots = const [];

  @override
  List<PersonnageBiblique> dictionnairePersonnages = const [];

  @override
  Future<void> chargerDictionnaireAdmin() async {}

  @override
  bool erreurDictionnaire = false;

  @override
  Future<bool> publierMotDictionnaire({
    required String mot,
    required String langueOrigine,
    String? translitteration,
    String? ecritureOriginale,
    required String definition,
    String? reference,
    String? strong,
    String? livre,
  }) async =>
      true;

  @override
  Future<bool> modifierMotDictionnaire(
    String id, {
    required String mot,
    required String langueOrigine,
    String? translitteration,
    String? ecritureOriginale,
    required String definition,
    String? reference,
    String? strong,
    String? livre,
  }) async =>
      true;

  @override
  Future<bool> supprimerMotDictionnaire(String id) async => true;

  @override
  Future<bool> publierPersonnageBiblique({
    required String nom,
    String? periode,
    String? livrePrincipal,
    required String resume,
    String? lecon,
    Map<String, dynamic>? detail,
    String? reference,
    bool? ancienTestament,
    bool? femme,
  }) async =>
      true;

  @override
  Future<bool> modifierPersonnageBiblique(
    String id, {
    required String nom,
    String? periode,
    String? livrePrincipal,
    required String resume,
    String? lecon,
    Map<String, dynamic>? detail,
    String? reference,
    bool? ancienTestament,
    bool? femme,
  }) async =>
      true;

  @override
  Future<bool> supprimerPersonnageBiblique(String id) async => true;

  @override
  List<EntreeChronogramme> chronogramme = [
    const EntreeChronogramme(
      id: 'c1',
      jour: '2026-07-12',
      heureDebut: '05:00',
      heureFin: '06:00',
      titre: 'Prière du matin',
      type: 'Prière',
    ),
    const EntreeChronogramme(
      id: 'c2',
      jour: '2026-07-12',
      heureDebut: '08:00',
      heureFin: '09:30',
      titre: 'Enseignement',
      lieu: 'Grande salle',
      type: 'Enseignement',
    ),
    const EntreeChronogramme(
      id: 'c3',
      jour: '2026-07-13',
      heureDebut: '05:00',
      heureFin: '06:00',
      titre: 'Prière du matin',
      type: 'Prière',
    ),
  ];

  @override
  List<String> chronogrammeTypes = const [
    'Culte',
    'Enseignement',
    'Atelier',
    'Évangélisation',
    'Prière',
    'Repas',
    'Repos',
    'Partage',
    'Vie quotidienne',
    'Activité',
  ];

  @override
  String? chronogrammeDebut = '2026-07-12';

  @override
  String? chronogrammeFin = '2026-07-18';

  @override
  Future<bool> chargerChronogramme(String evenementId) async => true;

  @override
  Future<bool> creerEntreeChronogramme(
    String evenementId, {
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
  }) async {
    chronogramme = [
      ...chronogramme,
      EntreeChronogramme(
        id: 'c-test',
        jour: jour,
        heureDebut: heureDebut,
        heureFin: heureFin,
        titre: titre,
        lieu: lieu ?? '',
        type: type ?? '',
      ),
    ];
    return true;
  }

  @override
  Future<bool> modifierEntreeChronogramme(
    String evenementId,
    String entreeId, {
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
  }) async {
    chronogramme = [
      for (final e in chronogramme)
        if (e.id == entreeId)
          EntreeChronogramme(
            id: e.id,
            jour: jour,
            heureDebut: heureDebut,
            heureFin: heureFin,
            titre: titre,
            lieu: lieu ?? '',
            type: type ?? '',
            intervenantIds: e.intervenantIds,
          )
        else
          e,
    ];
    return true;
  }

  @override
  Future<bool> supprimerEntreeChronogramme(
    String evenementId,
    String entreeId,
  ) async {
    chronogramme = [
      for (final e in chronogramme)
        if (e.id != entreeId) e,
    ];
    return true;
  }

  @override
  Future<bool> appliquerModeleChronogramme(
    String evenementId,
    String dimanche,
  ) async =>
      true;

  @override
  List<IntervenantCamp> intervenantsCamp = [];

  @override
  Future<IntervenantCamp?> creerIntervenantCamp(
    String evenementId, {
    required String nom,
    required String role,
    required String couleur,
  }) async {
    final cree = IntervenantCamp(
      id: 'intervenant-test-${intervenantsCamp.length + 1}',
      nom: nom,
      role: role,
      couleur: couleur,
    );
    intervenantsCamp = [...intervenantsCamp, cree];
    return cree;
  }

  @override
  Future<bool> modifierIntervenantCamp(
    String evenementId,
    String intervenantId, {
    required String nom,
    required String role,
    required String couleur,
  }) async {
    intervenantsCamp = [
      for (final sp in intervenantsCamp)
        if (sp.id == intervenantId)
          IntervenantCamp(id: sp.id, nom: nom, role: role, couleur: couleur)
        else
          sp,
    ];
    return true;
  }

  EntreeChronogramme _avecIds(EntreeChronogramme e, List<String> ids) =>
      EntreeChronogramme(
        id: e.id,
        jour: e.jour,
        heureDebut: e.heureDebut,
        heureFin: e.heureFin,
        titre: e.titre,
        lieu: e.lieu,
        type: e.type,
        intervenantIds: ids,
      );

  @override
  Future<bool> supprimerIntervenantCamp(
    String evenementId,
    String intervenantId,
  ) async {
    intervenantsCamp = [
      for (final sp in intervenantsCamp)
        if (sp.id != intervenantId) sp,
    ];
    chronogramme = [
      for (final e in chronogramme)
        _avecIds(e, [
          for (final id in e.intervenantIds)
            if (id != intervenantId) id,
        ]),
    ];
    return true;
  }

  @override
  Future<bool> assignerIntervenantsCamp(
    String evenementId,
    String entreeId,
    List<String> intervenantIds,
  ) async {
    chronogramme = [
      for (final e in chronogramme)
        if (e.id == entreeId) _avecIds(e, [...intervenantIds]) else e,
    ];
    return true;
  }

  String? dernierFichierTeleverse;
  String? dernierExport;
  String? dernierFormatExport;

  @override
  Future<String?> televerserDocument(
      List<int> octets, String nomFichier) async {
    dernierFichierTeleverse = nomFichier;
    return 'fichier-test';
  }

  @override
  Future<List<int>?> telechargerExport(String sujet,
      {String format = 'xlsx', String? evenementId}) async {
    dernierExport = sujet;
    dernierFormatExport = format;
    return [1, 2, 3];
  }

  @override
  List<AttestationAdmin> attestations = const [];

  @override
  Future<void> chargerAttestations() async {}

  @override
  Future<bool> creerAttestation({
    required String membreId,
    required String type,
    required String activite,
  }) async =>
      true;

  @override
  Future<bool> annulerAttestation(String id) async => true;

  @override
  Future<List<int>?> telechargerAttestationPdf(String id) async => null;

  @override
  List<LigneAudit> audit = const [];

  @override
  Future<void> chargerAudit() async {}

  @override
  List<PaiementAdmin> paiementsTous = const [];

  @override
  Future<void> chargerPaiementsTous({String? statut}) async {}

  @override
  List<PaiementAdmin> paiementsCotisations = const [];

  @override
  Map<String, dynamic> totauxCotisations = const {};

  @override
  Future<void> chargerPaiementsCotisations() async {}

  @override
  String exporterMembresCsv(List<MembreAdmin> membres) =>
      ServiceT18Reel().exporterMembresCsv(membres);

  @override
  String exporterPaiementsCsv() => ServiceT18Reel().exporterPaiementsCsv();

  @override
  String exporterPresencesCsv() => ServiceT18Reel().exporterPresencesCsv();

  @override
  String exporterInscriptionsCsv() =>
      ServiceT18Reel().exporterInscriptionsCsv();

  @override
  List<EtablissementAdmin> etablissements = const [
    EtablissementAdmin(
      id: 'e1',
      nom: 'Groupe Scolaire Test',
      nbActivites: 2,
      nbEvenements: 1,
      nbActualites: 3,
      estMien: true,
    ),
    EtablissementAdmin(
      id: 'e2',
      nom: 'Collège Test',
      nbActivites: 1,
      nbEvenements: 0,
      nbActualites: 0,
    ),
  ];

  @override
  String? monEtablissementId = 'e1';

  @override
  Future<void> chargerEtablissements() async {}

  @override
  Future<bool> creerEtablissement(String nom, {String? description}) async {
    // Le serveur affiche le nom en majuscules : le faux
    // fait pareil, pour que la suite retrouve l'établissement.
    etablissements = [
      ...etablissements,
      EtablissementAdmin(id: 'e-nouveau', nom: nom.trim().toUpperCase()),
    ];
    return true;
  }

  @override
  Future<bool> renommerEtablissement(String id, String nom) async => true;

  @override
  Future<bool> definirMonEtablissement(String? id) async => true;

  @override
  FicheEtablissement? ficheEtablissement;

  @override
  Future<void> chargerFicheEtablissement(String id) async {}

  @override
  Map<String, dynamic>? enseignementDuJour;

  @override
  Future<void> chargerEnseignementDuJour() async {}

  @override
  Future<bool> publierActiviteEtablissement(String id, String titre) async =>
      true;

  static const _bureauComplet = [
    MembreBureau(nom: 'Awa Test', fonction: 'Présidente'),
    MembreBureau(
      nom: 'Kofi Test',
      fonction: 'Trésorier',
      etablissement: 'Groupe Scolaire Test',
      contact: '+225 07 00 00 00',
    ),
    MembreBureau(nom: 'Mariam Test', fonction: 'Secrétaire'),
  ];

  @override
  List<MembreBureau> bureau = _bureauComplet;

  @override
  Future<void> chargerBureau({String? etablissementId}) async {
    // Le faux filtre comme le serveur : par identifiant.
    if (etablissementId == null) {
      bureau = _bureauComplet;
      return;
    }
    final nom = etablissements
        .firstWhere(
          (e) => e.id == etablissementId,
          orElse: () => const EtablissementAdmin(id: '', nom: ''),
        )
        .nom;
    bureau = _bureauComplet.where((m) => m.etablissement == nom).toList();
  }

  @override
  Future<bool> ajouterResponsable({
    required String nom,
    required String fonction,
    String? contact,
    bool contactPublic = false,
    String? etablissementId,
  }) async =>
      true;

  @override
  Future<bool> importerBureau(
    List<Map<String, dynamic>> lignes, {
    String? etablissementId,
  }) async =>
      true;

  @override
  Future<bool> deplacerBureau({
    String? sourceEtablissementId,
    String? destinationEtablissementId,
  }) async =>
      true;

  @override
  List<NominationAdmin> nominationsEtablissement = const [];

  @override
  Future<void> chargerNominationsEtablissement(String id) async {}

  @override
  List<AttestationMembre> mesAttestations = const [];

  @override
  Future<void> chargerMesAttestations() async {}

  @override
  List<MembreAdmin> administrateurs = const [];

  @override
  Future<void> chargerAdministrateurs() async {}

  @override
  List<MembreAdmin> membresAdmin = const [];

  @override
  Future<void> chargerMembresAdmin() async {}

  @override
  Future<bool> definirRole(
    String membreId,
    String role, {
    String? etablissementId,
    String? fonctionAdmin,
  }) async =>
      true;

  @override
  List<NominationAdmin> nominations = const [];

  @override
  Future<void> chargerNominations({String? etablissementId}) async {}

  /// Dernière nomination créée, pour vérifier la personne visée.
  Map<String, dynamic>? derniereNomination;

  @override
  Future<bool> creerNomination({
    String? membreId,
    String? personneExterneId,
    required String fonctionCode,
    required String portee,
    String? etablissementId,
    String? evenementId,
  }) async {
    derniereNomination = {
      if (membreId != null) 'membre_id': membreId,
      if (personneExterneId != null) 'personne_externe_id': personneExterneId,
      'fonction_code': fonctionCode,
      'portee': portee,
    };
    return true;
  }

  @override
  List<PersonneExterne> personnesExternes = const [];

  @override
  Future<void> chargerPersonnesExternes() async {}

  @override
  Future<PersonneExterne?> creerPersonneExterne(
    Map<String, dynamic> corps,
  ) async =>
      PersonneExterne(
        id: 'pe-test',
        nomComplet: (corps['nom_complet'] ?? '').toString(),
        fonction: (corps['fonction'] ?? 'Membre').toString(),
        contact: (corps['contact'] ?? '').toString(),
        roleAdmin: (corps['role_admin'] ?? '').toString(),
      );

  @override
  Future<bool> modifierPersonneExterne(
    String id,
    Map<String, dynamic> corps,
  ) async =>
      true;

  @override
  Future<bool> supprimerPersonneExterne(String id) async => true;

  @override
  Future<Map<String, dynamic>?> inscrireAuCampAdmin(
    String evenementId,
    Map<String, dynamic> corps,
  ) async =>
      null;

  @override
  Future<bool> revoquerNomination(String id) async => true;

  @override
  List<ElectionAdmin> elections = const [];

  @override
  Future<void> chargerElections() async {}

  @override
  Future<bool> creerElection({
    required String titre,
    String? description,
    String? poste,
    required DateTime debut,
    required DateTime fin,
    required List<String> matriculesCandidats,
  }) async =>
      true;

  @override
  Future<bool> ajouterCandidat(String electionId, String matricule) async =>
      true;

  @override
  ElectionAdmin? electionDetail;

  @override
  List<CandidatElection> candidatsElection = const [];

  @override
  Future<void> chargerElection(String id) async {}

  @override
  Future<Map<String, dynamic>?> chargerResultatsElection(String id) async =>
      null;

  @override
  Future<bool> voterElection(String electionId, String candidatId) async =>
      true;

  @override
  ElectionMembre? electionActuelle;

  @override
  Future<void> chargerElectionActuelle() async {}

  @override
  List<LienAdmin> liensEnAttente = [
    const LienAdmin(
      id: 'l1',
      parentNom: 'Awa Test',
      enfantNom: 'Kofi Test',
      enfantMatricule: 'CP-KT-2601',
      statut: 'en_attente',
    ),
  ];

  final liensValides = <String>[];
  final liensRejetes = <String>[];

  @override
  Future<void> chargerLiensEnAttente() async {}

  @override
  Future<bool> validerLien(String id) async {
    liensValides.add(id);
    liensEnAttente = liensEnAttente.where((l) => l.id != id).toList();
    return true;
  }

  @override
  Future<bool> rejeterLien(String id) async {
    liensRejetes.add(id);
    liensEnAttente = liensEnAttente.where((l) => l.id != id).toList();
    return true;
  }

  @override
  List<SuiviScolaire> suivisScolaires = const [];

  @override
  Future<void> chargerSuivisScolaires({
    String? etablissementId,
    String? anneeScolaire,
    bool bureauSeulement = false,
  }) async {}

  @override
  Future<bool> creerSuiviScolaire(Map<String, dynamic> corps) async => true;

  @override
  Future<bool> modifierSuiviScolaire(
          String id, Map<String, dynamic> corps) async =>
      true;

  @override
  Future<List<MatiereScolaire>> chargerMatieresSuivi(String suiviId) async =>
      const [];

  @override
  Future<bool> enregistrerMatiereSuivi(
          String suiviId, Map<String, dynamic> corps) async =>
      true;

  @override
  Future<bool> retirerMatiereSuivi(String suiviId, String matiereId) async =>
      true;

  @override
  Future<List<AbsenceScolaire>> chargerAbsencesSuivi(String suiviId) async =>
      const [];

  @override
  Future<bool> enregistrerAbsenceSuivi(
          String suiviId, Map<String, dynamic> corps) async =>
      true;

  @override
  Future<bool> retirerAbsenceSuivi(String suiviId, String absenceId) async =>
      true;

  @override
  Future<List<NoteDevoir>> chargerNotesSuivi(String suiviId) async => const [];

  @override
  Future<bool> enregistrerNoteSuivi(
          String suiviId, Map<String, dynamic> corps) async =>
      true;

  @override
  Future<bool> retirerNoteSuivi(String suiviId, String noteId) async => true;

  /// Notes par trimestre, maquette Scolarité, 9 déc. 2026.
  List<NoteTrimestre> notesTrimestre = const [];
  List<Map<String, dynamic>> lotsPublies = [];

  @override
  Future<List<NoteTrimestre>> chargerNotesTrimestre(
    String suiviId, {
    int? trimestre,
  }) async =>
      trimestre == null
          ? notesTrimestre
          : notesTrimestre.where((n) => n.trimestre == trimestre).toList();

  @override
  Future<Map<String, dynamic>?> publierNotesTrimestre(
    String suiviId,
    int trimestre,
    List<Map<String, dynamic>> notes,
  ) async {
    lotsPublies.add({
      'suiviId': suiviId,
      'trimestre': trimestre,
      'notes': notes,
    });
    return {'publiees': notes.length, 'moyenne_trimestre': 12.5};
  }

  @override
  List<PlanningResponsable> plannings = const [];

  @override
  Future<void> chargerPlannings({
    String? mois,
    String? etablissementId,
  }) async {}

  @override
  Future<bool> creerPlanning(Map<String, dynamic> corps) async => true;

  @override
  Future<bool> modifierPlanning(
    String id,
    Map<String, dynamic> corps,
  ) async =>
      true;

  @override
  List<OffreOpportunite> offresLocales = const [];

  @override
  Future<void> chargerOffresLocales() async {}

  @override
  Future<bool> ajouterOffreLocale(OffreOpportunite offre) async => true;

  @override
  Future<bool> retirerOffreLocale(String id) async => true;
}

MembreAdmin _membreAdminTest() => MembreAdmin(
      id: 'm1',
      matricule: 'CP-AT-2601',
      nomComplet: 'Awa Test',
      fonction: 'Membre',
      etablissementId: '',
      etablissement: 'Groupe Scolaire Test',
      cotisationStatut: 'payee',
      dernierPaiementCotisation: null,
      photo: null,
      valideJusqua: '',
      inscritLe: '',
      statutAdhesion: 'valide',
      dateNaissance: '',
      telephone: '',
      email: '',
      roleCompte: 'membre',
    );

void main() {
  /// Fenêtre de téléphone, pour que les pages longues rendent
  /// comme sur l'appareil d'Axel.
  Future<void> telephone(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  /// Fenêtre large, 1200 px : le programme du camp s'ouvre
  /// sur le Tableau, bascule automatique 9 déc. 2026.
  Future<void> bureau(WidgetTester tester) async {
    tester.view.physicalSize = const Size(1200, 800);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  /// Fait défiler la page jusqu'au texte, puis vérifie qu'il
  /// est là. Défilement manuel : les éléments hors écran ne
  /// sont pas construits, scrollUntilVisible ne peut pas les
  /// trouver, et il exige un seul résultat.
  Future<void> voir(WidgetTester tester, String texte) async {
    final liste = find.byType(ListView).first;
    // Retour en haut : un texte déjà dépassé ne serait jamais
    // retrouvé en ne défilant que vers le bas.
    await tester.drag(liste, const Offset(0, 5000));
    await tester.pumpAndSettle();
    for (var i = 0; i < 30; i++) {
      if (find.text(texte).evaluate().isNotEmpty) break;
      await tester.drag(liste, const Offset(0, -400));
      await tester.pumpAndSettle();
    }
    expect(find.text(texte), findsWidgets, reason: texte);
  }

  group('T18 modèles', () {
    test('formaterFcfa met les espaces', () {
      expect(formaterFcfa(96000), '96 000 FCFA');
      expect(formaterFcfa(1000), '1 000 FCFA');
      expect(formaterFcfa(0), '0 FCFA');
    });

    test('ElectionAdmin lit voix et total_voix du serveur', () {
      final e = ElectionAdmin.depuisJson({
        'id': 'el1',
        'titre': 'Élection test',
        'date_debut': '2026-12-01T00:00:00Z',
        'date_fin': '2026-12-07T00:00:00Z',
        'total_voix': 12,
        'candidats': [
          {'id': 'c1', 'nom': 'Awa Test', 'matricule': 'CP-AT-2601', 'voix': 7},
          {
            'id': 'c2',
            'nom': 'Kofi Test',
            'matricule': 'CP-KT-2601',
            'voix': 5
          },
        ],
      });
      expect(e.nbVotes, 12);
      expect(e.nbCandidats, 2);
      final c = CandidatElection.depuisJson({
        'id': 'c1',
        'nom': 'Awa Test',
        'matricule': 'CP-AT-2601',
        'voix': 7,
      });
      expect(c.nbVotes, 7);
    });

    test('EvenementAdmin lit date_fin, dates_texte et image_id', () {
      final e = EvenementAdmin.depuisJson({
        'id': 'ev1',
        'nom': 'KAIROS 2027',
        'date_debut': '2027-08-22',
        'date_fin': '2027-08-28',
        'dates_texte': '22 au 28 Août 2027',
        'image_id': 'img-1',
        'lieu': 'Bonoua',
        'tarif_fcfa': 15000,
        'inscrits': 3,
        'est_kairos': true,
      });
      expect(e.dateDebut, DateTime(2027, 8, 22));
      expect(e.dateFin, DateTime(2027, 8, 28));
      expect(e.datesTexte, '22 au 28 Août 2027');
      expect(e.imageId, 'img-1');
      final vide = EvenementAdmin.depuisJson({'id': 'ev2', 'nom': 'Test'});
      expect(vide.dateFin, isNull);
      expect(vide.datesTexte, '');
      expect(vide.imageId, isNull);
    });

    test('EtablissementAdmin compteurs', () {
      const e = EtablissementAdmin(
        id: 'e1',
        nom: 'Groupe Scolaire Test',
        nbActivites: 2,
        nbEvenements: 1,
        nbActualites: 3,
      );
      expect(
        e.compteurs,
        '2 activités · 1 événement · 3 actualités',
      );
    });

    test('export membres CSV : en-tête et ligne', () {
      final faux = FauxServiceT18();
      final csv = faux.exporterMembresCsv([_membreAdminTest()]);
      expect(csv, contains('"Nom";"Matricule"'));
      expect(csv, contains('Awa Test'));
      expect(csv, contains('CP-AT-2601'));
    });
  });

  group('T18 Espace structure', () {
    Future<void> pomperEspace(WidgetTester tester) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructureNouveau(
              service: FauxServiceT9(),
              serviceT18: FauxServiceT18(),
              serviceCompta: FauxServiceCompta(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    Future<void> allerOnglet(WidgetTester tester, String onglet) async {
      await tester.ensureVisible(find.text(onglet).first);
      await tester.pumpAndSettle();
      await tester.tap(find.text(onglet).first);
      await tester.pumpAndSettle();
    }

    testWidgets('Tableau de Bord en haut, 3 onglets', (tester) async {
      await pomperEspace(tester);
      // Maquette validée, 5 déc. 2026 : Tableau de Bord, pas
      // En chiffres, puis Bureau, Finances, Scolarité.
      expect(find.text('Tableau de Bord'), findsWidgets);
      expect(find.text('Solde de la structure'), findsOneWidget);
      expect(find.text('Établissements'), findsOneWidget);
      expect(find.text('Groupe Scolaire Test'), findsOneWidget);
      expect(find.text('Les trois sections'), findsNothing);
      expect(find.text('À confirmer'), findsNothing);
      expect(find.text('Quotidien'), findsNothing);
      expect(find.text('Gouvernance et réglages'), findsNothing);
      expect(find.text('Accès rapide'), findsNothing);
      await allerOnglet(tester, 'Bureau');
      expect(find.text('LE BUREAU'), findsOneWidget);
      expect(find.text('Structure'), findsOneWidget);
      await allerOnglet(tester, 'Finances');
      await voir(tester, 'Entrées par origine');
      await allerOnglet(tester, 'Scolarité');
      await voir(tester, 'Vue Parents');
    });

    testWidgets('anciennes entrées Quotidien et Gouvernance absentes',
        (tester) async {
      await pomperEspace(tester);
      for (final entree in [
        'Comptabilité',
        'Actualités',
        'Quotidien',
        'Gouvernance et réglages',
        'Journal d’audit',
        'Exports complets',
        'Administrateurs',
        'Nominations',
        'Présences',
        'Attestations',
        'Présences et attestations',
      ]) {
        expect(find.text(entree), findsNothing);
      }
    });
  });

  group('T18 À propos', () {
    testWidgets('4 axes, vision et contacts de la vitrine', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(body: PageAPropos()),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.textContaining('Former pour mieux servir'), findsWidgets);
      expect(
        find.textContaining('créée en 2019 en Côte d’Ivoire'),
        findsWidgets,
      );
      for (final axe in [
        'Formation spirituelle',
        'Lutte contre les grossesses en milieu scolaire',
        'Réinsertion des jeunes en dépendance',
        'Scolarisation d’enfants défavorisés',
      ]) {
        await voir(tester, axe);
      }
      for (final valeur in [
        'Foi',
        'Entrepreneuriat',
        'Fraternité',
        'Valeurs de la nation',
      ]) {
        await voir(tester, valeur);
      }
      await voir(tester, '200+');
      await voir(tester, '+225 07 87 40 63 87');
      await voir(tester, 'support@connexionprophetique.com');
      await voir(tester, 'Voir le Bureau');
    });
  });

  group('T18 établissements', () {
    testWidgets('lignes dans une carte, compteurs et pastille du mien',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEtablissements(service: FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(AppBar), findsNothing);
      expect(
        find.text(
          'Chaque établissement a ses activités, événements et actualités.',
        ),
        findsNothing,
      );
      expect(find.text('Ajouter un établissement'), findsNothing);
      expect(find.text('Voir les activités'), findsNothing);
      expect(find.text('Groupe Scolaire Test'), findsOneWidget);
      expect(find.text('Collège Test'), findsOneWidget);
      expect(
        find.text('2 activités · 1 événement · 3 actualités'),
        findsOneWidget,
      );
      // La puce de filtre et la pastille de la ligne portent le
      // même libellé.
      expect(find.text('Mon établissement'), findsNWidgets(2));
      expect(find.text('MON ÉTABLISSEMENT'), findsNothing);
      // Un bouton Renommer par ligne, y compris Structure (Tous).
      expect(find.text('Renommer'), findsNWidgets(3));
      await voir(tester, 'Structure (tous)');
    });
  });

  group('T18 fiche établissement', () {
    Future<void> pomperFiche(
      WidgetTester tester, {
      FauxServiceT18? service,
    }) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: PageFicheEtablissement(
            service: service ?? FauxServiceT18(),
            etablissement: const EtablissementAdmin(
              id: 'e1',
              nom: 'Groupe Scolaire Test',
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('activités et enseignement du jour affichés', (tester) async {
      final service = FauxServiceT18()
        ..ficheEtablissement = const FicheEtablissement(
          etablissement: EtablissementAdmin(
            id: 'e1',
            nom: 'Groupe Scolaire Test',
          ),
          activites: [
            ActiviteEtablissement(
              id: 'a1',
              titre: 'Culte du dimanche',
              description: 'Louange et enseignement.',
            ),
          ],
          actualites: [
            ActualiteAdmin(
              id: 'n1',
              titre: 'Rentrée',
              texte: 'La rentrée a eu lieu.',
            ),
          ],
          bureau: [],
          nominations: [],
          mesAttestations: [],
        )
        ..enseignementDuJour = const {
          'titre': 'La foi qui déplace',
          'description': 'Résumé du jour.',
          'orateur': 'Orateur Test',
        };
      await pomperFiche(tester, service: service);
      await voir(tester, 'Culte du dimanche');
      expect(find.text('Louange et enseignement.'), findsOneWidget);
      expect(find.text('Enseignement du jour'), findsOneWidget);
      expect(find.text('La foi qui déplace'), findsOneWidget);
      expect(find.text('Résumé du jour. · Orateur Test'), findsOneWidget);
      expect(find.text('Programme à venir'), findsOneWidget);
    });

    testWidgets('sans textes explicatifs quand le serveur ne renvoie rien',
        (tester) async {
      await pomperFiche(tester);
      expect(find.text('Actualités'), findsOneWidget);
      expect(find.text('Activités'), findsOneWidget);
      expect(find.text('Enseignement du jour'), findsOneWidget);
      expect(find.text('Responsables'), findsOneWidget);
      expect(find.text('Mes attestations'), findsOneWidget);
      expect(
          find.text('Aucune actualité pour cet établissement.'), findsNothing);
      expect(
          find.text('Aucune activité pour cet établissement.'), findsNothing);
      expect(find.text("Aucun enseignement aujourd'hui."), findsNothing);
      expect(
          find.text('Aucun responsable pour cet établissement.'), findsNothing);
      expect(find.text('Aucune attestation.'), findsNothing);
    });
  });

  group('T18 retours', () {
    testWidgets('Espace structure poussé : flèche retour, et retour',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Builder(
            builder: (context) => Scaffold(
              body: Center(
                child: TextButton(
                  onPressed: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) => PageEspaceStructureNouveau(
                          service: FauxServiceT9(),
                          serviceT18: FauxServiceT18(),
                          serviceCompta: FauxServiceCompta(),
                          poussee: true,
                        ),
                      ),
                    );
                  },
                  child: const Text('Ouvrir'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('Ouvrir'));
      await tester.pumpAndSettle();
      expect(find.byType(BackButton), findsOneWidget);
      expect(find.text('Tableau de Bord'), findsWidgets);
      await tester.tap(find.byType(BackButton));
      await tester.pumpAndSettle();
      expect(find.text('Ouvrir'), findsOneWidget);
    });

    testWidgets('Espace structure en destination : pas de double barre',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructureNouveau(
              service: FauxServiceT9(),
              serviceT18: FauxServiceT18(),
              serviceCompta: FauxServiceCompta(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(AppBar), findsNothing);
    });

    testWidgets('Nos établissements poussés : flèche retour, et retour',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Builder(
            builder: (context) => Scaffold(
              body: Center(
                child: TextButton(
                  onPressed: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) => PageEtablissements(
                          service: FauxServiceT18(),
                          poussee: true,
                        ),
                      ),
                    );
                  },
                  child: const Text('Ouvrir'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('Ouvrir'));
      await tester.pumpAndSettle();
      expect(find.byType(BackButton), findsOneWidget);
      expect(find.text('Nos établissements'), findsOneWidget);
      await tester.tap(find.byType(BackButton));
      await tester.pumpAndSettle();
      expect(find.text('Ouvrir'), findsOneWidget);
    });
  });

  group('T18 Bureau', () {
    testWidgets('filtres Tous, Structure, établissement', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: PageBureau(serviceT18: FauxServiceT18()),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Awa Test'), findsOneWidget);
      expect(find.text('Kofi Test'), findsOneWidget);
      expect(find.text('Mariam Test'), findsOneWidget);
      await tester.tap(find.text('Structure'));
      await tester.pumpAndSettle();
      expect(find.text('Awa Test'), findsOneWidget);
      expect(find.text('Mariam Test'), findsOneWidget);
      expect(find.text('Kofi Test'), findsNothing);
      await tester.tap(find.text('Tous'));
      await tester.pumpAndSettle();
      expect(find.text('Kofi Test'), findsOneWidget);
      await tester.ensureVisible(find.text('Groupe Scolaire Test').last);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Groupe Scolaire Test').last);
      await tester.pumpAndSettle();
      expect(find.text('Kofi Test'), findsOneWidget);
      expect(find.text('Awa Test'), findsNothing);
    });
  });

  group('T18 liens parent-enfant', () {
    testWidgets('valider un lien le retire de la liste', (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: PageLiensAdmin(service: service),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Kofi Test'), findsOneWidget);
      await tester.tap(find.text('Valider'));
      await tester.pumpAndSettle();
      expect(service.liensValides, ['l1']);
      expect(find.text('Kofi Test'), findsNothing);
      expect(
        find.text('Aucun lien en attente de validation.'),
        findsOneWidget,
      );
    });
  });

  group('Correctif global personnes externes', () {
    test('PersonneExterne depuisJson et libellé du rôle', () {
      const p = PersonneExterne(
        id: 'pe1',
        nomComplet: 'Awa Externe',
        fonction: 'Chantre',
        contact: '+225 07 00 00 00',
        roleAdmin: 'admin_etablissement',
      );
      expect(p.roleAdminLibelle, 'Administrateur d’établissement');
      final relue = PersonneExterne.depuisJson({
        'id': 'pe1',
        'nom_complet': 'Awa Externe',
        'fonction': 'Chantre',
        'contact': '+225 07 00 00 00',
        'etablissement_id': 'e1',
        'etablissement_nom': 'ISPAM',
        'role_admin': 'admin_general',
      });
      expect(relue.nomComplet, 'Awa Externe');
      expect(relue.etablissementNom, 'ISPAM');
      expect(relue.roleAdminLibelle, 'Administrateur général');
      expect(
        const PersonneExterne(id: 'pe2', nomComplet: 'Kofi').roleAdminLibelle,
        '',
      );
    });

    test('Nomination, suivi et planning marquent la personne externe', () {
      final nomination = NominationAdmin.depuisJson({
        'id': 'n1',
        'membre_id': null,
        'personne_externe_id': 'pe1',
        'nom_complet': 'Awa Externe',
        'fonction_code': 'chantre',
        'fonction_libelle': 'Chantre',
        'portee': 'structure',
      });
      expect(nomination.estExterne, isTrue);
      expect(nomination.matricule, '');
      final suivi = SuiviScolaire.depuisJson({
        'id': 's1',
        'membre_id': null,
        'personne_externe_id': 'pe1',
        'membre_nom': 'Awa Externe',
        'annee_scolaire': '2026-2027',
      });
      expect(suivi.estExterne, isTrue);
      final creneau = PlanningResponsable.depuisJson({
        'id': 'p1',
        'membre_id': null,
        'personne_externe_id': 'pe1',
        'activite': 'Culte',
        'membre_nom': 'Awa Externe',
      });
      expect(creneau.estExterne, isTrue);
      expect(creneau.membreNom, 'Awa Externe');
    });

    testWidgets('nominations, la ligne externe porte Hors système',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      service.nominations = [
        NominationAdmin.depuisJson({
          'id': 'n1',
          'membre_id': null,
          'personne_externe_id': 'pe1',
          'nom_complet': 'Awa Externe',
          'fonction_code': 'chantre',
          'fonction_libelle': 'Chantre',
          'portee': 'structure',
        }),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageNominationsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Awa Externe'), findsOneWidget);
      expect(find.text('Chantre · Structure · Hors système'), findsOneWidget);
    });

    testWidgets('nouvelle nomination, création d’une personne hors système',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageNominationsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Nouvelle nomination'));
      await tester.pumpAndSettle();
      expect(find.text('Choisir une personne'), findsOneWidget);
      await tester.tap(find.text('Nouvelle personne'));
      await tester.pumpAndSettle();
      expect(find.text('Nouvelle personne hors système'), findsOneWidget);
      final nom = find.byWidgetPredicate(
        (w) => w is TextField && w.decoration?.labelText == 'Nom complet',
      );
      await tester.enterText(nom, 'Awa Externe');
      await tester.tap(find.text('Créer'));
      await tester.pumpAndSettle();
      expect(find.text('Nommer Awa Externe'), findsOneWidget);
      await tester.tap(find.text('Nommer'));
      await tester.pumpAndSettle();
      expect(find.text('Nomination créée.'), findsOneWidget);
      expect(
        service.derniereNomination?['personne_externe_id'],
        'pe-test',
      );
      expect(service.derniereNomination?.containsKey('membre_id'), isFalse);
    });
  });

  group('Correctif global documents et exports', () {
    testWidgets('documents, formulaire de rédaction puis publiés vides',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDocumentsAdmin(service: FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Version 2, 9 déc. 2026 : double entrée Rédiger et
      // Documents publiés, le formulaire est sur Rédiger.
      expect(find.text('Rédiger / Ajouter'), findsOneWidget);
      expect(find.text('Documents publiés (0)'), findsOneWidget);
      expect(find.text('Titre du document'), findsOneWidget);
      expect(find.text('Publier le document'), findsOneWidget);
      // Bascule vers Documents publiés, état vide en carte.
      await tester.tap(find.text('Documents publiés (0)'));
      await tester.pumpAndSettle();
      expect(find.text('Aucun document pour le moment.'), findsOneWidget);
      expect(
        find.ancestor(
          of: find.text('Aucun document pour le moment.'),
          matching: find.byType(Card),
        ),
        findsOneWidget,
      );
    });

    testWidgets('documents, un document listé avec suppression',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      service.documents = const [
        DocumentStructure(id: 'd1', titre: 'Règlement intérieur'),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageDocumentsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Documents publiés (1)'));
      await tester.pumpAndSettle();
      expect(find.text('Règlement intérieur'), findsOneWidget);
      expect(find.text('Aucun document pour le moment.'), findsNothing);
      expect(find.byIcon(Icons.delete_outlined), findsOneWidget);
    });

    testWidgets('exports, Excel choisi puis téléchargé', (tester) async {
      final dossier = Directory.systemTemp.createTempSync();
      addTearDown(() => dossier.deleteSync(recursive: true));
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
          .setMockMethodCallHandler(
        const MethodChannel('plugins.flutter.io/path_provider'),
        (appel) async {
          if (appel.method == 'getApplicationDocumentsDirectory') {
            return dossier.path;
          }
          return null;
        },
      );
      final partagePrecedent = SharePlatform.instance;
      SharePlatform.instance = _FauxSharePlatform();
      addTearDown(() {
        SharePlatform.instance = partagePrecedent;
        TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
            .setMockMethodCallHandler(
          const MethodChannel('plugins.flutter.io/path_provider'),
          null,
        );
      });
      await telephone(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageExportsAdmin(
              service: service,
              serviceT14: _FauxServiceT14(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('CSV'), findsOneWidget);
      await tester.tap(find.text('CSV'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Excel (.xlsx)').last);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Télécharger').first);
      // Écriture réelle du fichier : le faux temps des tests ne
      // la laisse pas finir, il faut du temps réel.
      await tester.runAsync(
        () => Future.delayed(const Duration(milliseconds: 500)),
      );
      await tester.pumpAndSettle();
      expect(service.dernierExport, 'membres');
      expect(service.dernierFormatExport, 'xlsx');
      expect(File('${dossier.path}/membres.xlsx').existsSync(), isTrue);
    });
  });

  group('Correctif global planning du camp', () {
    test('EntreeChronogramme depuisJson et plage', () {
      final e = EntreeChronogramme.depuisJson({
        'id': 'c1',
        'jour': '2026-07-12',
        'heure_debut': '05:00',
        'heure_fin': '06:00',
        'titre': 'Prière du matin',
        'lieu': 'Grande salle',
        'type': 'Prière',
      });
      expect(e.jour, '2026-07-12');
      expect(e.plage, '05:00 – 06:00');
      expect(e.lieu, 'Grande salle');
      expect(jourLong('2026-07-12'), 'dimanche 12 juillet 2026');
      expect(jourLong('2026-07-13'), 'lundi 13 juillet 2026');
    });

    testWidgets('programme admin, tableau et ajout', (tester) async {
      await bureau(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageChronogrammeAdmin(
              service: service,
              evenementId: 'ev-test',
              nomCamp: 'Camp Test',
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // 8 déc. 2026 : la liste verticale par jour est remplacée
      // par un tableau, colonnes par jour, lignes par plage.
      // La vue Jour reste en bascule pour le téléphone.
      // Maquette du camp : en-têtes jours en majuscules avec
      // la date, dimanche en premier, titres en majuscules.
      expect(find.text('DIMANCHE'), findsOneWidget);
      expect(find.text('LUNDI'), findsOneWidget);
      expect(find.text('12 juillet'), findsOneWidget);
      expect(find.text('13 juillet'), findsOneWidget);
      expect(find.text('PRIÈRE DU MATIN'), findsNWidgets(2));
      // Le titre Enseignement existe aussi en pastille de type
      // et en puce de filtre, le titre de cellule est en 12 px.
      expect(
        find.byWidgetPredicate((w) =>
            w is Text && w.data == 'ENSEIGNEMENT' && w.style?.fontSize == 12),
        findsOneWidget,
      );
      expect(find.text('Appliquer le modèle'), findsOneWidget);
      expect(find.text('Ajouter un créneau'), findsOneWidget);
      await tester.tap(find.text('Ajouter un créneau'));
      await tester.pumpAndSettle();
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Titre',
        ),
        'Louange',
      );
      // Plage libre, 05:00 et 08:00 sont déjà prises le 12 juillet.
      // Deux créneaux au même jour et à la même heure partagent
      // une cellule du tableau, les deux y sont affichés, sans
      // en cacher un, maquette du camp 8 déc. 2026.
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Début (HH:MM)',
        ),
        '10:00',
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Fin (HH:MM)',
        ),
        '11:00',
      );
      await tester.tap(find.text('Ajouter'));
      await tester.pumpAndSettle();
      expect(find.text('Créneau ajouté.'), findsOneWidget);
      expect(find.text('LOUANGE'), findsOneWidget);
      await tester.tap(find.text('Jour'));
      await tester.pumpAndSettle();
      expect(find.text('DIMANCHE'), findsOneWidget);
      expect(find.text('3 séances'), findsOneWidget);
    });

    testWidgets('deux créneaux à la même heure, les deux affichés',
        (tester) async {
      await bureau(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: [
                EntreeChronogramme(
                  id: 'a1',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Enseignement 1',
                  type: 'Enseignement',
                ),
                EntreeChronogramme(
                  id: 'a2',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Atelier 1',
                  type: 'Atelier',
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('DIMANCHE'), findsOneWidget);
      expect(find.text('SAMEDI'), findsOneWidget);
      expect(find.text('ENSEIGNEMENT 1'), findsOneWidget);
      expect(find.text('ATELIER 1'), findsOneWidget);
    });

    testWidgets('REPAS mercredi et vendredi fusionne 12H15-14H00',
        (tester) async {
      await bureau(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: [
                EntreeChronogramme(
                  id: 'r1',
                  jour: '2026-07-15',
                  heureDebut: '12:15',
                  heureFin: '12:30',
                  titre: 'Repas',
                  type: 'Repas',
                ),
                EntreeChronogramme(
                  id: 'r2',
                  jour: '2026-07-15',
                  heureDebut: '12:30',
                  heureFin: '14:00',
                  titre: 'Repas',
                  type: 'Repas',
                ),
                EntreeChronogramme(
                  id: 'r3',
                  jour: '2026-07-17',
                  heureDebut: '12:15',
                  heureFin: '12:30',
                  titre: 'Repas',
                  type: 'Repas',
                ),
                EntreeChronogramme(
                  id: 'r4',
                  jour: '2026-07-17',
                  heureDebut: '12:30',
                  heureFin: '14:00',
                  titre: 'Repos',
                  type: 'Repos',
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Mercredi fusionné, une seule cellule REPAS, vendredi
      // non fusionné car 12H30 est Repos : deux REPAS visibles.
      expect(find.text('REPAS'), findsNWidgets(2));
      expect(find.text('REPOS'), findsOneWidget);
      expect(find.text('12H15-14H00'), findsOneWidget);
    });

    testWidgets('vue Jour, message vide avec filtres', (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageChronogrammeAdmin(
              service: service,
              evenementId: 'ev-test',
              nomCamp: 'Camp Test',
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.ensureVisible(find.text('Atelier'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Atelier'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Jour'));
      await tester.pumpAndSettle();
      expect(
        find.text(
          'Aucune séance affichée pour DIMANCHE avec les filtres actuels.',
        ),
        findsOneWidget,
      );
      await tester.tap(find.text('Effacer'));
      await tester.pumpAndSettle();
      expect(find.text('2 séances'), findsOneWidget);
    });

    testWidgets('bascule auto : Jour par défaut sous 700 px', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: [
                EntreeChronogramme(
                  id: 'a1',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Enseignement 1',
                  type: 'Enseignement',
                ),
                EntreeChronogramme(
                  id: 'a2',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Atelier 1',
                  type: 'Atelier',
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // 9 déc. 2026, décision d'Axel : sous 700 px, la vue
      // Jour s'ouvre par défaut, le tableau complet fait 920 px
      // et tient sans balayer dès 960 px d'écran.
      expect(find.text('DIMANCHE'), findsOneWidget);
      expect(find.text('2 séances'), findsOneWidget);
      expect(find.text('ENSEIGNEMENT 1'), findsOneWidget);
      expect(find.text('ATELIER 1'), findsOneWidget);
      expect(find.text('SAMEDI'), findsNothing);
    });

    testWidgets('bascule auto : Semaine par défaut dès 700 px', (tester) async {
      await bureau(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: [
                EntreeChronogramme(
                  id: 'a1',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Enseignement 1',
                  type: 'Enseignement',
                ),
                EntreeChronogramme(
                  id: 'a2',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Atelier 1',
                  type: 'Atelier',
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('DIMANCHE'), findsOneWidget);
      expect(find.text('SAMEDI'), findsOneWidget);
      expect(find.text('ENSEIGNEMENT 1'), findsOneWidget);
      expect(find.text('ATELIER 1'), findsOneWidget);
      expect(find.text('2 séances'), findsNothing);
    });

    testWidgets('tableau resserré : tient sans balayer dès 960 px',
        (tester) async {
      // 9 déc. 2026, décision d'Axel : colonnes jours 120 px,
      // colonne heures 78 px, total 920 px. Le tableau tient
      // sans balayer dès 960 px d'écran, marges 20 px comprises.
      Future<void> pomper(double largeur) async {
        tester.view.physicalSize = Size(largeur, 800);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);
        await tester.pumpWidget(
          const MaterialApp(
            home: Scaffold(
              body: TableauChronogramme(
                entrees: [
                  EntreeChronogramme(
                    id: 'a1',
                    jour: '2026-07-12',
                    heureDebut: '05:00',
                    heureFin: '05:30',
                    titre: 'Enseignement 1',
                    type: 'Enseignement',
                  ),
                ],
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
      }

      await pomper(1024);
      expect(
          tester.getRect(find.text('HORAIRES')).left, greaterThanOrEqualTo(0));
      expect(
          tester.getRect(find.text('SAMEDI')).right, lessThanOrEqualTo(1024));
      expect(find.text('05H00-05H30'), findsOneWidget);
      expect(find.text('ENSEIGNEMENT 1'), findsOneWidget);
      await pomper(960);
      expect(
          tester.getRect(find.text('HORAIRES')).left, greaterThanOrEqualTo(0));
      expect(tester.getRect(find.text('SAMEDI')).right, lessThanOrEqualTo(960));
    });

    testWidgets('bascule auto : choix manuel non écrasé au redimensionnement',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: [
                EntreeChronogramme(
                  id: 'a1',
                  jour: '2026-07-12',
                  heureDebut: '08:00',
                  heureFin: '10:30',
                  titre: 'Enseignement 1',
                  type: 'Enseignement',
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('1 séance'), findsOneWidget);
      await tester.tap(find.text('Semaine'));
      await tester.pumpAndSettle();
      expect(find.text('SAMEDI'), findsOneWidget);
      tester.view.physicalSize = const Size(1200, 800);
      await tester.pumpAndSettle();
      expect(find.text('SAMEDI'), findsOneWidget);
      await tester.tap(find.text('Jour'));
      await tester.pumpAndSettle();
      expect(find.text('1 séance'), findsOneWidget);
      tester.view.physicalSize = const Size(390, 844);
      await tester.pumpAndSettle();
      expect(find.text('1 séance'), findsOneWidget);
      expect(find.text('SAMEDI'), findsNothing);
    });

    testWidgets('intervenants : ajout, assignation et filtre', (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageChronogrammeAdmin(
              service: service,
              evenementId: 'ev-test',
              nomCamp: 'Camp Test',
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // 9 déc. 2026 : à 390 px la vue Jour s'ouvre par défaut,
      // ce test exerce les cellules de la vue Semaine.
      await tester.tap(find.text('Semaine'));
      await tester.pumpAndSettle();
      expect(
        find.text(
          'Aucun intervenant enregistré. Cliquez sur « + Ajouter un intervenant » pour en créer un.',
        ),
        findsOneWidget,
      );
      await tester.ensureVisible(find.text('Gérer la liste'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Gérer la liste'));
      await tester.pumpAndSettle();
      expect(
        find.text('Ajouter ou gérer les orateurs & intervenants'),
        findsOneWidget,
      );
      expect(
        find.text('Aucun intervenant enregistré pour le moment.'),
        findsOneWidget,
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Nom complet *',
        ),
        'Pasteur Jean Test',
      );
      await tester.tap(find.text('+ Ajouter au programme'));
      await tester.pumpAndSettle();
      // Le nom est dans la liste de la modale et dans la
      // pastille du panneau, derrière la modale.
      expect(find.text('PASTEUR JEAN TEST'), findsNWidgets(2));
      expect(find.text('0 séance'), findsOneWidget);
      await tester.ensureVisible(find.text('Fermer'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Fermer'));
      await tester.pumpAndSettle();
      expect(find.text('PASTEUR JEAN TEST'), findsOneWidget);
      await tester.ensureVisible(find.text('PRIÈRE DU MATIN').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('PRIÈRE DU MATIN').first);
      await tester.pumpAndSettle();
      expect(find.text('Modifier la cellule'), findsOneWidget);
      expect(
        find.text(
          'Intitulé de l’activité (laisser vide pour libérer le créneau)',
        ),
        findsOneWidget,
      );
      await tester.tap(find.byType(CheckboxListTile));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Créneau modifié.'), findsOneWidget);
      expect(find.text('PASTEUR JEAN TEST'), findsNWidgets(2));
      // Persistance : l'intervenant et son assignation sont
      // passés par le service, avec l'identifiant serveur.
      expect(service.intervenantsCamp.length, 1);
      expect(service.intervenantsCamp.single.id, 'intervenant-test-1');
      expect(
        service.chronogramme.first.intervenantIds,
        ['intervenant-test-1'],
      );
      await tester.ensureVisible(find.text('Jour'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Jour'));
      await tester.pumpAndSettle();
      expect(find.text('2 séances'), findsOneWidget);
      await tester.ensureVisible(find.text('PASTEUR JEAN TEST'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('PASTEUR JEAN TEST'));
      await tester.pumpAndSettle();
      expect(find.text('1 séance'), findsOneWidget);
      await tester.ensureVisible(find.text('PASTEUR JEAN TEST'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('PASTEUR JEAN TEST'));
      await tester.pumpAndSettle();
      expect(find.text('2 séances'), findsOneWidget);
    });

    testWidgets('intervenants servis : lecture et rechargement',
        (tester) async {
      await telephone(tester);
      // Données telles que servies par GET chronogramme après
      // un rechargement : intervenant et assignation reviennent
      // du serveur, rien ne vit dans l'état de la page.
      const entrees = [
        EntreeChronogramme(
          id: 'c1',
          jour: '2026-07-12',
          heureDebut: '05:00',
          heureFin: '06:00',
          titre: 'Prière du matin',
          type: 'Prière',
          intervenantIds: ['intervenant-serveur-1'],
        ),
        EntreeChronogramme(
          id: 'c2',
          jour: '2026-07-12',
          heureDebut: '08:00',
          heureFin: '09:30',
          titre: 'Enseignement',
          type: 'Enseignement',
        ),
      ];
      const intervenants = [
        IntervenantCamp(
          id: 'intervenant-serveur-1',
          nom: 'RESPONSABLE TEST',
          role: 'Responsable',
          couleur: 'or',
        ),
      ];
      Future<void> pomper() async {
        await tester.pumpWidget(
          const MaterialApp(
            home: Scaffold(
              body: TableauChronogramme(
                entrees: entrees,
                intervenants: intervenants,
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
      }

      await pomper();
      expect(find.text('2 séances'), findsOneWidget);
      // Panneau des intervenants et pastille du créneau assigné.
      expect(find.text('RESPONSABLE TEST'), findsOneWidget);
      expect(find.text('RESPONSABLE TEST • Responsable'), findsOneWidget);
      // En lecture, aucun bouton de gestion.
      expect(find.text('+ Ajouter un intervenant'), findsNothing);
      expect(find.text('Gérer la liste'), findsNothing);
      await tester.ensureVisible(find.text('RESPONSABLE TEST').last);
      await tester.pumpAndSettle();
      await tester.tap(find.text('RESPONSABLE TEST').last);
      await tester.pumpAndSettle();
      expect(find.text('1 séance'), findsOneWidget);
      // Rechargement complet de la page : mêmes données servies,
      // l'intervenant assigné est toujours là.
      await tester.pumpWidget(const SizedBox());
      await pomper();
      expect(find.text('RESPONSABLE TEST'), findsOneWidget);
      expect(find.text('RESPONSABLE TEST • Responsable'), findsOneWidget);
    });

    test('modèles intervenant : lecture du JSON servi', () {
      final sp = IntervenantCamp.depuisJson(const {
        'id': 'intervenant-serveur-1',
        'nom': 'RESPONSABLE TEST',
        'role': 'Responsable',
        'couleur': 'or',
      });
      expect(sp.id, 'intervenant-serveur-1');
      expect(sp.role, 'Responsable');
      final e = EntreeChronogramme.depuisJson(const {
        'id': 'c1',
        'jour': '2026-07-12',
        'heure_debut': '05:00:00',
        'heure_fin': '06:00:00',
        'titre': 'Prière du matin',
        'intervenant_ids': ['intervenant-serveur-1'],
      });
      expect(e.intervenantIds, ['intervenant-serveur-1']);
      final sans = EntreeChronogramme.depuisJson(const {
        'id': 'c2',
        'jour': '2026-07-12',
        'heure_debut': '08:00',
        'heure_fin': '09:30',
        'titre': 'Enseignement',
      });
      expect(sans.intervenantIds, isEmpty);
    });
  });

  group('Studio Publier, maquette 1er déc. 2026', () {
    Future<void> ouvrirStudio(WidgetTester tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PagePublierActualite(service: FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    Future<void> choisirFormat(WidgetTester tester, String format) async {
      // Pastilles, maquette 8 déc. 2026 : le format se
      // choisit par pastille, plus de tiroir. Le libellé
      // long du test se traduit en libellé court de la
      // pastille.
      final court = switch (format) {
        'Message audio' => 'Audio',
        'Capsule vidéo' => 'Vidéo',
        'Événement' => 'Événement',
        _ => 'Texte',
      };
      await tester.tap(find.text(court));
      await tester.pumpAndSettle();
    }

    testWidgets('format par pastilles, maquette 8 déc. 2026', (tester) async {
      await ouvrirStudio(tester);
      expect(find.byType(SegmentedButton<String>), findsNothing);
      expect(find.text('Texte'), findsOneWidget);
      expect(find.text('Audio'), findsOneWidget);
      expect(find.text('Vidéo'), findsOneWidget);
      expect(find.text('Événement'), findsOneWidget);
      expect(find.text('Choisir'), findsNothing);
      await choisirFormat(tester, 'Message audio');
      await voir(tester, 'Importer audio');
    });

    testWidgets('audio : enregistrer, durée, orateur, champs communs, voir',
        (tester) async {
      await ouvrirStudio(tester);
      await choisirFormat(tester, 'Message audio');
      await voir(tester, 'Importer audio');
      expect(find.text('Enregistrer'), findsOneWidget);
      expect(find.text('Durée'), findsOneWidget);
      expect(find.text('Orateur'), findsOneWidget);
      await voir(tester, 'Catégorie');
      expect(find.text('Audience'), findsOneWidget);
      await voir(tester, 'Épingler');
      await voir(tester, 'Notification push');
      await voir(tester, 'Voir');
      expect(find.text('Publier'), findsOneWidget);
    });

    testWidgets('vidéo : import par galerie, miniature, champs communs, voir',
        (tester) async {
      await ouvrirStudio(tester);
      await choisirFormat(tester, 'Capsule vidéo');
      await voir(tester, 'Importer la vidéo');
      expect(find.text('Miniature de la vidéo'), findsOneWidget);
      await voir(tester, 'Catégorie');
      expect(find.text('Audience'), findsOneWidget);
      await voir(tester, 'Épingler');
      await voir(tester, 'Voir');
      expect(find.text('Publier'), findsOneWidget);
    });

    testWidgets('événement : horaire et inscription en ligne', (tester) async {
      await ouvrirStudio(tester);
      await choisirFormat(tester, 'Événement');
      await voir(tester, 'Horaire');
      await voir(tester, 'Inscription en ligne');
      expect(find.text('Date *'), findsOneWidget);
      expect(find.text('Lieu *'), findsOneWidget);
    });

    testWidgets('texte : champs communs et voir gardés', (tester) async {
      await ouvrirStudio(tester);
      await voir(tester, 'Catégorie');
      expect(find.text('Audience'), findsOneWidget);
      expect(find.text('Épingler'), findsOneWidget);
      expect(find.text('Notification push'), findsOneWidget);
      expect(find.text('Ajouter une photo'), findsOneWidget);
      await voir(tester, 'Voir');
      expect(find.text('Publier'), findsOneWidget);
    });

    testWidgets('texte : placeholder et compteur 0 / 5 000', (tester) async {
      await ouvrirStudio(tester);
      expect(find.text('Écris ton actualité ici…'), findsOneWidget);
      expect(find.text('0 / 5 000'), findsOneWidget);
      await choisirFormat(tester, 'Message audio');
      expect(find.text('Écris ton actualité ici…'), findsNothing);
      expect(find.text('0 / 5 000'), findsNothing);
      await choisirFormat(tester, 'Capsule vidéo');
      expect(find.text('Écris ton actualité ici…'), findsNothing);
    });

    testWidgets('événement : Destination par format, bloc Camp',
        (tester) async {
      await ouvrirStudio(tester);
      await choisirFormat(tester, 'Événement');
      await voir(tester, 'Tarif');
      expect(find.text('Affiche'), findsOneWidget);
      expect(find.text('15 000 FCFA'), findsOneWidget);
      // La Destination de l'événement vaut Camp par défaut,
      // ses options sont celles de la maquette.
      await voir(tester, 'Camp');
      final destination =
          find.widgetWithText(DropdownButtonFormField<String>, 'Camp');
      await tester.ensureVisible(destination);
      await tester.pumpAndSettle();
      await tester.tap(destination);
      await tester.pumpAndSettle();
      expect(find.text('Veillée'), findsOneWidget);
      expect(find.text('Retraite'), findsOneWidget);
      expect(find.text('Conférence'), findsOneWidget);
      expect(find.text('Culte spécial'), findsOneWidget);
      await tester.tap(find.text('Camp').last);
      await tester.pumpAndSettle();
    });

    testWidgets('feuille Voir : aperçu, Retour et Publier', (tester) async {
      await ouvrirStudio(tester);
      await voir(tester, 'Voir');
      await tester.tap(find.text('Voir'));
      await tester.pumpAndSettle();
      expect(find.text('Aperçu avant publication'), findsOneWidget);
      expect(
        find.text(
            'Rien à afficher pour le moment, ajoutez un titre ou un contenu.'),
        findsOneWidget,
      );
      expect(find.text('Retour'), findsOneWidget);
      // « Publier » est dans la feuille et dans le formulaire
      // derrière, deux fois.
      expect(find.text('Publier'), findsWidgets);
      await tester.tap(find.text('Retour'));
      await tester.pumpAndSettle();
      expect(find.text('Aperçu avant publication'), findsNothing);
    });
  });

  group('Correctif camp, formulaire', () {
    testWidgets('modification pré-remplit dates, fin et dates libres',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      final camp = EvenementAdmin(
        id: 'ev1',
        nom: 'KAIROS 2027',
        dateDebut: DateTime(2027, 8, 22),
        dateFin: DateTime(2027, 8, 28),
        datesTexte: '22 au 28 Août 2027',
        imageId: 'img-1',
        lieu: 'Bonoua',
        tarifFcfa: 15000,
        estKairos: true,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: Builder(
              builder: (context) => Center(
                child: TextButton(
                  onPressed: () => formulaireCamp(context, service, camp: camp),
                  child: const Text('Ouvrir'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Ouvrir'));
      await tester.pumpAndSettle();
      expect(find.text('Modifier le camp'), findsOneWidget);
      expect(find.text('22 au 28 Août 2027'), findsOneWidget);
      expect(find.text('22/8/2027'), findsOneWidget);
      expect(find.text('28/8/2027'), findsOneWidget);
      expect(find.byType(Image), findsOneWidget);
      await tester.tap(find.text('Annuler'));
      await tester.pumpAndSettle();
      expect(find.text('Modifier le camp'), findsNothing);
    });
  });

  testWidgets('validation carte physique, En attente vers Prête',
      (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageFileValidation(service: FauxServiceT18())),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Cartes physiques'), findsOneWidget);
    expect(find.textContaining('Jean Test'), findsOneWidget);
    expect(find.textContaining('En attente'), findsOneWidget);
    expect(find.text('Marquer prête'), findsOneWidget);
  });
}
