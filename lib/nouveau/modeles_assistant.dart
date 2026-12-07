// Nouvel Assistant, tranche T5, 26 nov. 2026.
// Chatbox local, sans serveur : les réponses sont écrites
// ici, avec les vraies données CP seulement. Rien d'inventé :
// ni membre, ni date, ni lieu, ni prix, ni enseignement, ni
// texte de Bible hors le verset ci-dessous, Louis Segond 1910,
// déjà validé pour la Prière du jour. Seule la demande de
// prière privée quitte le téléphone, par la route existante
// POST /prieres, qui envoie l'e-mail sans rien conserver.
//
// Chatbox intelligent, options A et B, 3 déc. 2026 : règles
// et mots-clés améliorés, en français et en anglais, fautes
// de frappe tolérées, score par sujet au lieu du premier qui
// correspond, clarification quand c'est ambigu, suite de
// conversation, et recherche dans les contenus réels déjà
// connus de la feuille : cotisation, carte, activités à
// venir, actualités, et verset par référence exacte, Louis
// Segond en français, King James en anglais, jamais de texte
// approximatif, jamais de verset inventé. Aucune route
// serveur, aucune clé, rien ne quitte le téléphone, sauf la
// demande de prière privée, comme avant.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import '../i18n.dart';

/// Verset de la réponse prière, Philippiens 4, 6 : Louis Segond 1910
/// en français, King James en anglais.
String versetPriereAssistant() => isEn
    ? '« Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. » (Philippians 4:6)'
    : '« Ne vous inquiétez de rien; mais en toute chose faites connaître '
        'vos besoins à Dieu par des prières et des supplications, avec des '
        'actions de grâces. » (Philippiens 4, 6)';

/// Un sujet fréquent, sa réponse écrite et ses mots-clés pour
/// la recherche dans une question libre.
class SujetAssistant {
  const SujetAssistant({
    required this.id,
    required this.titre,
    required this.icone,
    required this.reponse,
    this.motsCles = const [],
  });
  final String id;
  final String titre;
  final IconData icone;
  final String reponse;

  /// Mots-clés au singulier, sans accents, en français et en
  /// anglais : la question est normalisée pareil avant la
  /// comparaison. « don » seul est exclu : l'anglais « don't »
  /// le contient et répondrait Cotisations à tort.
  final List<String> motsCles;
}

/// Les six sujets de la maquette, titres et icônes repris tels
/// quels. Les réponses du prototype, elles, étaient inventées,
/// numéro de carte, dates et thème du camp, horaires, et ne
/// sont pas reprises : seules les données CP ci-dessous comptent.
final sujetsFrequentsAssistant = <SujetAssistant>[
  SujetAssistant(
    id: 'carte',
    titre: tr('Carte de membre'),
    icone: LucideIcons.idCard,
    reponse:
        tr('La carte de membre coûte 1 000 FCFA, par Wave. Elle s’affiche '
        'une fois ton paiement validé par la structure.'),
    motsCles: [
      'carte', 'membre', 'matricule', 'payer', 'paiement', 'wave',
      'card', 'member', 'membership', 'pay', 'payment',
    ],
  ),
  SujetAssistant(
    id: 'camp',
    titre: tr('Camp National Kairos'),
    icone: LucideIcons.tent,
    reponse:
        tr('À l’inscription au Camp National Kairos, ton badge est créé '
        'automatiquement, avec ton nom, ta photo si elle est renseignée, '
        'ton matricule et un QR d’accès. Les dates et le lieu du camp '
        'sont à confirmer.'),
    motsCles: ['camp', 'kairos', 'badge'],
  ),
  SujetAssistant(
    id: 'cotisations',
    titre: tr('Cotisations'),
    icone: LucideIcons.heart,
    reponse:
        tr('La cotisation du mois est de 1 000 FCFA. Elle est marquée par '
        'scan QR, sans demande préalable.'),
    motsCles: [
      'cotisation', 'donner', 'payer', 'paiement', 'regler', 'mensuel',
      'mensuelle', 'contribution', 'donation', 'pay', 'payment', 'dues',
      'monthly',
    ],
  ),
  SujetAssistant(
    id: 'priere',
    titre: tr('Demande de prière privée'),
    icone: LucideIcons.hand,
    reponse: tr('Ton sujet de prière reste privé, il est transmis à la structure '
            'par e-mail, sans affichage public. Écris-le ci-dessous.') +
        '\n\n${versetPriereAssistant()}',
    motsCles: ['priere', 'prier', 'intercession', 'prayer', 'pray'],
  ),
  SujetAssistant(
    id: 'programmes',
    titre: tr('Programmes et activités'),
    icone: LucideIcons.calendarCheck,
    reponse:
        tr('Les activités à venir, camps et retraites en cours, sont sur '
        'l’accueil, dans Activités à venir.'),
    motsCles: [
      'programme', 'activite', 'culte', 'horaire', 'evenement', 'retraite',
      'program', 'activity', 'worship', 'schedule', 'event', 'retreat',
    ],
  ),
  SujetAssistant(
    id: 'structure',
    titre: tr('Parler à la structure'),
    icone: LucideIcons.messageCircle,
    reponse:
        tr('Pour parler à la structure, écris dans la Messagerie : la '
        'discussion de la structure est en haut de la liste.'),
    motsCles: [
      'structure', 'contact', 'pasteur', 'parler', 'secretariat', 'aide',
      'bureau', 'pastor', 'talk', 'speak', 'help', 'office',
    ],
  ),
];

