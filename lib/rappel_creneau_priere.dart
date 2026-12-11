// Rappel de créneau de prière, maquette validée par Axel le
// 11 déc. 2026 : notification 15 minutes avant le créneau du
// membre dans la chaîne de prière 24 h, et invitation quand
// un créneau n'est pas pris. Un seul interrupteur active ou
// coupe les deux rappels. Choix d'Axel : 15 minutes avant,
// et oui pour le créneau libre.
//
// État individuel en local seulement, dans SharedPreferences :
// l'interrupteur et le dernier instantané connu de la chaîne
// (mes heures, heures libres). Aucune écriture en base lors
// d'une lecture, le serveur reste la source de vérité pour
// les créneaux. La chaîne est publique, distincte des sujets
// de prière privés par e-mail, qui ne sont pas touchés.
//
// Limite honnête : le rappel est programmé sur l'appareil à
// partir du dernier instantané connu, à l'ouverture de
// l'application et à chaque passage sur la chaîne. Si un
// créneau libre est pris entre temps par un autre membre,
// l'invitation peut arriver pour un créneau déjà pris. Le
// prochain passage sur la chaîne corrige la programmation.
import 'package:shared_preferences/shared_preferences.dart';

/// Délai choisi par Axel : 15 minutes avant le créneau.
const delaiRappelCreneau = Duration(minutes: 15);

const cleRappelCreneauActif = 'rappel_creneau_priere_actif';
const cleRappelCreneauMesHeures = 'rappel_creneau_priere_mes_heures';
const cleRappelCreneauHeuresLibres = 'rappel_creneau_priere_heures_libres';

/// Un rappel à programmer : l'heure du créneau, son début,
/// le moment de la notification, et si c'est l'invitation
/// pour un créneau libre plutôt que mon propre créneau.
class RappelCreneau {
  const RappelCreneau({
    required this.heure,
    required this.debut,
    required this.quand,
    required this.libre,
  });
  final int heure;
  final DateTime debut;
  final DateTime quand;
  final bool libre;
}

/// Prochain début d'un créneau d'heure [heure] dont le rappel,
/// 15 minutes avant, est encore à venir. La chaîne couvre
/// chaque jour, donc un rappel déjà passé vise le lendemain.
DateTime prochainDebutCreneau(int heure, DateTime maintenant) {
  var debut =
      DateTime(maintenant.year, maintenant.month, maintenant.day, heure);
  if (!debut.subtract(delaiRappelCreneau).isAfter(maintenant)) {
    debut = debut.add(const Duration(days: 1));
  }
  return debut;
}

/// Rappels à programmer, fonction pure testée dans
/// test/rappel_creneau_priere_test.dart. Coupé, aucun rappel.
/// Activé : un rappel par heure du membre, et une seule
/// invitation, pour le prochain créneau libre, comme la
/// maquette, jamais une invitation par heure libre.
List<RappelCreneau> calculerRappelsCreneau({
  required List<int> mesHeures,
  required List<int> heuresLibres,
  required DateTime maintenant,
  required bool actif,
}) {
  if (!actif) return const [];
  final rappels = <RappelCreneau>[
    for (final heure in mesHeures.toSet())
      if (heure >= 0 && heure < 24)
        RappelCreneau(
          heure: heure,
          debut: prochainDebutCreneau(heure, maintenant),
          quand: prochainDebutCreneau(heure, maintenant)
              .subtract(delaiRappelCreneau),
          libre: false,
        ),
  ];
  RappelCreneau? invitation;
  for (final heure in heuresLibres.toSet()) {
    if (heure < 0 || heure >= 24 || mesHeures.contains(heure)) continue;
    final debut = prochainDebutCreneau(heure, maintenant);
    final candidat = RappelCreneau(
      heure: heure,
      debut: debut,
      quand: debut.subtract(delaiRappelCreneau),
      libre: true,
    );
    if (invitation == null || candidat.quand.isBefore(invitation.quand)) {
      invitation = candidat;
    }
  }
  if (invitation != null) rappels.add(invitation);
  rappels.sort((a, b) => a.quand.compareTo(b.quand));
  return rappels;
}

/// « 05 h 00 », forme de la maquette.
String heureRappelTexte(int heure) =>
    '${heure.toString().padLeft(2, '0')} h 00';

/// « 08 h 00 à 09 h 00 », forme de la maquette.
String plageRappelTexte(int heure) =>
    '${heureRappelTexte(heure)} à ${heureRappelTexte((heure + 1) % 24)}';

/// Titre exact de la maquette, traduit en anglais.
String titreRappelCreneau(RappelCreneau rappel, String lang) {
  if (lang == 'en') {
    return rappel.libre
        ? 'A slot is waiting for an intercessor'
        : 'Your prayer slot is coming up';
  }
  return rappel.libre
      ? 'Un créneau attend un intercesseur'
      : 'Ton créneau de prière approche';
}

/// Corps exact de la maquette, traduit en anglais. « demain »
/// seulement quand le créneau commence le lendemain du jour
/// où la notification arrive, comme la maquette.
String corpsRappelCreneau(RappelCreneau rappel, String lang) {
  final demain = rappel.debut.day != rappel.quand.day ||
      rappel.debut.month != rappel.quand.month ||
      rappel.debut.year != rappel.quand.year;
  if (lang == 'en') {
    if (rappel.libre) {
      final plage = plageRappelTexte(rappel.heure).replaceAll(' à ', ' to ');
      return 'The $plage slot${demain ? ' tomorrow' : ''} is not taken yet. '
          'You can take it if you are available.';
    }
    return 'Your prayer slot starts at ${heureRappelTexte(rappel.heure)}, '
        'in 15 minutes. Prepare your heart to take over.';
  }
  if (rappel.libre) {
    return 'Le créneau de ${plageRappelTexte(rappel.heure)}'
        '${demain ? ', demain,' : ''} n’est pas encore pris. '
        'Tu peux le prendre si tu es disponible.';
  }
  return 'Ton créneau de prière commence à ${heureRappelTexte(rappel.heure)}, '
      'dans 15 minutes. Prépare ton cœur à prendre le relais.';
}

/// Interrupteur gardé sur l'appareil, activé par défaut comme
/// la maquette.
Future<bool> rappelCreneauActif() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(cleRappelCreneauActif) ?? true;
  } catch (_) {
    return true;
  }
}

Future<void> definirRappelCreneauActif(bool actif) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(cleRappelCreneauActif, actif);
  } catch (_) {
    // Sans stockage local, le réglage vaut pour la session.
  }
}

/// Dernier instantané connu de la chaîne, pour reprogrammer
/// à l'ouverture sans relire le serveur.
Future<void> garderInstantaneChaine({
  required List<int> mesHeures,
  required List<int> heuresLibres,
}) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setStringList(
      cleRappelCreneauMesHeures,
      [for (final h in mesHeures) '$h'],
    );
    await prefs.setStringList(
      cleRappelCreneauHeuresLibres,
      [for (final h in heuresLibres) '$h'],
    );
  } catch (_) {}
}

Future<({List<int> mesHeures, List<int> heuresLibres})?>
    instantaneChaine() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    final mes = prefs.getStringList(cleRappelCreneauMesHeures);
    final libres = prefs.getStringList(cleRappelCreneauHeuresLibres);
    if (mes == null || libres == null) return null;
    List<int> lire(List<String> valeurs) => [
          for (final v in valeurs)
            if (int.tryParse(v) != null) int.parse(v),
        ];
    return (mesHeures: lire(mes), heuresLibres: lire(libres));
  } catch (_) {
    return null;
  }
}
