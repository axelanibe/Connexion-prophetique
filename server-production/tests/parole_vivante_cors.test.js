// Tests Parole Vivante, 11 déc. 2026 : la route /fichiers/:id
// renvoie Cross-Origin-Resource-Policy: cross-origin, pour que
// le site www puisse lire l'audio servi par l'origine de l'API.
// Le same-origin posé par helmet bloquait cette lecture.
//
// Partie pure seulement, comme documents.test.js : aucun
// serveur, aucune base. La route est vérifiée dans server.js.
// L'intégration réelle (en-tête sur la réponse HTTP, refus sans
// session) exige TEST_DATABASE_URL, comme t13_parole_vivante,
// securite_exposition et compta, qui couvrent déjà les refus
// 401 et 404 de cette route.
//
// Lancer depuis server-production :
//   node --test tests/parole_vivante_cors.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// Le bloc de la route seule, de son ouverture à sa fermeture.
const debut = serveur.indexOf("app.get('/fichiers/:id'");
assert.ok(debut >= 0, 'route /fichiers/:id présente');
const fin = serveur.indexOf('\n});', debut);
assert.ok(fin > debut, 'fin de la route /fichiers/:id trouvée');
const route = serveur.slice(debut, fin);

const EN_TETE = "reply.header('Cross-Origin-Resource-Policy', 'cross-origin')";

test('parole vivante : /fichiers/:id renvoie cross-origin', () => {
  assert.ok(route.includes(EN_TETE), 'en-tête cross-origin dans la route');
});

test('parole vivante : en-tête posé après les contrôles, avant l’envoi', () => {
  const position = route.indexOf(EN_TETE);
  // Contrôle justificatif comptable et contrôle document, tous
  // deux avant l'en-tête : l'accès reste fermé sans session du
  // bon périmètre, l'en-tête ne sert que la réponse autorisée.
  assert.ok(route.indexOf('compta_transactions') < position, 'contrôle comptable avant');
  assert.ok(route.indexOf('documents WHERE fichier_id') < position, 'contrôle document avant');
  assert.ok(position < route.indexOf('sendBuffer'), 'en-tête avant sendBuffer');
  assert.ok(position < route.indexOf('sendFile'), 'en-tête avant sendFile');
});

test('parole vivante : contrôles d’authentification inchangés', () => {
  assert.equal(route.split('req.jwtVerify()').length - 1, 2, 'deux vérifications de jeton');
  assert.equal(route.split("reply.code(401)").length - 1, 2, 'deux refus 401 sans session');
  assert.ok(route.includes("throw httpError(404, 'Fichier introuvable.')"), 'refus 404 hors périmètre');
  assert.ok(route.includes('admin_general'), 'administrateur général toujours admis');
});

test('parole vivante : portée limitée à cette route', () => {
  // Une seule pose de l'en-tête dans tout le serveur, et helmet
  // reste enregistré sans option : les autres routes gardent le
  // same-origin par défaut.
  assert.equal(serveur.split('Cross-Origin-Resource-Policy').length - 1, 1, 'un seul endroit');
  assert.ok(serveur.includes('await app.register(helmet);'), 'helmet par défaut inchangé');
});
