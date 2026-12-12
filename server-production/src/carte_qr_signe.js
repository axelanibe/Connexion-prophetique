// QR de carte signé, lot D, 11 déc. 2026, maquette
// scan-carte-hors-ligne validée.
//
// Signature asymétrique Ed25519, module crypto de Node, aucune
// dépendance nouvelle. La clé privée est dérivée côté serveur
// d'un secret serveur existant, CERT_SECRET de préférence,
// sinon JWT_SECRET, par HMAC-SHA256 avec séparation de domaine.
// Le secret ne quitte jamais le serveur. L'application
// d'accueil ne reçoit que la clé publique, 32 octets, et
// vérifie la signature hors ligne : une fausse carte, un
// matricule retouché ou une validité prolongée à la main
// donnent une signature invalide, rejetée sans réseau.
//
// Limite exacte : la clé dérivée vit et meurt avec le secret
// serveur. Changer CERT_SECRET, ou JWT_SECRET en repli,
// change la clé, les QR déjà émis deviennent invalides et
// chaque membre doit rouvrir sa carte en ligne pour un QR
// neuf. La révocation hors ligne dépend du cache d'accueil,
// rafraîchi à chaque passage en ligne.
//
// Format du QR, compact pour rester lisible en petit :
//   CP1.<charge utile base64url>.<signature base64url>
// Charge utile JSON : matricule, nom, établissement, validité.
// Aucune donnée sensible, jamais téléphone, e-mail, naissance
// ni groupe sanguin, comme la page /verify.
import crypto from 'node:crypto';

export const PREFIXE_QR_CARTE = 'CP1';

// Préfixe DER PKCS8 d'une clé privée Ed25519 brute de 32 octets.
const PREFIXE_PKCS8_ED25519 = Buffer.from('302e020100300506032b657004220420', 'hex');
// Préfixe DER SPKI d'une clé publique Ed25519 brute de 32 octets.
const PREFIXE_SPKI_ED25519 = Buffer.from('302a300506032b6570032100', 'hex');

function base64url(buffer) {
  return Buffer.from(buffer).toString('base64url');
}

/// Paire de clés Ed25519 dérivée du secret serveur. Même
/// secret, même clé, aucun stockage de clé à gérer.
export function clesCarteQr(secret) {
  if (!secret || String(secret).length < 32) return null;
  const graine = crypto
    .createHmac('sha256', String(secret))
    .update('connexion-prophetique:carte-qr-ed25519:v1')
    .digest();
  const privee = crypto.createPrivateKey({
    key: Buffer.concat([PREFIXE_PKCS8_ED25519, graine]),
    format: 'der',
    type: 'pkcs8',
  });
  const publiqueDer = crypto.createPublicKey(privee)
    .export({ format: 'der', type: 'spki' });
  const publique = publiqueDer.subarray(PREFIXE_SPKI_ED25519.length);
  return { privee, publique };
}

/// Clé publique en base64url, seule donnée de clé qui sort
/// du serveur, vers l'application d'accueil authentifiée.
export function clePubliqueCarteQr(secret) {
  const cles = clesCarteQr(secret);
  return cles ? base64url(cles.publique) : null;
}

/// Charge utile normalisée du QR, champs fermés, chaînes
/// bornées. La validité est une date AAAA-MM-JJ.
export function chargeUtileCarte({ matricule, nom_complet, etablissement, valide_jusqua } = {}) {
  const date = valide_jusqua instanceof Date
    ? valide_jusqua.toISOString().slice(0, 10)
    : String(valide_jusqua ?? '').slice(0, 10);
  return {
    m: String(matricule ?? '').trim().toUpperCase().slice(0, 20),
    n: String(nom_complet ?? '').trim().slice(0, 120),
    e: String(etablissement ?? '').trim().slice(0, 80),
    v: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
  };
}

/// QR signé d'une carte, ou null sans secret exploitable.
export function signerCarteQr(secret, membre) {
  const cles = clesCarteQr(secret);
  if (!cles) return null;
  const charge = chargeUtileCarte(membre);
  if (!charge.m || !charge.v) return null;
  const corps = `${PREFIXE_QR_CARTE}.${base64url(Buffer.from(JSON.stringify(charge), 'utf8'))}`;
  const signature = crypto.sign(null, Buffer.from(corps, 'utf8'), cles.privee);
  return `${corps}.${base64url(signature)}`;
}

