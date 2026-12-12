// Direct automatique Média Chrétien, 11 déc. 2026.
// Détection honnête depuis les sources publiques officielles,
// sans mot de passe. YouTube sans clé : la page publique
// /@handle/live de la chaîne, lue côté serveur avec cache.
// Un direct n'est annoncé que sur preuves concordantes, une
// vidéo canonique et un marqueur de direct en cours. Sans
// preuve, l'état est hors direct ou inconnu, jamais inventé.
// Avec YOUTUBE_API_KEY en environnement, l'API officielle
// prend le relais. Facebook sans jeton : aucune détection
// fiable, état inconnu assumé. Avec
// FACEBOOK_PAGE_ACCESS_TOKEN en environnement, l'API Graph
// officielle de la page est lue. Aucun secret dans le code.
// Ce module ne contient que des aides pures, sans accès base
// ni réseau, pour être testé sans serveur.

/// Liens officiels de la structure, donnés par Axel le
/// 11 déc. 2026. Valeurs par défaut de la configuration
/// serveur, modifiables par l'administrateur général.
export const LIEN_YOUTUBE_DEFAUT = 'https://youtube.com/@connexionprophetique';
export const LIEN_FACEBOOK_DEFAUT = 'https://facebook.com/CILE2022';

/// Durée du cache de détection, en millisecondes. La lecture
/// membre et la tâche périodique partagent le même cache.
export const CACHE_DIRECT_MS = 90 * 1000;

/// Période de la vérification automatique côté serveur.
export const PERIODE_VERIFICATION_DIRECT_MS = 5 * 60 * 1000;

const HOTES_YOUTUBE = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
const HOTES_FACEBOOK = ['facebook.com', 'www.facebook.com', 'm.facebook.com'];

function urlSure(valeur) {
  if (typeof valeur !== 'string' || valeur.length > 300) return null;
  try {
    const url = new URL(valeur.trim());
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

/// Lien de chaîne YouTube valide. Vide accepté, il rétablit
/// le défaut. Sinon https sur youtube.com seulement, forme
/// /@handle, /channel/UC... ou /c/nom, jamais une vidéo.
export function lienYoutubeValide(valeur) {
  if (valeur == null || valeur === '') return true;
  const url = urlSure(valeur);
  if (!url || !HOTES_YOUTUBE.includes(url.hostname.toLowerCase())) return false;
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments.length === 1 && /^@[\w.-]+$/.test(segments[0])) return true;
  if (segments.length === 2 && segments[0] === 'channel' && /^UC[\w-]+$/.test(segments[1])) return true;
  if (segments.length === 2 && (segments[0] === 'c' || segments[0] === 'user') && /^[\w.-]+$/.test(segments[1])) return true;
  return false;
}

/// Adresse publique du direct en cours de la chaîne, forme
/// officielle /@handle/live ou /channel/UC.../live. Quand la
/// chaîne n'est pas en direct, YouTube sert la page chaîne
/// ou une page sans vidéo de direct. Null si le lien de
/// configuration n'est pas une chaîne reconnue.
export function urlLiveYoutube(lienChaine) {
  const url = urlSure(lienChaine ?? '');
  if (!url || !HOTES_YOUTUBE.includes(url.hostname.toLowerCase())) return null;
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments.length === 1 && segments[0].startsWith('@')) {
    return `https://www.youtube.com/${segments[0]}/live`;
  }
  if (segments.length === 2 && segments[0] === 'channel') {
    return `https://www.youtube.com/channel/${segments[1]}/live`;
  }
  if (segments.length === 2 && (segments[0] === 'c' || segments[0] === 'user')) {
    return `https://www.youtube.com/${segments[0]}/${segments[1]}/live`;
  }
  return null;
}

/// Handle @nom de la chaîne, pour l'API officielle.
export function handleYoutube(lienChaine) {
  const url = urlSure(lienChaine ?? '');
  if (!url) return null;
  const segments = url.pathname.split('/').filter(Boolean);
  return segments.length === 1 && segments[0].startsWith('@') ? segments[0] : null;
}

/// Identifiant UC... quand le lien de configuration le porte.
export function idChaineYoutube(lienChaine) {
  const url = urlSure(lienChaine ?? '');
  if (!url) return null;
  const segments = url.pathname.split('/').filter(Boolean);
  return segments.length === 2 && segments[0] === 'channel' ? segments[1] : null;
}

