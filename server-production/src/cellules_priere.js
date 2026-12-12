// Isolation par cellule de prière, lot E, 11 déc. 2026,
// maquette isolation-par-cellule-maquette validée.
//
// Chaque établissement est une cellule de prière, avec un
// lieu. Le visiteur Découvrir ne voit aucune donnée interne
// de cellule. Le membre voit sa cellule. Le responsable,
// admin_etablissement, gère sa cellule seulement. Le Bureau
// national, admin_general, voit toutes les cellules, en vue
// consolidée. Un membre d'une cellule B qui visite la
// cellule A est marqué présent visiteur, jour et heure,
// droits inchangés, cotisation et encadrement restent en B.
// Jamais de transfert automatique au scan.
//
// Ce module ne contient que des aides pures, sans accès
// base, testées sans serveur, comme src/roles_acces.js.

export const STATUTS_CELLULE = Object.freeze([
  'actif',
  'en_attente_activation',
  'suspendu',
  'archive',
]);

/// Statut par défaut des établissements existants, actif.
/// Une valeur absente ou inconnue, ancienne ligne ou ancien
/// client, vaut actif, jamais un blocage inventé.
export function statutCellule(statut) {
  return STATUTS_CELLULE.includes(statut) ? statut : 'actif';
}

export function cellulePublique(statut) {
  return statutCellule(statut) === 'actif';
}

/// Gestion locale ouverte seulement quand la cellule est
/// active. Suspendue ou archivée, la lecture reste, les
/// écritures locales sont refusées, le Bureau tranche.
export function celluleGereable(statut) {
  return statutCellule(statut) === 'actif';
}

/// Transitions de statut décidées par le Bureau national.
/// L'activation passe par le code, jamais par cette route.
export function transitionStatutCellule(de, vers) {
  const d = statutCellule(de);
  if (vers === 'suspendu') return d === 'actif';
  if (vers === 'actif') return d === 'suspendu';
  if (vers === 'archive') return d === 'actif' || d === 'suspendu';
  return false;
}

/// Périmètre interne d'un appelant, null veut dire toutes
/// les cellules, Bureau national seulement. Le visiteur
/// n'a aucun périmètre interne, undefined. Le membre et
/// l'accueil portent la cellule de leur fiche membre, le
/// responsable celle qu'il administre.
export function perimetreCellule({ role, eid, membreEtablissementId } = {}) {
  if (role === 'admin_general') return null;
  if (role === 'admin_etablissement') return eid ?? undefined;
  if (role === 'membre' || role === 'accueil') {
    return membreEtablissementId ?? undefined;
  }
  return undefined;
}

export function peutVoirCelluleInterne(appelant, etablissementId) {
  const perimetre = perimetreCellule(appelant);
  if (perimetre === null) return true;
  if (perimetre === undefined || etablissementId == null) return false;
  return perimetre === etablissementId;
}

/// Gestion locale : le Bureau partout, le responsable dans
/// sa cellule seulement, jamais un membre ordinaire.
export function peutGererCellule({ role, eid } = {}, etablissementId) {
  if (role === 'admin_general') return true;
  if (role !== 'admin_etablissement') return false;
  return eid != null && eid === etablissementId;
}

/// Présence visiteur : le membre vient d'une autre cellule
/// que la cellule hôte. Sans cellule d'origine ou sans
/// cellule hôte, camp communautaire, pas de visiteur.
export function estPresenceVisiteur(membreEtablissementId, hoteEtablissementId) {
  return membreEtablissementId != null &&
    hoteEtablissementId != null &&
    membreEtablissementId !== hoteEtablissementId;
}

