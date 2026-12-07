// Stories de 24 heures, 17 nov. 2026, décision de Muse sur
// délégation d'Axel : publication par la structure seulement
// en V1, visibles par les membres connectés, en tête de
// l'accueil. Médias sur Cloudflare R2, compartiment privé,
// jamais public. Carte 153, 22 nov. 2026 : l'application ne
// voit plus l'adresse signée R2 directe, que le navigateur
// ne peut pas lire sans CORS. Elle lit le média par la route
// /stories/:id/media de l'API, même origine, et le serveur
// récupère l'objet sur R2 côté serveur. Suppression automatique
// après 24 heures, sans conservation de traçabilité : ni le
// contenu ni la ligne ne restent, ni dans R2 ni dans la base.
// Les clés R2 se lisent uniquement depuis les variables
// d'environnement Render (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
// R2_SECRET_ACCESS_KEY, R2_BUCKET), jamais en dur, jamais dans
// le dépôt. Sans elles, les stories sont désactivées
// proprement : la liste est vide, l'envoi refuse, sans erreur
// visible côté membre.
//
// Ce module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base, comme
// src/appels.js. Les routes vivent dans server.js.

import crypto from 'node:crypto';

/// Durée de vie d'une story, décidée : 24 heures, puis
/// suppression automatique, contenu et ligne, sans trace.
export const DUREE_STORY_HEURES = 24;

/// Durée de validité d'un lien signé de lecture : 15 minutes.
/// L'application recharge la liste à chaque ouverture, les
/// liens ne sont donc jamais conservés longtemps.
export const DUREE_URL_SIGNEE_SECONDES = 900;

/// Tailles maximales acceptées : la photo est compressée côté
/// application avant l'envoi, la vidéo est envoyée telle
/// quelle, courte, avec ce plafond. L'audio est un message
/// vocal enregistré dans l'application, 60 secondes au plus
/// côté client, 10 Mo laissent une large marge.
export const TAILLE_MAX_PHOTO_OCTETS = 5 * 1024 * 1024;
export const TAILLE_MAX_VIDEO_OCTETS = 25 * 1024 * 1024;
export const TAILLE_MAX_AUDIO_OCTETS = 10 * 1024 * 1024;

/// Réponse audio de prière privée, 28 nov. 2026 : 30 secondes
/// au plus, même plafond de 10 Mo et mêmes règles de type que
/// les stories audio. La durée vient du client, comme pour les
/// pièces jointes audio de la messagerie.
export const DUREE_MAX_REPONSE_AUDIO_S = 30;

/// Verset lu à voix haute, 28 nov. 2026 : texte et référence
/// facultatifs sur la ligne de la story, sans nouvelle table.
/// La référence garde la même limite que celle des questions
/// de quiz, 80 caractères.
export const LONGUEUR_MAX_VERSET_TEXTE = 500;
export const LONGUEUR_MAX_VERSET_REFERENCE = 80;

/// Délais des appels R2, réécriture 22 nov. 2026 : un envoi ou
/// une suppression ne doit jamais bloquer une requête
/// indéfiniment. Sans réponse dans ce délai, l'appel échoue et
/// la requête répond quand même, sans laisser le membre en attente.
export const DELAI_ENVOI_R2_MS = 60 * 1000;
export const DELAI_SUPPRESSION_R2_MS = 15 * 1000;

/// Délai de lecture d'un objet R2, carte 153 : la lecture
/// passe désormais par le serveur, un R2 lent ne doit pas
/// retenir la requête indéfiniment.
export const DELAI_LECTURE_R2_MS = 30 * 1000;

export const TYPES_STORY = Object.freeze(['photo', 'video', 'audio']);

export const MIMES_PHOTO = Object.freeze(['image/jpeg', 'image/png', 'image/webp']);
export const MIMES_VIDEO = Object.freeze(['video/mp4', 'video/quicktime', 'video/webm']);
/// Audio : le conteneur webm enregistré par le navigateur ou
/// le téléphone est lu par file-type comme video/webm, le
/// conteneur est EBML dans les deux cas. On accepte donc les
/// deux étiquettes, le type déclaré reste audio.
export const MIMES_AUDIO = Object.freeze(['audio/webm', 'video/webm', 'audio/mp4', 'audio/x-m4a', 'audio/mpeg', 'audio/ogg', 'audio/wav', 'audio/x-wav', 'audio/aac']);