/// Identifiant de vidéo depuis une adresse YouTube réelle,
/// watch, live, embed, shorts ou youtu.be. Null sinon.
export function idVideoYoutube(valeur) {
  if (typeof valeur !== 'string') return null;
  let url;
  try {
    url = new URL(valeur.trim());
  } catch {
    return null;
  }
  const hote = url.hostname.toLowerCase();
  const segments = url.pathname.split('/').filter(Boolean);
  let id = null;
  if (hote === 'youtu.be' && segments.length >= 1) id = segments[0];
  else if (HOTES_YOUTUBE.includes(hote) || hote === 'www.youtube-nocookie.com') {
    if (segments[0] === 'watch') id = url.searchParams.get('v');
    else if (['live', 'embed', 'shorts'].includes(segments[0]) && segments.length >= 2) id = segments[1];
  }
  return id && /^[\w-]{6,20}$/.test(id) ? id : null;
}

function champMeta(html, propriete) {
  const motif = new RegExp(
    `<meta[^>]+(?:property|name)=["']${propriete}["'][^>]+content=["']([^"']+)["']`,
    'i',
  );
  const inverse = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${propriete}["']`,
    'i',
  );
  const trouve = html.match(motif) ?? html.match(inverse);
  return trouve ? trouve[1].replaceAll('&amp;', '&') : null;
}

function lienCanonique(html) {
  const trouve = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
    ?? html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  return trouve ? trouve[1].replaceAll('&amp;', '&') : null;
}

/// Lecture de la page publique /live. Preuves exigées pour
/// annoncer un direct : une vidéo canonique identifiée, par
/// le lien canonique ou og:url, et un marqueur de direct en
/// cours, isLive ou isLiveNow à true dans les données de la
/// page. isLiveContent seul ne suffit pas, il reste vrai sur
/// une rediffusion. Page de consentement, captcha ou page
/// illisible : état inconnu. Page chaîne sans vidéo de
/// direct : hors direct.
export function analyserPageLiveYoutube(html, urlFinale = '') {
  const inconnu = { etat: 'inconnu', video_id: null, url_direct: '', titre: '' };
  if (typeof html !== 'string' || html.length < 200) return inconnu;
  if (/consent\.youtube|Before you continue|unusual traffic|captcha/i.test(html.slice(0, 200000))) {
    return inconnu;
  }
  const canonique = lienCanonique(html) ?? champMeta(html, 'og:url') ?? urlFinale;
  const videoId = idVideoYoutube(canonique ?? '');
  const marqueurDirect = /"isLive"\s*:\s*true/.test(html)
    || /"isLiveNow"\s*:\s*true/.test(html);
  if (videoId && marqueurDirect) {
    return {
      etat: 'en_direct',
      video_id: videoId,
      url_direct: `https://www.youtube.com/watch?v=${videoId}`,
      titre: champMeta(html, 'og:title') ?? '',
    };
  }
  if (videoId && !marqueurDirect) {
    // Une vidéo sans marqueur de direct en cours peut être
    // une rediffusion ou une vidéo ordinaire. Pas un direct.
    return { etat: 'hors_direct', video_id: null, url_direct: '', titre: '' };
  }
  // Pas de vidéo canonique. La page chaîne servie à la place
  // du /live dit hors direct. Une page sans aucun repère de
  // chaîne reste inconnue.
  if (/@[\w.-]+|channelId|externalId|ytInitialData/.test(html)) {
    return { etat: 'hors_direct', video_id: null, url_direct: '', titre: '' };
  }
  return inconnu;
}

/// Lecture de la réponse API officielle search, eventType
/// live. Seul un élément dont liveBroadcastContent vaut live
/// compte comme preuve.
export function analyserReponseApiYoutube(donnees) {
  const items = Array.isArray(donnees?.items) ? donnees.items : [];
  for (const item of items) {
    const videoId = item?.id?.videoId;
    if (typeof videoId === 'string' && /^[\w-]{6,20}$/.test(videoId)
      && item?.snippet?.liveBroadcastContent === 'live') {
      return {
        etat: 'en_direct',
        video_id: videoId,
        url_direct: `https://www.youtube.com/watch?v=${videoId}`,
        titre: typeof item.snippet.title === 'string' ? item.snippet.title : '',
      };
    }
  }
  return { etat: 'hors_direct', video_id: null, url_direct: '', titre: '' };
}

