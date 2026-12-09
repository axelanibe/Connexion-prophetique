// Modèles des pages nouvelles et retenues, tranche T9, 26 nov. 2026.
// Aucune donnée inventée : chaque champ vient d'une route
// existante, d'un stockage local déjà en place, ou reste vide.
// Chaîne de prière : la route existe déjà (GET, POST, DELETE
// /chaine-priere, 24 créneaux), refonte 24 h du 6 déc. 2026 :
// plusieurs veilleurs par heure sous leur vrai nom, un membre
// peut prendre plusieurs heures, mur public des requêtes.
// Suivi : mes demandes de prière et mes parrainages, routes
// existantes, le Suivi complet avec affectation de responsable
// reste la carte 175, séparée. Opportunité : les offres vivent
// en stockage local, clé offres_emploi, publiées par le Bureau,
// aucune route serveur, comme l'ancien écran.
import '../app_models.dart' show Member;
import '../i18n.dart';

/// Un veilleur inscrit à une heure de la chaîne : son nom
/// complet en base, et le drapeau mien pour l'appelant. Les
/// identifiants des autres membres ne sortent pas du serveur.
class VeilleurChaine {
  const VeilleurChaine({required this.nom, this.mien = false});
  final String nom;
  final bool mien;

  factory VeilleurChaine.depuisJson(Map<String, dynamic> j) =>
      VeilleurChaine(
        nom: (j['nom'] ?? '').toString(),
        mien: j['mien'] == true,
      );
}

/// Un créneau d'une heure de la chaîne, 0 à 23, avec ses
/// veilleurs, plusieurs par heure, comme la maquette.
class CreneauPriere {
  const CreneauPriere({
    required this.heure,
    this.veilleurs = const [],
  });
  final int heure;
  final List<VeilleurChaine> veilleurs;
  bool get estLibre => veilleurs.isEmpty;
  bool get estMien => veilleurs.any((v) => v.mien);
  int get nombreVeilleurs => veilleurs.length;

  factory CreneauPriere.depuisJson(Map<String, dynamic> j) {
    final lignes = (j['veilleurs'] as List?) ?? const [];
    return CreneauPriere(
      heure: (j['heure'] as num?)?.toInt() ?? 0,
      veilleurs: [
        for (final l in lignes)
          if (l is Map<String, dynamic>) VeilleurChaine.depuisJson(l),
      ],
    );
  }
}

/// Heures couvertes sur 24, pour l'en-tête de la chaîne.
int heuresCouvertesChaine(List<CreneauPriere> creneaux) =>
    creneaux.where((c) => !c.estLibre).length;

/// Heures où le membre est inscrit, pour « Mes heures de
/// veille ».
List<int> mesHeuresChaine(List<CreneauPriere> creneaux) => [
      for (final c in creneaux)
        if (c.estMien) c.heure,
    ];

/// « 08 h – 09 h ».
String libelleCreneau(int heure) =>
    '${heure.toString().padLeft(2, '0')} h – ${((heure + 1) % 24).toString().padLeft(2, '0')} h';

/// « 8h à 9h », comme la maquette, pour le mur et l'export.
String libelleCreneauCourt(int heure) =>
    '${heure}h à ${(heure + 1) % 24}h';

/// Une veille de 3 heures : son nom, son heure de début et
/// son thème du prototype de la maquette.
class VeilleChaine {
  const VeilleChaine({
    required this.nom,
    required this.debut,
    required this.theme,
  });
  final String nom;
  final int debut;
  final String theme;

  factory VeilleChaine.depuisJson(Map<String, dynamic> j) => VeilleChaine(
        nom: (j['nom'] ?? '').toString(),
        debut: (j['debut'] as num?)?.toInt() ?? 0,
        theme: (j['theme'] ?? '').toString(),
      );
}