/// Un message de la conversation, utilisateur ou assistant.
class MessageAssistant {
  const MessageAssistant({
    required this.texte,
    required this.estUtilisateur,
    required this.creeLe,
    this.persistant = true,
    this.action,
  });
  final String texte;
  final bool estUtilisateur;
  final DateTime creeLe;

  /// Faux pour le texte de prière du membre et le titre
  /// « Parler à la structure » : affichés dans la séance,
  /// jamais gardés dans l'historique.
  final bool persistant;

  /// Action proposée sous ce message, jamais persistée :
  /// elle n'entre ni dans le JSON ni dans l'historique.
  final ActionAssistant? action;

  Map<String, dynamic> toJson() => {
        'texte': texte,
        'estUtilisateur': estUtilisateur,
        'creeLe': creeLe.toIso8601String(),
      };

  /// Nul quand l'objet est incomplet ou la date illisible :
  /// l'entrée est ignorée au chargement, sans planter.
  static MessageAssistant? fromJson(Map<String, dynamic> json) {
    final texte = json['texte'];
    final estUtilisateur = json['estUtilisateur'];
    final creeLe = json['creeLe'];
    if (texte is! String || estUtilisateur is! bool || creeLe is! String) {
      return null;
    }
    final date = DateTime.tryParse(creeLe);
    if (date == null) return null;
    return MessageAssistant(
      texte: texte,
      estUtilisateur: estUtilisateur,
      creeLe: date,
    );
  }
}

/// Cap de l'historique local : seuls les 50 derniers messages
/// persistants sont gardés.
const maxHistoriqueAssistant = 50;

/// Clé de l'historique local, suffixée par le membre quand il
/// est connu : un changement de compte ne montre jamais
/// l'historique du compte précédent. Sans identifiant, la clé
/// de base sert, sans suffixe.
String cleHistoriqueAssistant(String? membreId) {
  final id = membreId?.trim() ?? '';
  if (id.isEmpty) return 'assistant_historique_json';
  return 'assistant_historique_json_$id';
}

/// Historique en JSON : seuls les messages persistants, les
/// 50 derniers. Le texte de prière et le titre structure,
/// marqués non persistants, n'y entrent jamais.
String encoderHistoriqueAssistant(List<MessageAssistant> messages) {
  final gardes = messages.where((m) => m.persistant).toList();
  final derniers = gardes.length > maxHistoriqueAssistant
      ? gardes.sublist(gardes.length - maxHistoriqueAssistant)
      : gardes;
  return jsonEncode(derniers.map((m) => m.toJson()).toList());
}

/// Historique depuis le JSON : liste vide quand le JSON est
/// corrompu, n'est pas une liste, ou ne contient que des
/// entrées incomplètes, sans planter.
List<MessageAssistant> decoderHistoriqueAssistant(String brut) {
  try {
    final decode = jsonDecode(brut);
    if (decode is! List) return [];
    return decode
        .whereType<Map<String, dynamic>>()
        .map(MessageAssistant.fromJson)
        .whereType<MessageAssistant>()
        .toList();
  } catch (_) {
    return [];
  }
}