/// Lecture et vérification d'un QR, côté serveur. Rend la
/// charge utile quand la signature est bonne, null sinon :
/// format inconnu, charge illisible, signature fausse.
export function verifierCarteQr(secret, texte) {
  const cles = clesCarteQr(secret);
  if (!cles || typeof texte !== 'string') return null;
  const parties = texte.trim().split('.');
  if (parties.length !== 3 || parties[0] !== PREFIXE_QR_CARTE) return null;
  let signature;
  let charge;
  try {
    signature = Buffer.from(parties[2], 'base64url');
    charge = JSON.parse(Buffer.from(parties[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
  if (signature.length !== 64 || !charge || typeof charge !== 'object') return null;
  const publique = crypto.createPublicKey({
    key: Buffer.concat([PREFIXE_SPKI_ED25519, cles.publique]),
    format: 'der',
    type: 'spki',
  });
  const corps = `${parties[0]}.${parties[1]}`;
  let bonne = false;
  try {
    bonne = crypto.verify(null, Buffer.from(corps, 'utf8'), publique, signature);
  } catch {
    return null;
  }
  if (!bonne) return null;
  const propre = chargeUtileCarte({
    matricule: charge.m,
    nom_complet: charge.n,
    etablissement: charge.e,
    valide_jusqua: charge.v,
  });
  return propre.m && propre.v ? propre : null;
}

/// Carte encore valide au jour donné, AAAA-MM-JJ. La validité
/// court jusqu'au jour inclus.
export function carteValideLe(charge, jour) {
  if (!charge?.v || !/^\d{4}-\d{2}-\d{2}$/.test(String(jour ?? ''))) return false;
  return charge.v >= jour;
}

/// Cotisation du mois à jour, pour le rappel doux à l'accueil,
/// jamais un blocage : un paiement confirmé du mois ou une
/// cotisation enregistrée du mois suffisent.
export function cotisationAJour({ paiementConfirmeMois, cotisationEnregistreeMois } = {}) {
  return paiementConfirmeMois === true || cotisationEnregistreeMois === true;
}

/// Ligne du cache d'accueil, champs fermés. La photo ne part
/// que si elle reste légère, le cache se télécharge sur des
/// connexions faibles. Sans photo, l'application montre les
/// initiales, comme la carte.
export const TAILLE_MAX_PHOTO_CACHE = 60 * 1024;

export function formaterMembreCacheAccueil(row, agentEtablissementId = undefined) {
  const r = row ?? {};
  // Lot E, isolation par cellule : la cotisation ne part
  // dans le cache que pour la cellule de l'agent d'accueil.
  // Un visiteur d'une autre cellule reste reconnaissable,
  // nom, photo, cellule d'origine, présence seulement, sa
  // cotisation reste dans sa cellule, null ici. Sans agent
  // précisé, ancien appel, comportement du lot D gardé.
  const memeCellule = agentEtablissementId === undefined ||
    (agentEtablissementId != null && r.etablissement_id === agentEtablissementId);
  const photo = typeof r.photo_donnees === 'string' &&
    /^data:image\/(png|jpeg|jpg);base64,/.test(r.photo_donnees) &&
    r.photo_donnees.length <= TAILLE_MAX_PHOTO_CACHE
    ? r.photo_donnees
    : null;
  return {
    matricule: String(r.matricule ?? ''),
    nom_complet: String(r.nom_complet ?? ''),
    etablissement: String(r.etablissement ?? ''),
    etablissement_id: r.etablissement_id ?? null,
    photo,
    valide_jusqua: r.valide_jusqua instanceof Date
      ? r.valide_jusqua.toISOString().slice(0, 10)
      : String(r.valide_jusqua ?? '').slice(0, 10),
    cotisation_a_jour: memeCellule ? cotisationAJour({
      paiementConfirmeMois: r.cotisation_paiement_mois === true,
      cotisationEnregistreeMois: r.cotisation_enregistree_mois === true,
    }) : null,
  };
}

/// Présence d'accueil reçue en synchronisation, validation
/// pure avant la base. L'heure de scan vient de l'appareil,
/// bornée : ni futur lointain, ni passé de plus de 30 jours,
/// une file hors ligne plus vieille se saisit à la main.
export const AGE_MAX_PRESENCE_HORS_LIGNE_JOURS = 30;

export function validerPresenceAccueil(entree, maintenant = new Date()) {
  const e = entree ?? {};
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuid.test(String(e.id_local ?? ''))) return { refus: 'id_local invalide' };
  if (!uuid.test(String(e.evenement_id ?? ''))) return { refus: 'evenement_id invalide' };
  const matricule = String(e.matricule ?? '').trim().toUpperCase();
  if (!/^CP-[A-Z]{2}-\d{4,}$/.test(matricule)) return { refus: 'matricule invalide' };
  const scanneLe = new Date(e.scanne_le ?? '');
  if (Number.isNaN(scanneLe.getTime())) return { refus: 'scanne_le invalide' };
  const ageMs = maintenant.getTime() - scanneLe.getTime();
  if (ageMs < -24 * 3600 * 1000) return { refus: 'scanne_le dans le futur' };
  if (ageMs > AGE_MAX_PRESENCE_HORS_LIGNE_JOURS * 24 * 3600 * 1000) {
    return { refus: 'scanne_le trop ancien' };
  }
  return {
    presence: {
      id_local: String(e.id_local),
      evenement_id: String(e.evenement_id),
      matricule,
      lieu: String(e.lieu ?? '').trim().slice(0, 120),
      appareil: String(e.appareil ?? '').trim().slice(0, 80),
      scanne_le: scanneLe,
    },
  };
}