/// Les 8 veilles de la maquette, noms et thèmes du prototype,
/// à confirmer par la structure. Le serveur renvoie la même
/// liste, celle-ci sert de repli hors ligne.
const veillesChaine = <VeilleChaine>[
  VeilleChaine(
    nom: 'Minuit',
    debut: 0,
    theme: 'Autorité spirituelle, délivrance et protection nocturne des familles',
  ),
  VeilleChaine(
    nom: 'Matin Profond',
    debut: 3,
    theme: 'Consécration, révélation prophétique et alignement des cœurs',
  ),
  VeilleChaine(
    nom: 'Aube Prophétique',
    debut: 6,
    theme: 'Louange, proclamation sur la journée et sagesse divine',
  ),
  VeilleChaine(
    nom: 'Matinée',
    debut: 9,
    theme: 'Soutien aux travailleurs, malades, soignants et percées professionnelles',
  ),
  VeilleChaine(
    nom: 'Midi',
    debut: 12,
    theme: 'Compassion, unité du corps et réconciliation',
  ),
  VeilleChaine(
    nom: 'Après-midi',
    debut: 15,
    theme: 'Persévérance, espérance et affermissement dans les épreuves',
  ),
  VeilleChaine(
    nom: 'Soir',
    debut: 18,
    theme: 'Action de grâce, apaisement et témoignages de fidélité',
  ),
  VeilleChaine(
    nom: 'Nuit',
    debut: 21,
    theme: 'Remise des fardeaux, paix profonde et couverture de la communauté',
  ),
];

/// Vrai tant que les noms et les thèmes des veilles ne sont
/// pas validés par la structure.
const veillesChaineAConfirmer = true;

/// Veille d'une heure, 0 à 23.
VeilleChaine veilleChaineDeHeure(int heure) =>
    veillesChaine[(heure ~/ 3) % veillesChaine.length];

/// Une requête d'intercession du mur public : son
/// identifiant, le nom complet de son auteur, son sujet,
/// son heure de prière souhaitée et sa date. Le nom vient
/// du serveur, jamais d'une saisie.
class RequeteChaine {
  const RequeteChaine({
    required this.id,
    required this.nom,
    required this.sujet,
    required this.heure,
    this.creeLe,
    this.mienne = false,
  });
  final String id;
  final String nom;
  final String sujet;
  final int heure;
  final DateTime? creeLe;
  final bool mienne;

  factory RequeteChaine.depuisJson(Map<String, dynamic> j) =>
      RequeteChaine(
        id: (j['id'] ?? '').toString(),
        nom: (j['nom'] ?? '').toString(),
        sujet: (j['sujet'] ?? '').toString(),
        heure: (j['heure'] as num?)?.toInt() ?? 0,
        creeLe: DateTime.tryParse((j['cree_le'] ?? '').toString()),
        mienne: j['mienne'] == true,
      );
}

/// Texte de l'export WhatsApp, même forme que la maquette
/// et que le serveur : titre, couverture, puis chaque veille
/// avec ses heures couvertes et leurs veilleurs.
String texteExportWhatsAppChaine(List<CreneauPriere> creneaux) {
  final couverts = heuresCouvertesChaine(creneaux);
  final lignes = <String>[
    'CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE',
    'Couverture, $couverts heures sur 24, soit ${(couverts * 100 / 24).round()} pour cent.',
    '',
  ];
  var aucune = true;
  for (final veille in veillesChaine) {
    final rangees = <String>[];
    for (var h = veille.debut; h < veille.debut + 3; h++) {
      final creneau = creneaux.where((c) => c.heure == h).firstOrNull;
      if (creneau != null && !creneau.estLibre) {
        rangees.add(
          '${h.toString().padLeft(2, '0')}h à ${((h + 1) % 24).toString().padLeft(2, '0')}h, ${creneau.veilleurs.map((v) => v.nom).join(', ')}',
        );
        aucune = false;
      }
    }
    if (rangees.isNotEmpty) {
      lignes.add(
        'Veille de ${veille.nom} (${veille.debut.toString().padLeft(2, '0')}h à ${((veille.debut + 3) % 24).toString().padLeft(2, '0')}h)',
      );
      lignes.addAll(rangees.map((r) => '  $r'));
    }
  }
  if (aucune) {
    lignes.add(
      'Aucune inscription pour le moment. Choisissez votre heure et rejoignez la chaîne.',
    );
  }
  lignes.add('');
  lignes.add('Rejoindre la chaîne : https://connexionprophetique.com');
  return lignes.join('\n');
}