/// Réponse de repli, quand aucune réponse écrite ne couvre la
/// question : on ne répond jamais au hasard, on renvoie vers
/// les sujets ou vers la Messagerie.
final reponseRepliAssistant =
    tr('Je n’ai pas de réponse écrite pour cette question. Essaie un sujet '
    'fréquent, ou écris à la structure dans la Messagerie.');

String _sansAccents(String texte) {
  const remplacements = {
    'à': 'a', 'â': 'a', 'ä': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e',
    'î': 'i', 'ï': 'i', 'ô': 'o', 'ö': 'o', 'ù': 'u', 'û': 'u', 'ü': 'u',
    'ç': 'c',
  };
  final tampon = StringBuffer();
  for (final rune in texte.toLowerCase().runes) {
    final lettre = String.fromCharCode(rune);
    tampon.write(remplacements[lettre] ?? lettre);
  }
  return tampon.toString();
}

/// Mois en français, même liste que la carte cotisation de
/// l'accueil et que la bulle de rappel de la feuille.
const _moisAssistant = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/// Distance d'édition, Damerau-Levenshtein : une faute de
/// frappe vaut 1, une transposition de deux lettres aussi.
/// Au-delà de 1, on ne tolère rien, pour ne pas répondre à
/// côté. Les mots sont courts, la matrice complète suffit.
int distanceEdition(String a, String b) {
  if (a == b) return 0;
  if (a.isEmpty) return b.length;
  if (b.isEmpty) return a.length;
  if ((a.length - b.length).abs() > 1) return 2;
  final m = a.length;
  final n = b.length;
  final d = List.generate(m + 1, (_) => List<int>.filled(n + 1, 0));
  for (var i = 0; i <= m; i++) {
    d[i][0] = i;
  }
  for (var j = 0; j <= n; j++) {
    d[0][j] = j;
  }
  for (var i = 1; i <= m; i++) {
    for (var j = 1; j <= n; j++) {
      final cout = a[i - 1] == b[j - 1] ? 0 : 1;
      var v = d[i - 1][j] + 1;
      if (d[i][j - 1] + 1 < v) v = d[i][j - 1] + 1;
      if (d[i - 1][j - 1] + cout < v) v = d[i - 1][j - 1] + cout;
      if (i > 1 &&
          j > 1 &&
          a[i - 1] == b[j - 2] &&
          a[i - 2] == b[j - 1] &&
          d[i - 2][j - 2] + 1 < v) {
        v = d[i - 2][j - 2] + 1;
      }
      d[i][j] = v;
    }
  }
  return d[m][n];
}

/// Singulier simple : « cotisations » devient « cotisation »,
/// « activities » devient « activity ». Les mots de trois
/// lettres ou moins ne changent pas.
String _singulier(String mot) {
  if (mot.length > 4 && mot.endsWith('ies')) {
    return '${mot.substring(0, mot.length - 3)}y';
  }
  if (mot.length > 3 && mot.endsWith('s') && !mot.endsWith('ss')) {
    return mot.substring(0, mot.length - 1);
  }
  return mot;
}

/// Mots d'une question, normalisés et au singulier, dans
/// l'ordre. Les chiffres sont gardés tels quels, pour la
/// référence de verset.
List<String> _motsQuestion(String question) {
  final normalisee = _sansAccents(question);
  final mots = <String>[];
  for (final brut in normalisee.split(RegExp(r'[^a-z0-9]+'))) {
    if (brut.isEmpty) continue;
    mots.add(_singulier(brut));
  }
  return mots;
}

/// Score d'un sujet pour une question libre.
class ScoreSujet {
  const ScoreSujet(this.sujet, this.score);
  final SujetAssistant sujet;
  final int score;
}

