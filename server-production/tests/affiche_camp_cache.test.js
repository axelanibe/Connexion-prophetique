import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const serveur = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
const debut = serveur.indexOf("app.get('/fichiers/:id'");
const route = serveur.slice(debut, serveur.indexOf('\n});', debut));

test('affiche publique, cache public et ETag, restreint privé', () => {
  assert.match(route, /imagePublique = !compta && docs\.length === 0/);
  assert.match(route, /public, max-age=604800, immutable/);
  assert.match(route, /reply\.header\('ETag', etag\)/);
  assert.match(route, /if-none-match/);
  assert.match(route, /private, max-age=86400/);
});