/// Une demande de prière suivie, GET /demandes-priere.
class DemandeSuivi {
  const DemandeSuivi({
    required this.id,
    required this.texte,
    required this.statut,
    required this.noteSuivi,
    this.date,
  });
  final String id;
  final String texte;
  final String statut;
  final String noteSuivi;
  final DateTime? date;

  factory DemandeSuivi.depuisJson(Map<String, dynamic> j) => DemandeSuivi(
        id: (j['id'] ?? '').toString(),
        texte: (j['texte'] ?? '').toString(),
        statut: (j['statut'] ?? '').toString(),
        noteSuivi: (j['note_suivi'] ?? '').toString(),
        date: DateTime.tryParse((j['cree_le'] ?? '').toString()),
      );
}

/// Statut affiché d'une demande, tel que le serveur le donne.
String libelleStatutDemande(String statut) => switch (statut) {
      'en_attente' => tr('En attente'),
      'en_cours' => tr('En cours'),
      'traitee' => tr('Traitée'),
      'cloturee' => tr('Clôturée'),
      '' => tr('À confirmer'),
      _ => statut,
    };

/// Parrainage, GET /parrainages : mon parrain et mes filleuls.
class ParrainageSuivi {
  const ParrainageSuivi({
    required this.nom,
    required this.statut,
    this.dateBapteme,
  });
  final String nom;
  final String statut;
  final DateTime? dateBapteme;
  bool get estBaptise => dateBapteme != null;

  factory ParrainageSuivi.filleul(Map<String, dynamic> j) => ParrainageSuivi(
        nom: (j['filleul_nom'] ?? '').toString(),
        statut: (j['statut'] ?? '').toString(),
        dateBapteme: DateTime.tryParse((j['date_bapteme'] ?? '').toString()),
      );

  factory ParrainageSuivi.parrain(Map<String, dynamic> j) => ParrainageSuivi(
        nom: (j['parrain_nom'] ?? '').toString(),
        statut: (j['statut'] ?? '').toString(),
        dateBapteme: DateTime.tryParse((j['date_bapteme'] ?? '').toString()),
      );
}

/// Une offre d'emploi, de stage ou de formation, même forme
/// que l'ancien OffreEmploi, lue en stockage local.
class OffreOpportunite {
  const OffreOpportunite({
    required this.id,
    required this.titre,
    required this.type,
    required this.pays,
    this.organisme = '',
    this.ville = '',
    this.dateLimite = '',
    this.description = '',
    this.contact = '',
  });
  final String id;
  final String titre;
  final String type;
  final String pays;
  final String organisme;
  final String ville;
  final String dateLimite;
  final String description;
  final String contact;

  factory OffreOpportunite.depuisJson(Map<String, dynamic> j) =>
      OffreOpportunite(
        id: (j['id'] ?? '').toString(),
        titre: (j['titre'] ?? '').toString(),
        type: (j['type'] ?? '').toString(),
        pays: (j['pays'] ?? '').toString(),
        organisme: (j['organisme'] ?? '').toString(),
        ville: (j['ville'] ?? '').toString(),
        dateLimite: (j['dateLimite'] ?? '').toString(),
        description: (j['description'] ?? '').toString(),
        contact: (j['contact'] ?? '').toString(),
      );
}

/// Les 5 types d'offre, comme l'ancien écran.
const typesOffre = ['Emploi', 'Stage', 'Formation', 'Bourse', 'Bénévolat'];

/// Une attestation ou un certificat du membre, /moi/attestations.
class AttestationMembre {
  const AttestationMembre({
    required this.id,
    required this.type,
    required this.reference,
    this.activite = '',
    this.annulee = false,
  });
  final String id;
  final String type;
  final String reference;
  final String activite;
  final bool annulee;