const EXTENSION_MIME = Object.freeze({
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/quicktime': 'mov',
  'video/webm': 'webm',
  'audio/webm': 'webm',
  'audio/mp4': 'mp4',
  'audio/x-m4a': 'm4a',
  'audio/mpeg': 'mp3',
  'audio/ogg': 'ogg',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/aac': 'aac',
});

/// Configuration R2 lue dans l'environnement, null quand une
/// valeur manque : les stories sont alors désactivées, jamais
/// en erreur. Aucune valeur par défaut, jamais de clé en dur.
export function configR2(env = process.env) {
  const accountId = env.R2_ACCOUNT_ID;
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;
  const bucket = env.R2_BUCKET;
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) return null;
  return { accountId, accessKeyId, secretAccessKey, bucket };
}

export function r2Actif(config) {
  return config != null;
}

/// Hôte de l'API compatible S3 de R2 pour ce compte.
export function hoteR2(config) {
  return `${config.accountId}.r2.cloudflarestorage.com`;
}

/// Clé d'objet dans le compartiment : un dossier, un identifiant
/// aléatoire, l'extension du type réel. Aucune donnée membre
/// dans la clé, rien qui permette de deviner le contenu.
export function cleStory(type, mime) {
  const ext = EXTENSION_MIME[mime] ?? (type === 'video' ? 'mp4' : 'jpg');
  return `stories/${crypto.randomUUID()}.${ext}`;
}

/// Clé R2 valable pour une story, réécriture 22 nov. 2026 : une
/// chaîne non vide dans le dossier stories. Une ligne sans clé
/// valable est écartée de la liste, jamais une erreur pour toute
/// la liste.
export function cleR2Valide(cle) {
  return typeof cle === 'string' && cle.startsWith('stories/') && cle.length > 'stories/'.length;
}

/// Clé d'objet d'une réponse audio de prière, 28 nov. 2026 :
/// dossier séparé sous stories, même compartiment privé, jamais
/// publique. L'extension suit le type réel, comme les stories.
export function cleReponseStoryAudio(mime) {
  const ext = EXTENSION_MIME[mime] ?? 'mp4';
  return `stories/reponses/${crypto.randomUUID()}.${ext}`;
}

/// Lecture des boîtes d'un conteneur MP4, sans décodeur : une
/// boîte est une taille sur 4 octets, un type sur 4 lettres,
/// puis son contenu. Taille 1 veut dire taille sur 8 octets,
/// taille 0 veut dire jusqu'à la fin du parent. Faux dès que
/// la structure est cassée, jamais une lecture hors limites.
function lireBoitesMp4(octets, debut, fin) {
  const boites = [];
  let p = debut;
  while (p + 8 <= fin) {
    let taille = octets.readUInt32BE(p);
    let tete = 8;
    if (taille === 1) {
      if (p + 16 > fin) return null;
      const grande = octets.readBigUInt64BE(p + 8);
      if (grande > BigInt(fin - p) || grande < 16n) return null;
      taille = Number(grande);
      tete = 16;
    } else if (taille === 0) {
      taille = fin - p;
    }
    if (taille < tete || p + taille > fin) return null;
    boites.push({ type: octets.toString('latin1', p + 4, p + 8), contenuDebut: p + tete, contenuFin: p + taille });
    p += taille;
  }
  if (p !== fin) return null;
  return boites;
}

