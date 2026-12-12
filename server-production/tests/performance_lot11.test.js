// Lot 11, 11 déc. 2026. Compression gzip et brotli,
// pagination par curseur, ETag de variante compressée.
// Fonctions pures et crochet simulé, sans base ni serveur.
import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';

import {
  analyserPagination,
  choisirEncodage,
  compresserCharge,
  doitCompresser,
  enregistrerCompression,
  LIMITE_PAGE_DEFAUT,
} from '../src/performance.js';
import { etagCorrespond } from '../src/etag.js';

const chargeJson = JSON.stringify(
  Array.from({ length: 100 }, (_, i) => ({
    id: `123e4567-e89b-12d3-a456-${String(i).padStart(12, '0')}`,
    titre: 'Actualité de la structure',
    texte: 'Texte de mesure pour la compression des réponses JSON. '.repeat(4),
  })),
);

test('encodage choisi selon Accept-Encoding et q=0', () => {
  assert.equal(choisirEncodage('gzip, deflate, br'), 'br');
  assert.equal(choisirEncodage('gzip'), 'gzip');
  assert.equal(choisirEncodage('br;q=0, gzip;q=0.8'), 'gzip');
  assert.equal(choisirEncodage('identity'), null);
  assert.equal(choisirEncodage(''), null);
});

test('gzip et brotli réduisent une réponse JSON de 100 lignes', () => {
  const brut = Buffer.byteLength(chargeJson);
  const gzip = compresserCharge(chargeJson, 'gzip');
  const brotli = compresserCharge(chargeJson, 'br');
  assert.ok(gzip.length < brut * 0.2, `${gzip.length} contre ${brut}`);
  assert.ok(brotli.length < brut * 0.2, `${brotli.length} contre ${brut}`);
  assert.equal(zlib.gunzipSync(gzip).toString(), chargeJson);
  assert.equal(zlib.brotliDecompressSync(brotli).toString(), chargeJson);
});

test('seuil, types et plages protègent fichiers et audio', () => {
  const base = {
    methode: 'GET',
    statut: 200,
    typeContenu: 'application/json; charset=utf-8',
    encodageContenu: undefined,
    plage: undefined,
    taille: 5000,
  };
  assert.equal(doitCompresser(base), true);
  assert.equal(doitCompresser({ ...base, taille: 500 }), false);
  assert.equal(doitCompresser({ ...base, typeContenu: 'audio/mpeg' }), false);
  assert.equal(doitCompresser({ ...base, typeContenu: 'image/jpeg' }), false);
  assert.equal(doitCompresser({ ...base, plage: 'bytes=0-99' }), false);
  assert.equal(doitCompresser({ ...base, statut: 304 }), false);
  assert.equal(doitCompresser({ ...base, encodageContenu: 'gzip' }), false);
});

test('crochet onSend pose encodage, Vary et ETag de variante', async () => {
  let crochet;
  enregistrerCompression({
    addHook: (nom, fn) => {
      assert.equal(nom, 'onSend');
      crochet = fn;
    },
  });
  const entetes = new Map([
    ['content-type', 'application/json; charset=utf-8'],
    ['etag', '"abc123"'],
    ['content-length', String(Buffer.byteLength(chargeJson))],
  ]);
  const reply = {
    statusCode: 200,
    getHeader: (nom) => entetes.get(nom.toLowerCase()),
    header: (nom, valeur) => entetes.set(nom.toLowerCase(), valeur),
    removeHeader: (nom) => entetes.delete(nom.toLowerCase()),
  };
  const sortie = await crochet(
    { method: 'GET', headers: { 'accept-encoding': 'gzip' } },
    reply,
    chargeJson,
  );
  assert.ok(Buffer.isBuffer(sortie));
  assert.ok(sortie.length < Buffer.byteLength(chargeJson));
  assert.equal(entetes.get('content-encoding'), 'gzip');
  assert.equal(entetes.get('vary'), 'Accept-Encoding');
  assert.equal(entetes.get('etag'), '"abc123-gzip"');
  assert.equal(entetes.has('content-length'), false);
});

test('ETag compressé revalide en 304', () => {
  assert.equal(
    etagCorrespond(
      { headers: { 'if-none-match': '"abc123-gzip"' } },
      '"abc123"',
    ),
    true,
  );
  assert.equal(
    etagCorrespond({ headers: { 'if-none-match': '"autre"' } }, '"abc123"'),
    false,
  );
});

test('pagination 20 par défaut, limite bornée, curseur vérifié', () => {
  assert.equal(LIMITE_PAGE_DEFAUT, 20);
  assert.deepEqual(analyserPagination({}, { limiteDefaut: 20 }), {
    limite: 20,
    avant: null,
    avantValide: true,
  });
  assert.equal(analyserPagination({ limite: '500' }).limite, 100);
  assert.equal(analyserPagination({ limite: '0' }).limite, null);
  assert.equal(
    analyserPagination({
      avant: '123e4567-e89b-12d3-a456-426614174000',
    }).avantValide,
    true,
  );
  assert.equal(analyserPagination({ avant: 'pas-un-uuid' }).avantValide, false);
});