  factory AttestationMembre.depuisJson(Map<String, dynamic> j) =>
      AttestationMembre(
        id: (j['id'] ?? '').toString(),
        type: (j['type'] ?? '').toString(),
        reference: (j['reference'] ?? '').toString(),
        activite: (j['activite'] ?? '').toString(),
        annulee: j['annulee'] == true || (j['statut'] ?? '') == 'annulee',
      );
}

/// Un document institutionnel, GET /documents.
/// Un document institutionnel, version 2, 9 déc. 2026 : type,
/// statut brouillon ou publié, signataire, visibilité membres
/// ou bureau, contenu rédigé, référence, annexe, compteur de
/// vues. Les champs nouveaux ont des valeurs par défaut, pour
/// garder la compatibilité avec la vue membre, qui lit la
/// même route sans les utiliser.
class DocumentStructure {
  const DocumentStructure({
    required this.id,
    required this.titre,
    this.lien = '',
    this.etablissement = '',
    this.type = 'Rapport',
    this.statut = 'publie',
    this.signataire = 'Secrétaire général',
    this.visibilite = 'membres',
    this.contenu = '',
    this.ref = '',
    this.vues = 0,
    this.mime = '',
    this.nomFichier = '',
    this.annexeNom = '',
    this.note = '',
    this.fichierId = '',
    this.annexeFichierId = '',
    this.publieLe,
  });
  final String id;
  final String titre;
  final String lien;
  final String etablissement;
  final String type;
  final String statut;
  final String signataire;
  final String visibilite;
  final String contenu;
  final String ref;
  final int vues;
  final String mime;
  final String nomFichier;
  final String annexeNom;
  final String note;
  final String fichierId;
  final String annexeFichierId;
  final DateTime? publieLe;

  bool get estBrouillon => statut == 'brouillon';
  bool get estRedige => contenu.trim().isNotEmpty;
  bool get aFichier => fichierId.isNotEmpty;
  bool get aAnnexe => annexeFichierId.isNotEmpty;

  factory DocumentStructure.depuisJson(Map<String, dynamic> j) {
    final publie = j['publie_le'];
    return DocumentStructure(
      id: (j['id'] ?? '').toString(),
      titre: (j['titre'] ?? '').toString(),
      lien: (j['lien'] ?? '').toString(),
      etablissement: (j['etablissement'] ?? '').toString(),
      type: (j['type'] ?? 'Rapport').toString(),
      statut: (j['statut'] ?? 'publie').toString(),
      signataire: (j['signataire'] ?? 'Secrétaire général').toString(),
      visibilite: (j['visibilite'] ?? 'membres').toString(),
      contenu: (j['contenu'] ?? '').toString(),
      ref: (j['ref'] ?? '').toString(),
      vues: j['vues'] is num ? (j['vues'] as num).toInt() : 0,
      mime: (j['mime'] ?? '').toString(),
      nomFichier: (j['nom_fichier'] ?? '').toString(),
      annexeNom: (j['annexe_nom'] ?? '').toString(),
      note: (j['note'] ?? '').toString(),
      fichierId: (j['fichier_id'] ?? '').toString(),
      annexeFichierId: (j['annexe_fichier_id'] ?? '').toString(),
      publieLe: publie is String ? DateTime.tryParse(publie) : null,
    );
  }

  Map<String, dynamic> versJson() => {
        'id': id,
        'titre': titre,
        'lien': lien,
        'etablissement': etablissement,
        'type': type,
        'statut': statut,
        'signataire': signataire,
        'visibilite': visibilite,
        'contenu': contenu,
        'ref': ref,
        'vues': vues,
        'mime': mime,
        'nom_fichier': nomFichier,
        'annexe_nom': annexeNom,
        'note': note,
        'fichier_id': fichierId,
        'annexe_fichier_id': annexeFichierId,
        'publie_le': publieLe?.toIso8601String(),
      };
}