/// Vrai quand le MP4 ne contient que des pistes sonores, 28 nov.
/// 2026, piège 415 : file-type lit comme video/mp4 tout MP4
/// dont la marque n'est pas M4A ou M4B, même un audio seul.
/// On lit donc moov, puis chaque trak, puis mdia et hdlr, et on
/// n'accepte que si chaque piste porte le type soun. Une piste
/// vidéo, une piste sans type lisible, ou un moov absent, et
/// c'est faux : la vidéo reste refusée pour un type audio.
export function mp4AudioSeul(octets) {
  if (!Buffer.isBuffer(octets) || octets.length < 8) return false;
  const haut = lireBoitesMp4(octets, 0, octets.length);
  if (!haut) return false;
  const moov = haut.find((b) => b.type === 'moov');
  if (!moov) return false;
  const dansMoov = lireBoitesMp4(octets, moov.contenuDebut, moov.contenuFin);
  if (!dansMoov) return false;
  const pistes = dansMoov.filter((b) => b.type === 'trak');
  if (pistes.length === 0) return false;
  for (const piste of pistes) {
    const dansPiste = lireBoitesMp4(octets, piste.contenuDebut, piste.contenuFin);
    if (!dansPiste) return false;
    const mdia = dansPiste.find((b) => b.type === 'mdia');
    if (!mdia) return false;
    const dansMdia = lireBoitesMp4(octets, mdia.contenuDebut, mdia.contenuFin);
    if (!dansMdia) return false;
    const hdlr = dansMdia.find((b) => b.type === 'hdlr');
    if (!hdlr) return false;
    if (hdlr.contenuFin - hdlr.contenuDebut < 12) return false;
    const typePiste = octets.toString('latin1', hdlr.contenuDebut + 8, hdlr.contenuDebut + 12);
    if (typePiste !== 'soun') return false;
  }
  return true;
}

/// Vrai quand le type réel convient pour le type déclaré.
/// Règle audio, 28 nov. 2026 : les types audio directs, ou
/// video/mp4 quand le MP4 ne contient que du son. Sans les
/// octets, un video/mp4 audio reste refusé, on ne devine pas.
function mimeAcceptePourType(type, mime, octets) {
  const { mimes } = mimesEtPlafond(type);
  if (mimes.includes(mime)) return true;
  if (type === 'audio' && mime === 'video/mp4' && mp4AudioSeul(octets)) return true;
  return false;
}

/// Date d'expiration d'une story créée maintenant : 24 heures.
export function dateExpirationStory(creeLe = new Date()) {
  return new Date(creeLe.getTime() + DUREE_STORY_HEURES * 60 * 60 * 1000);
}

/// Vrai quand la story est expirée : à supprimer, contenu et ligne.
export function storyExpiree(expireLe, maintenant = new Date()) {
  return new Date(expireLe).getTime() <= maintenant.getTime();
}

/// Mimes acceptés et plafond de taille pour un type de story.
function mimesEtPlafond(type) {
  if (type === 'photo') return { mimes: MIMES_PHOTO, max: TAILLE_MAX_PHOTO_OCTETS };
  if (type === 'audio') return { mimes: MIMES_AUDIO, max: TAILLE_MAX_AUDIO_OCTETS };
  return { mimes: MIMES_VIDEO, max: TAILLE_MAX_VIDEO_OCTETS };
}

/// Refus de publication, null quand tout est bon. Le type réel
/// est vérifié par l'appelant dans les octets, jamais d'après
/// le nom ou l'en-tête envoyé : ici, seulement la cohérence
/// entre le type déclaré, le type réel et la taille. Pour un
/// audio en video/mp4, les octets tranchent, voir mp4AudioSeul.
export function validerPublication({ type, mime, tailleOctets, octets }) {
  if (!TYPES_STORY.includes(type)) return { statut: 400, message: 'Type de story invalide.' };
  const { max } = mimesEtPlafond(type);
  if (!mimeAcceptePourType(type, mime, octets)) return { statut: 415, message: 'Type de média non autorisé.' };
  if (!Number.isInteger(tailleOctets) || tailleOctets <= 0 || tailleOctets > max) {
    return { statut: 413, message: 'Média trop volumineux.' };
  }
  return null;
}

/// Refus d'une réponse audio de prière, null quand tout est
/// bon, 28 nov. 2026 : 30 secondes au plus, 10 Mo au plus,
/// mêmes règles de type que les stories audio, piège 415
/// compris. La durée vient du client, comme pour les pièces
/// jointes audio de la messagerie.
export function validerReponseAudio({ mime, tailleOctets, dureeS, octets }) {
  if (!Number.isInteger(dureeS) || dureeS < 1 || dureeS > DUREE_MAX_REPONSE_AUDIO_S) {
    return { statut: 400, message: 'Durée de la réponse audio invalide, 30 secondes au plus.' };
  }
  if (!mimeAcceptePourType('audio', mime, octets)) return { statut: 415, message: 'Type de média non autorisé.' };
  if (!Number.isInteger(tailleOctets) || tailleOctets <= 0 || tailleOctets > TAILLE_MAX_AUDIO_OCTETS) {
    return { statut: 413, message: 'Média trop volumineux.' };
  }
  return null;
}