/// Marquer une présence, lot E : le responsable de la
/// cellule hôte marque ses membres et les visiteurs d'une
/// autre cellule, présence seulement. Pour un camp
/// communautaire, sans cellule hôte, il marque ses membres
/// et les membres sans cellule, comme avant. Une activité
/// d'une autre cellule lui reste fermée.
export function peutMarquerPresenceCellule({ role, eid } = {}, membreEtablissementId, activite) {
  if (role === 'admin_general') return true;
  if (role !== 'admin_etablissement' || eid == null) return false;
  if (activite && activite.type === 'activite_etablissement') {
    return activite.etablissement_id === eid;
  }
  if (membreEtablissementId == null) {
    return activite != null && activite.type === 'evenement';
  }
  return membreEtablissementId === eid;
}

/// Agent d'accueil du lot D, synchronisation : l'accueil
/// synchronise pour sa cellule, le responsable pour la
/// sienne, le Bureau partout. Un camp communautaire reste
/// ouvert à tout agent d'accueil.
export function peutSynchroniserPresence({ role, eid, membreEtablissementId } = {}, activite) {
  if (role === 'admin_general') return true;
  if (!activite || activite.type !== 'activite_etablissement') return true;
  const celluleAgent = role === 'admin_etablissement' ? eid : membreEtablissementId;
  return celluleAgent != null && celluleAgent === activite.etablissement_id;
}