/// Les 6 types exacts de la maquette, dans l'ordre.
const typesDocument = [
  'Rapport',
  'Règlement',
  'Budget',
  'Procès verbal',
  'Courrier',
  'Autre',
];

/// Les 4 signataires de la maquette, dans l'ordre.
const signatairesDocument = [
  'Secrétaire général',
  'Président',
  'Trésorier',
  'Secrétaire adjoint',
];

/// Couleur du point et du badge de chaque type, reprise de la
/// maquette, Tailwind ambre, indigo, émeraude, bleu ciel,
/// violet, ardoise. Le point reprend la couleur forte, le
/// badge un fond clair et un texte foncé de la même famille.
const couleursTypeDocument = {
  'Rapport': (0xFFF59E0B, 0xFFFFFBEB, 0xFF92400E),
  'Règlement': (0xFF6366F1, 0xFFEEF2FF, 0xFF3730A3),
  'Budget': (0xFF10B981, 0xFFECFDF5, 0xFF065F46),
  'Procès verbal': (0xFF0EA5E9, 0xFFF0F9FF, 0xFF075985),
  'Courrier': (0xFF8B5CF6, 0xFFF5F3FF, 0xFF5B21B6),
  'Autre': (0xFF64748B, 0xFFF1F5F9, 0xFF334155),
};

/// Un bloc du contenu rédigé, découpé depuis les marqueurs :
/// `## ` pour un titre de section, `- ` pour une puce,
/// `> DÉCISION ADOPTÉE : ` pour l'encadré de décision, le
/// reste en paragraphes. Mêmes règles côté serveur.
class BlocContenuDocument {
  const BlocContenuDocument({required this.kind, required this.texte});
  final String kind;
  final String texte;
}

/// Découpe le contenu rédigé en blocs rendus. Les lignes
/// vides sont ignorées, jamais rendues.
List<BlocContenuDocument> decouperContenuDocument(String contenu) {
  const prefixeDecision = '> DÉCISION ADOPTÉE :';
  final blocs = <BlocContenuDocument>[];
  for (final brute in contenu.split('\n')) {
    final ligne = brute.trim();
    if (ligne.isEmpty) continue;
    if (ligne.startsWith('## ')) {
      blocs.add(
        BlocContenuDocument(kind: 'h2', texte: ligne.substring(3).trim()),
      );
    } else if (ligne.startsWith('- ')) {
      blocs.add(
        BlocContenuDocument(kind: 'puce', texte: ligne.substring(2).trim()),
      );
    } else if (ligne.startsWith(prefixeDecision)) {
      blocs.add(
        BlocContenuDocument(
          kind: 'decision',
          texte: ligne.substring(prefixeDecision.length).trim(),
        ),
      );
    } else if (ligne.startsWith('> ')) {
      blocs.add(
        BlocContenuDocument(kind: 'decision', texte: ligne.substring(2).trim()),
      );
    } else {
      blocs.add(BlocContenuDocument(kind: 'paragraphe', texte: ligne));
    }
  }
  return blocs;
}

/// Un segment de texte riche dans une ligne : gras avec
/// **...**, italique avec _..._. Mêmes marqueurs côté serveur.
class SegmentRiche {
  const SegmentRiche({
    required this.texte,
    this.gras = false,
    this.italique = false,
  });
  final String texte;
  final bool gras;
  final bool italique;
}

/// Découpe une ligne en segments gras et italiques.
List<SegmentRiche> decouperRiche(String ligne) {
  final segments = <SegmentRiche>[];
  final motif = RegExp(r'(\*\*[^*]+\*\*|_[^_]+_)');
  var dernier = 0;
  for (final m in motif.allMatches(ligne)) {
    if (m.start > dernier) {
      segments.add(
        SegmentRiche(texte: ligne.substring(dernier, m.start)),
      );
    }
    final brut = m.group(0)!;
    if (brut.startsWith('**')) {
      segments.add(SegmentRiche(texte: brut.substring(2, brut.length - 2), gras: true));
    } else {
      segments.add(
        SegmentRiche(texte: brut.substring(1, brut.length - 1), italique: true),
      );
    }
    dernier = m.end;
  }
  if (dernier < ligne.length) {
    segments.add(SegmentRiche(texte: ligne.substring(dernier)));
  }
  return segments.where((s) => s.texte.isNotEmpty).toList();
}