/// Refus de verset sur une story, null quand tout est bon,
/// 28 nov. 2026 : texte et référence facultatifs, limites de
/// longueur seulement, jamais de texte inventé côté serveur.
export function validerVersetStory({ versetTexte, versetReference }) {
  if (versetTexte != null && (typeof versetTexte !== 'string' || versetTexte.length > LONGUEUR_MAX_VERSET_TEXTE)) {
    return { statut: 400, message: 'Texte du verset trop long.' };
  }
  if (versetReference != null && (typeof versetReference !== 'string' || versetReference.length > LONGUEUR_MAX_VERSET_REFERENCE)) {
    return { statut: 400, message: 'Référence du verset trop longue.' };
  }
  return null;
}

/// Refus d'enregistrement, null quand le dossier est bon.
/// Vérifie le dossier complet avant l'envoi R2 et l'INSERT,
/// réécriture 22 nov. 2026, expert : champs obligatoires
/// présents, types corrects, valeurs cohérentes. Une story
/// invalide est refusée à la publication avec un message clair,
/// jamais acceptée puis subie par tous les clients.
export function validerEnregistrementStory({ type, cle, mime, tailleOctets, etablissementId, expireLe, versetTexte, versetReference, versetIntegre, octets }) {
  if (!TYPES_STORY.includes(type)) return { statut: 400, message: 'Type de story invalide.' };
  if (!cleR2Valide(cle)) return { statut: 400, message: 'Clé de média invalide.' };
  const { max } = mimesEtPlafond(type);
  if (!mimeAcceptePourType(type, mime, octets)) return { statut: 415, message: 'Type de média non autorisé.' };
  if (!Number.isInteger(tailleOctets) || tailleOctets <= 0 || tailleOctets > max) {
    return { statut: 413, message: 'Média trop volumineux.' };
  }
  const refusVerset = validerVersetStory({ versetTexte, versetReference });
  if (refusVerset) return refusVerset;
  if (versetIntegre != null && typeof versetIntegre !== 'boolean') return { statut: 400, message: 'Marqueur verset intégré invalide.' };
  if (etablissementId != null && typeof etablissementId !== 'string') {
    return { statut: 400, message: 'Établissement invalide.' };
  }
  if (!(expireLe instanceof Date) || Number.isNaN(expireLe.getTime()) || expireLe.getTime() <= Date.now()) {
    return { statut: 400, message: 'Expiration de story invalide.' };
  }
  return null;
}

/// Trouve un doublon récent, réécriture 22 nov. 2026 : une
/// publication identique (même auteur, même type, même format,
/// même taille) enregistrée il y a moins de 60 secondes est un
/// double envoi, pas une nouvelle story. Renvoie la story
/// existante, sinon null. Sans auteur, pas de dédoublonnage.
export function trouverDoublonRecent(candidat, recents, { fenetreSecondes = 60, maintenant = new Date() } = {}) {
  if (!candidat || candidat.auteurId == null) return null;
  const limite = maintenant.getTime() - fenetreSecondes * 1000;
  for (const ligne of recents) {
    if (ligne.auteur_id !== candidat.auteurId) continue;
    if (ligne.type !== candidat.type) continue;
    if (ligne.type_mime !== candidat.mime) continue;
    if (ligne.taille_octets !== candidat.tailleOctets) continue;
    const cree = new Date(ligne.cree_le).getTime();
    if (Number.isNaN(cree) || cree <= limite) continue;
    return ligne;
  }
  return null;
}

// ── Signature AWS SigV4, pour l'API compatible S3 de R2 ──
// Région « auto », comme le veut R2. Aucune dépendance : les
// signatures sont calculées avec node:crypto seulement.

function sha256Hex(donnees) {
  return crypto.createHash('sha256').update(donnees).digest('hex');
}

function hmacSha256(cle, donnees) {
  return crypto.createHmac('sha256', cle).update(donnees).digest();
}