/// Sujets classés par score décroissant, vide quand aucun
/// mot-clé ne correspond. Mot exact : 2 points, une faute
/// de frappe : 1 point. Un mot ne compte qu'une fois par
/// sujet, même s'il correspond à plusieurs mots-clés.
List<ScoreSujet> scorerSujetsParTexte(String question) {
  final mots = _motsQuestion(question);
  if (mots.isEmpty) return [];
  final scores = <SujetAssistant, int>{};
  for (final sujet in sujetsFrequentsAssistant) {
    var score = 0;
    for (final mot in mots) {
      var exact = false;
      for (final cle in sujet.motsCles) {
        if (mot == cle) {
          score += 2;
          exact = true;
          break;
        }
      }
      if (exact) continue;
      for (final cle in sujet.motsCles) {
        if (mot.length >= 4 &&
            cle.length >= 4 &&
            distanceEdition(mot, cle) == 1) {
          score += 1;
          break;
        }
      }
    }
    if (score > 0) scores[sujet] = score;
  }
  final tries = scores.entries
      .map((e) => ScoreSujet(e.key, e.value))
      .toList();
  tries.sort((a, b) => b.score.compareTo(a.score));
  return tries;
}

/// Sujet unique quand il gagne nettement, sinon nul : égalité
/// en tête, la feuille propose une clarification ; aucun
/// mot-clé, la feuille répond par le repli.
SujetAssistant? trouverSujetParTexte(String question) {
  final scores = scorerSujetsParTexte(question);
  if (scores.isEmpty) return null;
  if (scores.length > 1 && scores[0].score == scores[1].score) {
    return null;
  }
  return scores.first.sujet;
}

/// Vrai quand la question commence par une suite : « et »,
/// « and », « what about ». La feuille reprend alors le
/// dernier sujet répondu, si la question ne correspond à
/// aucun mot-clé.
bool estSuiteConversation(String question) {
  final normalisee = _sansAccents(question).trim();
  return normalisee.startsWith('et ') ||
      normalisee.startsWith('and ') ||
      normalisee.startsWith('what about');
}

/// Référence de verset détectée dans une question : « Jean 3,
/// 16 », « John 3:16 », « Psaume 23 ». Le verset est nul
/// quand seul le chapitre est cité : la feuille demande
/// alors le numéro du verset.
class ReferenceVersetDemandee {
  const ReferenceVersetDemandee({
    required this.livre,
    required this.nomLivre,
    required this.chapitre,
    this.verset,
    required this.langue,
  });
  final int livre;
  final String nomLivre;
  final int chapitre;
  final int? verset;
  final String langue;
}

/// Détecte une référence de verset dans une question.
/// [nomsLivres] : noms des 66 livres dans [langue], dans
/// l'ordre canonique. Le livre le plus long gagne : « 1 Jean »
/// avant « Jean ». Nul si la question ne cite pas un livre
/// suivi d'un chapitre. Jamais de devinette : sans numéro de
/// chapitre, pas de référence. Le v sépare le chapitre du
/// verset comme les deux-points : « Psaume 23v1 », « Jean
/// 3V16 », il est normalisé avant l'analyse, la référence
/// affichée garde les deux-points.
ReferenceVersetDemandee? analyserReferenceVerset(
  String question,
  List<String> nomsLivres, {
  String langue = 'fr',
}) {
  final normalisee = question.replaceAllMapped(
    RegExp(r'(\d)[vV](\d)'),
    (m) => '${m[1]}:${m[2]}',
  );
  final mots = _motsQuestion(normalisee);
  if (mots.isEmpty) return null;
  var meilleurIndex = -1;
  var meilleureLongueur = 0;
  var meilleurLivre = -1;
  for (var li = 0; li < nomsLivres.length; li++) {
    final motsLivre = _motsQuestion(nomsLivres[li]);
    if (motsLivre.isEmpty) continue;
    for (var i = 0; i + motsLivre.length <= mots.length; i++) {
      var ok = true;
      for (var j = 0; j < motsLivre.length; j++) {
        if (mots[i + j] != motsLivre[j]) {
          ok = false;
          break;
        }
      }
      if (ok && motsLivre.length > meilleureLongueur) {
        meilleureLongueur = motsLivre.length;
        meilleurIndex = i;
        meilleurLivre = li;
      }
    }
  }
  if (meilleurLivre < 0) return null;
  final nombres = <int>[];
  for (var i = meilleurIndex + meilleureLongueur;
      i < mots.length && nombres.length < 2;
      i++) {
    final n = int.tryParse(mots[i]);
    if (n != null) nombres.add(n);
  }
  if (nombres.isEmpty) return null;
  return ReferenceVersetDemandee(
    livre: meilleurLivre,
    nomLivre: nomsLivres[meilleurLivre],
    chapitre: nombres[0],
    verset: nombres.length > 1 ? nombres[1] : null,
    langue: langue,
  );
}

