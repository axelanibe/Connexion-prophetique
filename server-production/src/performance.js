// Performance données mobiles, lot 11, 11 déc. 2026.
// Compression des réponses texte et JSON avec zlib natif,
// aucune dépendance ajoutée, aucun service payant. Brotli
// pour les navigateurs qui l'annoncent, gzip sinon. Le
// client natif annonce gzip seulement, il ne décode pas
// brotli. Les flux, fichiers, images, audio et réponses
// déjà compressées ne sont jamais retouchés.
import zlib from 'node:zlib';

export const SEUIL_COMPRESSION_OCTETS = 1024;
export const LIMITE_PAGE_DEFAUT = 20;
export const LIMITE_PAGE_MAX = 100;

const TYPES_COMPRESSIBLES = [
  'application/json',
  'application/javascript',
  'application/xml',
  'image/svg+xml',
  'text/',
];

/// Encodage choisi selon Accept-Encoding, valeurs q comprises.
/// Un encodage à q=0 est refusé. Brotli d'abord, gzip ensuite.
export function choisirEncodage(acceptEncoding) {
  const recus = new Map();
  for (const partie of String(acceptEncoding ?? '').split(',')) {
    const [nomBrut, ...params] = partie.trim().split(';');
    const nom = nomBrut.trim().toLowerCase();
    if (!nom) continue;
    let q = 1;
    for (const param of params) {
      const [cle, valeur] = param.trim().split('=');
      if (cle === 'q') q = Number(valeur);
    }
    recus.set(nom, Number.isNaN(q) ? 0 : q);
  }
  const accepte = (nom) =>
    (recus.get(nom) ?? recus.get('*') ?? 0) > 0;
  if (accepte('br')) return 'br';
  if (accepte('gzip')) return 'gzip';
  return null;
}

export function doitCompresser({
  methode,
  statut,
  typeContenu,
  encodageContenu,
  plage,
  taille,
}) {
  if (methode === 'HEAD') return false;
  if (statut === 204 || statut === 304) return false;
  if (encodageContenu) return false;
  if (plage) return false;
  if (!Number.isFinite(taille) || taille < SEUIL_COMPRESSION_OCTETS) {
    return false;
  }
  const type = String(typeContenu ?? '').toLowerCase();
  return TYPES_COMPRESSIBLES.some((prefixe) => type.startsWith(prefixe));
}

export function compresserCharge(charge, encodage) {
  const tampon = Buffer.isBuffer(charge) ? charge : Buffer.from(charge);
  if (encodage === 'br') {
    return zlib.brotliCompressSync(tampon, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
    });
  }
  if (encodage === 'gzip') {
    return zlib.gzipSync(tampon, { level: 6 });
  }
  return tampon;
}

/// Crochet onSend Fastify. Seules les charges texte ou tampon
/// sont compressées. Un flux de fichier passe tel quel, la
/// lecture audio et vidéo garde ses plages intactes.
export function enregistrerCompression(app) {
  app.addHook('onSend', async (req, reply, charge) => {
    if (typeof charge !== 'string' && !Buffer.isBuffer(charge)) {
      return charge;
    }
    const taille = Buffer.isBuffer(charge)
      ? charge.length
      : Buffer.byteLength(charge);
    const compressible = doitCompresser({
      methode: req.method,
      statut: reply.statusCode,
      typeContenu: reply.getHeader('content-type'),
      encodageContenu: reply.getHeader('content-encoding'),
      plage: req.headers?.range,
      taille,
    });
    if (!compressible) return charge;
    const encodage = choisirEncodage(req.headers?.['accept-encoding']);
    if (!encodage) return charge;
    const compressee = compresserCharge(charge, encodage);
    if (compressee.length >= taille) return charge;
    reply.header('Content-Encoding', encodage);
    reply.removeHeader('content-length');
    const vary = String(reply.getHeader('vary') ?? '');
    if (!/\baccept-encoding\b/i.test(vary)) {
      reply.header('Vary', vary ? `${vary}, Accept-Encoding` : 'Accept-Encoding');
    }
    // ETag fort par variante. etagCorrespond retire le suffixe
    // avant comparaison, le 304 reste possible en gzip et brotli.
    const etag = reply.getHeader('etag');
    if (typeof etag === 'string' && etag.endsWith('"')) {
      reply.header('ETag', `${etag.slice(0, -1)}-${encodage}"`);
    }
    return compressee;
  });
}

/// Pagination par curseur, lot 11. limite bornée de 1 à 100,
/// 20 par défaut quand la route l'impose. avant porte
/// l'identifiant du dernier élément reçu. Un curseur qui
/// n'est pas un uuid est signalé, jamais ignoré en silence.
export function analyserPagination(query, { limiteDefaut = null } = {}) {
  const brute = Number(query?.limite);
  const limite = Number.isFinite(brute) && brute > 0
    ? Math.min(LIMITE_PAGE_MAX, Math.max(1, Math.floor(brute)))
    : limiteDefaut;
  const avantBrut = typeof query?.avant === 'string' ? query.avant.trim() : '';
  const avantValide =
    avantBrut === '' ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      avantBrut,
    );
  return { limite, avant: avantBrut || null, avantValide };
}