/// Modèle neutre par type : titres de section et lignes vides
/// seulement, sans chiffres, sans dates, sans noms. Les
/// modèles de la maquette contiennent des montants et des
/// dates inventés, ils ne sont pas recopiés.
String modeleDocument(String type) {
  switch (type) {
    case 'Rapport':
      return '## Période couverte et résumé\n\n## Réalisations\n\n## Difficultés et recommandations\n\n> DÉCISION ADOPTÉE :\n';
    case 'Procès verbal':
      return '## Date et lieu de séance\n\n## Ordre du jour\n\n> DÉCISION ADOPTÉE :\n\n## Actions à suivre et responsables\n';
    case 'Budget':
      return '## Exercice concerné\n\n## Recettes\n\n## Dépenses et solde prévisionnel\n';
    case 'Règlement':
      return '## Objet du règlement\n\n## Article 1, champ d\u2019application\n\n## Article 2, délibérations et quorum\n\n> DÉCISION ADOPTÉE :\n';
    case 'Courrier':
      return '## Objet\n\n';
    default:
      return '## Note\n\n';
  }
}

/// Une inscription à un camp ou une retraite, /moi/inscriptions.
/// Le badge n'existe que si le pass est visible, jamais avant
/// le paiement complet quand le camp est payant.
class InscriptionBadge {
  const InscriptionBadge({
    required this.evenementId,
    required this.nom,
    this.lieu = '',
    this.codePass = '',
    this.estKairos = false,
    this.passVisible = false,
    this.dateDebut,
    this.dateFin,
    this.tarifFcfa = 0,
    this.montantPaye = 0,
    this.versementEnAttenteReference = '',
    this.versementEnAttenteMontant = 0,
    this.versementEnAttenteNumero = 0,
    this.badgeId = '',
    this.age,
    this.niveauEtude = '',
    this.structureAppartenance = '',
  });
  final String evenementId;
  final String nom;
  final String lieu;
  final String codePass;
  final bool estKairos;
  final bool passVisible;
  final DateTime? dateDebut;

  /// Badge premium KAIROS 2027, lot 6, 5 déc. 2026 : la date de
  /// fin vient de /moi/inscriptions (e.date_fin), le badge
  /// montre la plage, 22 au 28 août 2027, jamais la seule date
  /// de début quand la fin est connue.
  final DateTime? dateFin;

  /// Progression des versements pour les camps payants, T20 :
  /// tarif, montant payé, versement en attente, pour payer le
  /// reste depuis la page du camp.
  final int tarifFcfa;
  final int montantPaye;
  final String versementEnAttenteReference;
  final int versementEnAttenteMontant;
  final int versementEnAttenteNumero;

  /// Badge KAIROS 2027, correction de suivi 27 nov. 2026 :
  /// identifiant KP-année-numéros et mentions du modèle
  /// officiel. Le médical ne sort jamais ici.
  final String badgeId;
  final int? age;
  final String niveauEtude;
  final String structureAppartenance;