/// État de la carte du membre, fourni par la feuille quand
/// elle le connaît. Inconnu : la réponse reste générique,
/// jamais inventée.
enum EtatCarteAssistant { inconnu, aPayer, enAttente, validee }

/// Une activité à venir, telle que la feuille la connaît.
/// Copie légère de ActiviteAVenir, pour garder ce fichier
/// sans dépendance vers la page d'accueil.
class ActiviteConnue {
  const ActiviteConnue({
    required this.titre,
    this.evenementId,
    this.dateDebut,
    this.dateFin,
    this.lieu = '',
    this.terminee = false,
  });
  final String titre;
  final String? evenementId;
  final DateTime? dateDebut;
  final DateTime? dateFin;
  final String lieu;
  final bool terminee;
}

/// Données réelles déjà connues de la feuille, jamais
/// inventées : absentes, la réponse reste générique.
class DonneesAssistant {
  const DonneesAssistant({
    this.cotisationChargee = false,
    this.cotisationPayee = false,
    this.cotisationEnAttente = false,
    this.etatCarte = EtatCarteAssistant.inconnu,
    this.activites = const [],
    this.actualites = const [],
  });
  final bool cotisationChargee;
  final bool cotisationPayee;
  final bool cotisationEnAttente;
  final EtatCarteAssistant etatCarte;
  final List<ActiviteConnue> activites;

  /// Titres des actualités seulement, jamais leur contenu :
  /// la feuille ne connaît que les titres.
  final List<String> actualites;
}

/// Action proposée sous une réponse : ouvrir un écran, au
/// lieu de décrire où cliquer.
enum TypeActionAssistant {
  payerCotisation,
  voirActivite,
  voirCarte,
  filAide,
}

class ActionAssistant {
  const ActionAssistant({required this.type, this.evenementId});
  final TypeActionAssistant type;

  /// Identifiant de l'événement, pour voirActivite seulement.
  final String? evenementId;

  /// Libellé du bouton, déjà traduit.
  String get libelle {
    switch (type) {
      case TypeActionAssistant.payerCotisation:
        return tr('Régler ma cotisation');
      case TypeActionAssistant.voirActivite:
        return tr('Voir');
      case TypeActionAssistant.voirCarte:
        return tr('Voir ma carte');
      case TypeActionAssistant.filAide:
        return tr('Parler à la structure');
    }
  }
}

/// Réponse du chatbox pour une question libre. Un seul champ
/// est rempli à la fois : [verset] quand la question cite
/// une référence complète, [versetEnAttente] quand seul le
/// chapitre est cité, [clarification] quand plusieurs sujets
/// sont à égalité, sinon [texte] avec [sujet] et une
/// [action] facultative.
class ReponseAssistant {
  const ReponseAssistant({
    required this.texte,
    this.sujet,
    this.clarification = const [],
    this.action,
    this.verset,
    this.versetEnAttente,
  });
  final String texte;
  final SujetAssistant? sujet;
  final List<SujetAssistant> clarification;
  final ActionAssistant? action;
  final ReferenceVersetDemandee? verset;
  final ReferenceVersetDemandee? versetEnAttente;
}

/// Mois et année en cours, « Décembre 2026 », pour la
/// cotisation du mois.
String _moisCourant() {
  final maintenant = DateTime.now();
  final mois = tr(_moisAssistant[maintenant.month - 1]);
  final majuscule = mois[0].toUpperCase() + mois.substring(1);
  return '$majuscule ${maintenant.year}';
}

String _dateActiviteConnue(DateTime d) =>
    '${d.day} ${tr(_moisAssistant[d.month - 1])} ${d.year}';

bool _memeJour(DateTime a, DateTime b) =>
    a.year == b.year && a.month == b.month && a.day == b.day;