function formaterDateAmz(date) {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${p(date.getUTCMonth() + 1)}${p(date.getUTCDate())}` +
    `T${p(date.getUTCHours())}${p(date.getUTCMinutes())}${p(date.getUTCSeconds())}Z`;
}

function cleSignatureR2(config, dateCourte) {
  const kDate = hmacSha256(`AWS4${config.secretAccessKey}`, dateCourte);
  const kRegion = hmacSha256(kDate, 'auto');
  const kService = hmacSha256(kRegion, 's3');
  return hmacSha256(kService, 'aws4_request');
}

function porteeSignature(config, dateCourte) {
  return `${dateCourte}/auto/s3/aws4_request`;
}

/// Lien signé de lecture (GET) vers un objet R2, valable
/// expireSecondes secondes. L'application ne voit jamais
/// l'adresse brute du compartiment privé.
export function urlSigneeR2(config, cle, { expireSecondes = DUREE_URL_SIGNEE_SECONDES, maintenant = new Date() } = {}) {
  const hote = hoteR2(config);
  const dateAmz = formaterDateAmz(maintenant);
  const dateCourte = dateAmz.slice(0, 8);
  const portee = porteeSignature(config, dateCourte);
  const uri = `/${config.bucket}/${cle}`;
  const requete = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${config.accessKeyId}/${portee}`,
    'X-Amz-Date': dateAmz,
    'X-Amz-Expires': String(expireSecondes),
    'X-Amz-SignedHeaders': 'host',
  };
  const canoniqueRequete = Object.keys(requete).sort().map((k) => `${k}=${encodeURIComponent(requete[k])}`).join('&');
  const canonique = [
    'GET',
    uri,
    canoniqueRequete,
    `host:${hote}\n`,
    'host',
    'UNSIGNED-PAYLOAD',
  ].join('\n');
  const aSigner = ['AWS4-HMAC-SHA256', dateAmz, portee, sha256Hex(canonique)].join('\n');
  const signature = hmacSha256(cleSignatureR2(config, dateCourte), aSigner).toString('hex');
  return `https://${hote}${uri}?${canoniqueRequete}&X-Amz-Signature=${signature}`;
}

/// En-têtes signés pour une requête directe vers R2 (PUT ou
/// DELETE). Le corps est signé par son empreinte, jamais lu
/// en clair ailleurs que pour l'envoi.
export function entetesSignesR2(config, methode, cle, { octets = Buffer.alloc(0), typeMime = '', maintenant = new Date() } = {}) {
  const hote = hoteR2(config);
  const dateAmz = formaterDateAmz(maintenant);
  const dateCourte = dateAmz.slice(0, 8);
  const portee = porteeSignature(config, dateCourte);
  const uri = `/${config.bucket}/${cle}`;
  const empreinte = sha256Hex(octets);
  const enTetes = {
    host: hote,
    'x-amz-content-sha256': empreinte,
    'x-amz-date': dateAmz,
  };
  if (typeMime) enTetes['content-type'] = typeMime;
  const noms = Object.keys(enTetes).sort();
  const canoniqueEnTetes = noms.map((k) => `${k}:${enTetes[k]}\n`).join('');
  const canonique = [
    methode,
    uri,
    '',
    canoniqueEnTetes,
    noms.join(';'),
    empreinte,
  ].join('\n');
  const aSigner = ['AWS4-HMAC-SHA256', dateAmz, portee, sha256Hex(canonique)].join('\n');
  const signature = hmacSha256(cleSignatureR2(config, dateCourte), aSigner).toString('hex');
  return {
    url: `https://${hote}${uri}`,
    headers: {
      ...enTetes,
      Authorization: `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${portee}, SignedHeaders=${noms.join(';')}, Signature=${signature}`,
    },
  };
}

/// Envoi d'un objet vers R2 (PUT signé). Lève une erreur quand
/// R2 refuse, avec son statut, sans jamais exposer la clé. Le
/// délai borne l'attente : un R2 qui ne répond pas ne bloque
/// jamais la publication indéfiniment.
export async function envoyerObjetR2(config, cle, octets, typeMime) {
  const { url, headers } = entetesSignesR2(config, 'PUT', cle, { octets, typeMime });
  const res = await fetch(url, { method: 'PUT', headers, body: octets, signal: AbortSignal.timeout(DELAI_ENVOI_R2_MS) });
  if (!res.ok) {
    const erreur = new Error(`Envoi R2 refusé (${res.status}).`);
    erreur.statusCode = res.status;
    throw erreur;
  }
}

