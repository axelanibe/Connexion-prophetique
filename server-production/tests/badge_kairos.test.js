// Tests du badge premium KAIROS 2027, lot 6, 5 déc. 2026 :
// /moi/inscriptions renvoie e.date_fin, pour que le badge
// montre la plage, 22 au 28 août 2027, et non la seule date
// de début. Aucun serveur, aucune base, aucune donnée réelle.
// Lancer depuis server-production :
// node --test tests/badge_kairos.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const racine = path.join(dossier, '..');
const serveur = fs.readFileSync(path.join(racine, 'server.js'), 'utf8');

test('badge KAIROS 2027, /moi/inscriptions renvoie la date de fin', () => {
  const debut = serveur.indexOf("app.get('/moi/inscriptions'");
  assert.ok(debut >= 0, 'route /moi/inscriptions');
  const fin = serveur.indexOf('FROM inscriptions i JOIN evenements', debut);
  assert.ok(fin > debut, 'requête des inscriptions');
  const requete = serveur.slice(debut, fin);
  assert.ok(requete.includes('e.date_debut'), 'date de début renvoyée');
  assert.ok(requete.includes('e.date_fin'), 'date de fin renvoyée');
  assert.ok(requete.includes('e.lieu'), 'lieu renvoyé');
  assert.ok(requete.includes('e.tarif_fcfa'), 'tarif renvoyé');
});

test('badge KAIROS 2027, aucune écriture en base sur un GET', () => {
  const debut = serveur.indexOf("app.get('/moi/inscriptions'");
  const fin = serveur.indexOf('FROM inscriptions i JOIN evenements', debut);
  const requete = serveur.slice(debut, fin);
  assert.ok(!/INSERT|UPDATE|DELETE/i.test(requete), 'lecture seule');
});