/// Dates d'une activité : « 22 au 28 août 2027 », une seule
/// date sinon, « dates à confirmer » sans date serveur.
String _datesActiviteConnue(ActiviteConnue a) {
  final debut = a.dateDebut;
  if (debut == null) return tr('dates à confirmer');
  final fin = a.dateFin;
  if (fin == null || _memeJour(debut, fin)) return _dateActiviteConnue(debut);
  if (debut.year == fin.year && debut.month == fin.month) {
    return '${debut.day} au ${fin.day} '
        '${tr(_moisAssistant[debut.month - 1])} ${debut.year}';
  }
  return '${_dateActiviteConnue(debut)} – ${_dateActiviteConnue(fin)}';
}

/// Ligne d'une activité : « • KAIROS 2027, 22 au 28 août
/// 2027, Bonoua ».
String ligneActiviteConnue(ActiviteConnue a) {
  final lieu = a.lieu.trim();
  return '• ${a.titre}, ${_datesActiviteConnue(a)}'
      '${lieu.isEmpty ? '' : ', $lieu'}';
}

bool _estCamp(String titre) {
  final normalise = _sansAccents(titre);
  return normalise.contains('kairos') || normalise.contains('camp');
}

/// Réponse d'un sujet, avec les données réelles quand elles
/// existent, sinon la réponse écrite du sujet. Jamais de
/// donnée inventée : sans donnée, la réponse reste générique.
ReponseAssistant reponseSujet(SujetAssistant sujet, DonneesAssistant donnees) {
  switch (sujet.id) {
    case 'cotisations':
      if (!donnees.cotisationChargee) {
        return ReponseAssistant(texte: sujet.reponse, sujet: sujet);
      }
      final mois = _moisCourant();
      if (donnees.cotisationPayee) {
        return ReponseAssistant(
          texte: '${tr('Ta cotisation de')} $mois '
              '${tr('est réglée, merci.')}',
          sujet: sujet,
        );
      }
      if (donnees.cotisationEnAttente) {
        return ReponseAssistant(
          texte: '${tr('Ta cotisation de')} $mois '
              '${tr('est en attente de validation par la structure.')}',
          sujet: sujet,
        );
      }
      return ReponseAssistant(
        texte: '${tr('Ta cotisation de')} $mois : 1 000 FCFA. '
            '${tr('Elle est marquée par scan QR, sans demande préalable.')}',
        sujet: sujet,
        action: const ActionAssistant(
          type: TypeActionAssistant.payerCotisation,
        ),
      );
    case 'carte':
      switch (donnees.etatCarte) {
        case EtatCarteAssistant.validee:
          return ReponseAssistant(
            texte: tr('Ta carte est payée et validée.'),
            sujet: sujet,
            action: const ActionAssistant(
              type: TypeActionAssistant.voirCarte,
            ),
          );
        case EtatCarteAssistant.enAttente:
          return ReponseAssistant(
            texte: tr(
              'Ton paiement est en attente de validation par la structure.',
            ),
            sujet: sujet,
          );
        case EtatCarteAssistant.aPayer:
        case EtatCarteAssistant.inconnu:
          return ReponseAssistant(texte: sujet.reponse, sujet: sujet);
      }
    case 'camp':
      final camps = donnees.activites
          .where((a) => !a.terminee && _estCamp(a.titre))
          .toList();
      if (camps.isEmpty) {
        return ReponseAssistant(texte: sujet.reponse, sujet: sujet);
      }
      final camp = camps.first;
      return ReponseAssistant(
        texte: '${tr('D’après tes Activités à venir :')}\n'
            '${ligneActiviteConnue(camp)}\n'
            '${tr('Ton badge est créé automatiquement à l’inscription, '
            'avec ton nom, ta photo si elle est renseignée, ton matricule '
            'et un QR d’accès.')}',
        sujet: sujet,
        action: camp.evenementId == null
            ? null
            : ActionAssistant(
                type: TypeActionAssistant.voirActivite,
                evenementId: camp.evenementId,
              ),
      );
    case 'programmes':
      final aVenir =
          donnees.activites.where((a) => !a.terminee).toList();
      if (aVenir.isEmpty) {
        return ReponseAssistant(texte: sujet.reponse, sujet: sujet);
      }
      final lignes =
          aVenir.take(3).map(ligneActiviteConnue).join('\n');
      return ReponseAssistant(
        texte: '${tr('D’après tes Activités à venir :')}\n$lignes',
        sujet: sujet,
        action: aVenir.length == 1 && aVenir.first.evenementId != null
            ? ActionAssistant(
                type: TypeActionAssistant.voirActivite,
                evenementId: aVenir.first.evenementId,
              )
            : null,
      );
    default:
      return ReponseAssistant(texte: sujet.reponse, sujet: sujet);
  }
}