/// Vrai quand l'adresse Facebook désigne une vidéo ou un
/// direct réel, pas la page. Seule une telle adresse peut
/// être intégrée. La page seule s'ouvre dans Facebook.
export function estUrlVideoFacebook(valeur) {
  const url = urlSure(valeur ?? '');
  if (!url || !HOTES_FACEBOOK.includes(url.hostname.toLowerCase())) return false;
  const chemin = url.pathname.toLowerCase();
  return chemin.includes('/videos/')
    || chemin.includes('/watch')
    || chemin.includes('/live')
    || chemin.endsWith('video.php');
}

/// Adresse d'intégration officielle Facebook pour une vidéo
/// réelle. Null pour une simple page.
export function urlIntegrationFacebook(valeur) {
  if (!estUrlVideoFacebook(valeur)) return null;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(valeur.trim())}&show_text=false`;
}

/// Lecture de la réponse Graph live_videos de la page. Seul
/// le statut LIVE compte. Le permalien relatif est complété.
export function analyserReponseFacebook(donnees) {
  const items = Array.isArray(donnees?.data) ? donnees.data : [];
  for (const item of items) {
    if (item?.status !== 'LIVE') continue;
    const permalien = typeof item.permalink_url === 'string' ? item.permalink_url : '';
    const url = permalien.startsWith('http')
      ? permalien
      : permalien
        ? `https://www.facebook.com${permalien.startsWith('/') ? '' : '/'}${permalien}`
        : '';
    if (!estUrlVideoFacebook(url)) continue;
    return {
      etat: 'en_direct',
      video_id: typeof item.id === 'string' ? item.id : null,
      url_direct: url,
      titre: typeof item.title === 'string' ? item.title : '',
    };
  }
  return { etat: 'hors_direct', video_id: null, url_direct: '', titre: '' };
}

/// Prochain direct programmé depuis cultes_direct. Statut à
/// venir, date du jour ou plus tard, le plus proche d'abord.
/// La table ne porte qu'une date, sans heure, rien n'est
/// inventé au delà.
export function prochainDirectProgramme(cultes = [], maintenant = new Date()) {
  const jour = maintenant.toISOString().slice(0, 10);
  const candidats = (cultes ?? [])
    .filter((c) => c?.statut === 'à venir' && typeof c.date === 'string' && c.date >= jour)
    .sort((a, b) => a.date.localeCompare(b.date));
  return candidats[0] ?? null;
}

/// Rediffusions connues, cultes terminés avec un lien de
/// replay réel. Rangées dans Enseignements côté membre.
export function rediffusionsConnues(cultes = []) {
  return (cultes ?? []).filter(
    (c) => c?.statut === 'terminé' && typeof c.url_replay === 'string' && c.url_replay.trim() !== '',
  );
}

/// Vrai quand la transition mérite une notification aux
/// membres. Nouveau direct, ou direct différent du dernier
/// notifié. Jamais deux fois le même direct.
export function transitionDirectANotifier(precedent, actuel) {
  if (!actuel || actuel.etat !== 'en_direct') return false;
  const reference = actuel.video_id ?? actuel.url_direct ?? '';
  if (!reference) return false;
  if (!precedent || precedent.etat !== 'en_direct') return true;
  return (precedent.reference ?? '') !== reference;
}

/// Longueur maximale d'un message du chat du direct.
export const LONGUEUR_MAX_MESSAGE_DIRECT = 500;

/// Refus d'envoi au chat du direct, null quand tout est bon.
export function validerMessageDirect(corps = {}) {
  const texte = typeof corps.texte === 'string' ? corps.texte.trim() : '';
  if (texte === '') return { statut: 400, message: 'Le message est obligatoire.' };
  if (texte.length > LONGUEUR_MAX_MESSAGE_DIRECT) {
    return { statut: 400, message: 'Le message est trop long.' };
  }
  return null;
}

/// Forme publique d'un message du chat. Un message masqué
/// par la structure ne montre ni texte ni auteur aux
/// membres. La vue modération garde tout, avec son état.
export function formaterMessageDirect(ligne = {}, { moderation = false } = {}) {
  const masque = ligne.masque === true;
  if (masque && !moderation) {
    return {
      id: ligne.id ?? null,
      auteur: '',
      texte: '',
      masque: true,
      cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : (ligne.cree_le ?? null),
    };
  }
  return {
    id: ligne.id ?? null,
    auteur: ligne.auteur_nom ?? '',
    texte: ligne.texte ?? '',
    masque,
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : (ligne.cree_le ?? null),
  };
}