  factory InscriptionBadge.depuisJson(Map<String, dynamic> j) =>
      InscriptionBadge(
        evenementId: (j['evenement_id'] ?? '').toString(),
        nom: (j['nom'] ?? '').toString(),
        lieu: (j['lieu'] ?? '').toString(),
        codePass: (j['code_pass'] ?? '').toString(),
        estKairos: j['est_kairos'] == true,
        passVisible: j['pass_visible'] == true,
        dateDebut: DateTime.tryParse((j['date_debut'] ?? '').toString()),
        dateFin: DateTime.tryParse((j['date_fin'] ?? '').toString()),
        tarifFcfa: (j['tarif_fcfa'] as num?)?.toInt() ?? 0,
        montantPaye: (j['montant_paye'] as num?)?.toInt() ?? 0,
        versementEnAttenteReference:
            (j['versement_en_attente_reference'] ?? '').toString(),
        versementEnAttenteMontant:
            (j['versement_en_attente_montant'] as num?)?.toInt() ?? 0,
        versementEnAttenteNumero:
            (j['versement_en_attente_numero'] as num?)?.toInt() ?? 0,
        badgeId: (j['badge_id'] ?? '').toString(),
        age: (j['age'] as num?)?.toInt(),
        niveauEtude: (j['niveau_etude'] ?? '').toString(),
        structureAppartenance:
            (j['structure_appartenance'] ?? '').toString(),
      );

  /// Donnée du QR : le code du pass, sinon matricule et camp.
  String qrData(String matricule) =>
      codePass.isNotEmpty ? codePass : 'PASS:$matricule:$evenementId';
}

/// Un membre du Bureau, GET /bureau, ordre du serveur.
class MembreBureau {
  const MembreBureau({
    required this.nom,
    required this.fonction,
    this.etablissement = '',
    this.contact = '',
  });
  final String nom;
  final String fonction;
  final String etablissement;
  final String contact;

  factory MembreBureau.depuisJson(Map<String, dynamic> j) => MembreBureau(
        nom: (j['nom'] ?? '').toString(),
        fonction: (j['fonction'] ?? '').toString(),
        etablissement: (j['etablissement'] ?? '').toString(),
        contact: (j['contact'] ?? '').toString(),
      );
}

/// Un enfant lié au compte du parent, /moi/enfants et
/// /moi/liens-parent-enfant.
class EnfantLie {
  const EnfantLie({
    required this.id,
    required this.nom,
    required this.matricule,
    required this.statut,
  });
  final String id;
  final String nom;
  final String matricule;
  final String statut;

  factory EnfantLie.depuisEnfants(Map<String, dynamic> j) => EnfantLie(
        id: (j['id'] ?? '').toString(),
        nom: (j['nom_complet'] ?? '').toString(),
        matricule: (j['matricule'] ?? '').toString(),
        statut: 'valide',
      );

  factory EnfantLie.depuisLien(Map<String, dynamic> j) => EnfantLie(
        id: (j['id'] ?? '').toString(),
        nom: (j['enfant_nom'] ?? '').toString(),
        matricule: (j['enfant_matricule'] ?? '').toString(),
        statut: (j['statut'] ?? '').toString(),
      );
}

/// Abonnement Plateforme, carte 83 : 100 000 FCFA par an, pour
/// les établissements. Seul abonnement existant.
class AbonnementEtat {
  const AbonnementEtat({
    required this.statut,
    this.dateDebut,
    this.dateFin,
  });
  final String statut;
  final DateTime? dateDebut;
  final DateTime? dateFin;

  static const montantAnnuel = 100000;

  bool get estActif =>
      statut == 'Actif' && dateFin != null && dateFin!.isAfter(DateTime.now());

  int get joursRestants =>
      dateFin == null ? 0 : dateFin!.difference(DateTime.now()).inDays;

  factory AbonnementEtat.depuisJson(Map<String, dynamic> j) =>
      AbonnementEtat(
        statut: (j['statut'] ?? 'Aucun').toString(),
        dateDebut: DateTime.tryParse((j['date_debut'] ?? '').toString()),
        dateFin: DateTime.tryParse((j['date_fin'] ?? '').toString()),
      );

  factory AbonnementEtat.aucun() => const AbonnementEtat(statut: 'Aucun');
}

/// Une demande de prière à envoyer, texte seul.
typedef TexteDemande = String;

/// Membre minimal pour le badge de camp, nom et matricule.
({String nom, String matricule}) identiteBadge(Member m) =>
    (nom: m.name, matricule: m.matricule);