/// Recherche dans les titres d'actualités, quand la question
/// parle des actualités. Nul quand la question n'en parle
/// pas, ou quand aucun titre ne correspond : la recherche
/// par sujet prend alors le relais.
ReponseAssistant? _reponseActualites(
  String question,
  List<String> actualites,
) {
  if (actualites.isEmpty) return null;
  final mots = _motsQuestion(question);
  const declencheurs = {'actualite', 'news', 'nouvelle', 'info'};
  if (!mots.any(declencheurs.contains)) return null;
  const ignores = {
    'les', 'des', 'une', 'pour', 'dans', 'avec', 'sur', 'est', 'qui',
    'quoi', 'ce', 'il', 'que', 'aux', 'the', 'and', 'for', 'what', 'are',
    'de', 'du', 'la', 'le', 'au', 'un', 'et', 'y', 'a',
  };
  final utiles = mots
      .where((m) =>
          m.length >= 4 && !ignores.contains(m) && !declencheurs.contains(m))
      .toList();
  final notes = <String, int>{};
  for (final titre in actualites) {
    final motsTitre = _motsQuestion(titre);
    var note = 0;
    for (final mot in utiles) {
      if (motsTitre.contains(mot)) {
        note += 2;
      } else if (motsTitre.any((t) =>
          t.length >= 4 &&
          mot.length >= 4 &&
          distanceEdition(t, mot) == 1)) {
        note += 1;
      }
    }
    if (note > 0) notes[titre] = note;
  }
  final retenus = notes.entries.toList()
    ..sort((a, b) => b.value.compareTo(a.value));
  final liste = retenus.isNotEmpty
      ? retenus.take(3).map((e) => e.key).toList()
      : (utiles.isEmpty ? actualites.take(3).toList() : <String>[]);
  if (liste.isEmpty) return null;
  return ReponseAssistant(
    texte: "${tr('D’après les actualités :')}\n"
        '${liste.map((t) => '• $t').join('\n')}',
  );
}

/// Réponse complète pour une question libre, avec les données
/// du membre. Ordre : verset par référence, actualités,
/// sujets par score, suite de conversation, repli.
/// [nomsLivresParLangue] : noms des livres par langue, dans
/// l'ordre canonique, la langue de l'application d'abord ;
/// vide, aucune détection de verset.
ReponseAssistant repondreQuestionLibre(
  String question,
  DonneesAssistant donnees, {
  SujetAssistant? sujetPrecedent,
  Map<String, List<String>> nomsLivresParLangue = const {},
}) {
  if (RegExp(r'\d').hasMatch(question)) {
    for (final entree in nomsLivresParLangue.entries) {
      final ref = analyserReferenceVerset(
        question,
        entree.value,
        langue: entree.key,
      );
      if (ref != null) {
        if (ref.verset == null) {
          return ReponseAssistant(
            texte: '${tr('Quel verset de')} ${ref.nomLivre} '
                '${ref.chapitre} ?',
            versetEnAttente: ref,
          );
        }
        return ReponseAssistant(texte: '', verset: ref);
      }
    }
  }
  final actualites = _reponseActualites(question, donnees.actualites);
  if (actualites != null) return actualites;
  final scores = scorerSujetsParTexte(question);
  if (scores.isEmpty) {
    if (sujetPrecedent != null && estSuiteConversation(question)) {
      return reponseSujet(sujetPrecedent, donnees);
    }
    return ReponseAssistant(texte: reponseRepliAssistant);
  }
  final meilleur = scores.first.score;
  final premiers = scores.where((s) => s.score == meilleur).toList();
  if (premiers.length > 1) {
    final titres = premiers.map((s) => s.sujet.titre).join(', ');
    return ReponseAssistant(
      texte: '${tr('Tu veux dire :')} $titres ?',
      clarification: premiers.map((s) => s.sujet).toList(),
    );
  }
  return reponseSujet(premiers.first.sujet, donnees);
}