/// Suppression d'un objet R2 (DELETE signé). Ne lève jamais
/// d'erreur : en purge, un objet déjà absent ne doit pas
/// bloquer la suppression de la ligne, sinon la trace resterait.
/// Le délai borne l'attente, un R2 lent ne retient pas la purge.
export async function supprimerObjetR2(config, cle) {
  try {
    const { url, headers } = entetesSignesR2(config, 'DELETE', cle);
    await fetch(url, { method: 'DELETE', headers, signal: AbortSignal.timeout(DELAI_SUPPRESSION_R2_MS) });
    return true;
  } catch {
    return false;
  }
}

/// Lecture d'un objet R2 côté serveur, carte 153 : le serveur
/// récupère le média avec l'adresse signée, sans CORS, et le
/// renvoie au navigateur par la route /stories/:id/media.
/// Lève une erreur avec son statut quand R2 refuse ou ne
/// répond pas, sans jamais exposer la clé.
export async function lireObjetR2(config, cle, { delaiMs = DELAI_LECTURE_R2_MS } = {}) {
  let res;
  try {
    res = await fetch(urlSigneeR2(config, cle), { signal: AbortSignal.timeout(delaiMs) });
  } catch (e) {
    const erreur = new Error('Lecture R2 impossible.');
    erreur.statusCode = 502;
    erreur.cause = e;
    throw erreur;
  }
  if (!res.ok) {
    const erreur = new Error(`Lecture R2 refusée (${res.status}).`);
    erreur.statusCode = 502;
    throw erreur;
  }
  return Buffer.from(await res.arrayBuffer());
}

/// Adresse de lecture d'une story par le serveur, carte 153,
/// 22 nov. 2026 : l'application ne lit plus l'adresse signée
/// R2 directe, que le navigateur ne peut pas lire sans CORS.
/// Elle lit le média par l'API, même origine. Null quand la
/// base ou l'identifiant manque, jamais une adresse cassée.
export function urlMediaStory(baseUrl, id) {
  if (typeof baseUrl !== 'string' || !baseUrl || typeof id !== 'string' || !id) return null;
  return `${baseUrl.replace(/\/+$/, '')}/stories/${id}/media`;
}

/// Forme publique d'une story : l'application ne reçoit que
/// l'adresse de lecture par l'API, jamais la clé R2 ni
/// l'auteur sous forme d'identifiant. Le verset, quand il est
/// présent, part avec la story, 28 nov. 2026. Le marqueur
/// verset_integre dit si le verset est déjà dans l'image :
/// vrai pour les stories Verset, dont l'image porte le texte
/// et la référence, 6 déc. 2026, le visualiseur n'affiche
/// alors pas le texte une deuxième fois en dessous.
export function formaterStoryPublique(ligne, url) {
  return {
    id: ligne.id,
    type: ligne.type,
    url,
    auteur_nom: ligne.auteur_nom ?? '',
    etablissement_nom: ligne.etablissement_nom ?? '',
    verset_texte: ligne.verset_texte ?? null,
    verset_reference: ligne.verset_reference ?? null,
    verset_integre: ligne.verset_integre == true,
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : ligne.cree_le,
    expire_le: ligne.expire_le instanceof Date ? ligne.expire_le.toISOString() : ligne.expire_le,
  };
}

/// Forme d'une réponse audio de prière, 28 nov. 2026 : visible
/// seulement par l'auteur de la story, jamais publique. Le nom
/// de l'auteur de la réponse part avec, pour que l'auteur de
/// la story sache qui a prié, sans jamais l'adresse R2 directe.
export function formaterReponseStoryAudio(ligne, url) {
  return {
    id: ligne.id,
    story_id: ligne.story_id,
    auteur_nom: ligne.auteur_nom ?? '',
    duree_s: ligne.duree_s,
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : ligne.cree_le,
    url,
  };
}