/// Normalisation pour le doublon d'enregistrement : casse,
/// accents et espaces multiples ignorés.
export function normaliserTexteCellule(texte) {
  return String(texte ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/// Deux cellules sont un doublon quand le nom normalisé est
/// le même, ou quand nom et adresse normalisés coïncident.
/// Le nom seul suffit, il est unique en base depuis le
/// départ.
export function celluleDoublon(a, b) {
  if (!a || !b) return false;
  const nomA = normaliserTexteCellule(a.nom);
  const nomB = normaliserTexteCellule(b.nom);
  if (!nomA || nomA !== nomB) return false;
  return true;
}

const JOURS = Object.freeze([1, 2, 3, 4, 5, 6, 7]);

/// Jours et heures de prière, liste fermée de créneaux,
/// jour 1 lundi à 7 dimanche, heure HH:MM. Une liste vide
/// est acceptée à la demande, le Bureau peut la compléter
/// avant validation. Un créneau invalide refuse tout.
export function validerJoursHeuresPriere(valeur) {
  if (valeur == null) return { creneaux: [] };
  if (!Array.isArray(valeur) || valeur.length > 14) {
    return { refus: { statut: 400, message: 'Jours et heures de prière invalides.' } };
  }
  const creneaux = [];
  for (const c of valeur) {
    const jour = Number(c?.jour);
    const heure = String(c?.heure ?? '').trim();
    if (!JOURS.includes(jour) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(heure)) {
      return { refus: { statut: 400, message: 'Jours et heures de prière invalides.' } };
    }
    if (!creneaux.some((x) => x.jour === jour && x.heure === heure)) {
      creneaux.push({ jour, heure });
    }
  }
  creneaux.sort((a, b) => a.jour - b.jour || a.heure.localeCompare(b.heure));
  return { creneaux };
}

/// Demande d'enregistrement d'une cellule, par son
/// responsable : nom, lieu, adresse, contact, jours et
/// heures de prière. Tous requis sauf les créneaux.
export function validerDemandeEnregistrement(body = {}) {
  const nom = String(body.nom ?? '').trim().replace(/\s+/g, ' ');
  const lieu = String(body.lieu ?? '').trim();
  const adresse = String(body.adresse ?? '').trim();
  const contact = String(body.contact ?? '').trim();
  if (nom.length < 2 || nom.length > 120) {
    return { refus: { statut: 400, message: 'Nom de la cellule requis.' } };
  }
  if (!lieu || lieu.length > 200) {
    return { refus: { statut: 400, message: 'Lieu de la cellule requis.' } };
  }
  if (!adresse || adresse.length > 300) {
    return { refus: { statut: 400, message: 'Adresse de la cellule requise.' } };
  }
  if (!contact || contact.length > 200) {
    return { refus: { statut: 400, message: 'Contact du responsable requis.' } };
  }
  const { creneaux, refus } = validerJoursHeuresPriere(body.jours_heures_priere);
  if (refus) return { refus };
  return {
    demande: {
      nom,
      lieu,
      adresse,
      contact,
      jours_heures_priere: creneaux,
      description: String(body.description ?? '').trim().slice(0, 1000) || null,
    },
  };
}

/// Demande de transfert, par le membre ou son responsable :
/// motif requis, déménagement ou autre motif écrit, date
/// d'effet facultative, jamais dans le passé lointain.
export function validerDemandeTransfert(body = {}, aujourdHui = new Date()) {
  const motif = String(body.motif ?? '').trim();
  if (motif.length < 3 || motif.length > 500) {
    return { refus: { statut: 400, message: 'Motif du transfert requis, par exemple un déménagement.' } };
  }
  let dateEffet = null;
  if (body.date_effet != null && body.date_effet !== '') {
    const brut = String(body.date_effet).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(brut)) {
      return { refus: { statut: 400, message: 'Date d’effet invalide, format AAAA-MM-JJ.' } };
    }
    const d = new Date(`${brut}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== brut) {
      return { refus: { statut: 400, message: 'Date d’effet invalide, format AAAA-MM-JJ.' } };
    }
    const jour = aujourdHui.toISOString().slice(0, 10);
    if (brut < jour) {
      return { refus: { statut: 400, message: 'La date d’effet ne peut pas être dans le passé.' } };
    }
    dateEffet = brut;
  }
  return { demande: { motif, date_effet: dateEffet } };
}

export const STATUTS_DEMANDE_CELLULE = Object.freeze([
  'en_attente',
  'validee',
  'refusee',
]);

/// Validation Bureau national seulement, demande en
/// attente seulement. Un responsable ne valide jamais sa
/// propre demande, transfert comme enregistrement.
export function demandeCelluleTraitablePar(demande, { role } = {}) {
  if (!demande || demande.statut !== 'en_attente') return false;
  return role === 'admin_general';
}

/// Transfert validé dont la date d'effet est atteinte :
/// il s'applique, carte et rattachement suivent. Avant la
/// date, rien ne bouge.
export function transfertDu(demande, aujourdHui = new Date()) {
  if (!demande || demande.statut !== 'validee') return false;
  if (demande.applique_le) return false;
  if (!demande.date_effet) return true;
  const effet = demande.date_effet instanceof Date
    ? demande.date_effet.toISOString().slice(0, 10)
    : String(demande.date_effet).slice(0, 10);
  return effet <= aujourdHui.toISOString().slice(0, 10);
}

// Code public de la cellule, porté par le QR de
// rattachement, et code d'activation secret, montré une
// seule fois au Bureau à la validation, gardé en empreinte
// seulement. Alphabet sans caractères ambigus.
const ALPHABET_CODE = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function formaterCodeCellule(octets, prefixe = 'CP-CELL') {
  const liste = Array.from(octets ?? []);
  if (liste.length < 6) return null;
  let corps = '';
  for (let i = 0; i < 6; i++) {
    corps += ALPHABET_CODE[liste[i] % ALPHABET_CODE.length];
  }
  return `${prefixe}-${corps}`;
}

export function normaliserCodeCellule(code) {
  return String(code ?? '').trim().toUpperCase().replace(/\s+/g, '');
}

/// Charge du QR de rattachement affiché dans la cellule.
/// Le balayer crée une demande, jamais un rattachement
/// direct, la validation du Bureau reste requise.
export function chargeQrRattachement(codeCellule) {
  const code = normaliserCodeCellule(codeCellule);
  return code ? `CP-CELLULE:${code}` : null;
}

export function codeDepuisQrRattachement(texte) {
  const brut = String(texte ?? '').trim();
  const m = /^CP-CELLULE:(.+)$/i.exec(brut);
  return normaliserCodeCellule(m ? m[1] : brut);
}
