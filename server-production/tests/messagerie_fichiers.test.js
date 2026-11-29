// Tests des pièces jointes, 28 nov. 2026.
//
// Partie pure seulement : elle teste les aides de
// src/messagerie.js sans serveur ni base, et tourne ici. La
// partie intégration (route contre une base de test et un
// compartiment R2) n'est pas écrite : elle exigerait
// TEST_DATABASE_URL et les clés R2, saisies dans Render par
// Axel, jamais en chat ni dans le dépôt. La route est vérifiée
// par présence dans server.js, ci-dessous.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  TAILLE_MAX_MESSAGE_FICHIER_OCTETS,
  MIMES_FICHIER,
  cleMessageFichier,
  validerMessageFichier,
  formaterMessageFichier,
} from '../src/messagerie.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// ── Constantes ───────────────────────────────────────────────
test('constantes : taille 10 Mo, types image, PDF et Word', () => {
  assert.equal(TAILLE_MAX_MESSAGE_FICHIER_OCTETS, 10 * 1024 * 1024);
  assert.deepEqual(MIMES_FICHIER, [
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ]);
  assert.equal(Object.isFrozen(MIMES_FICHIER), true);
});

// ── Clé d'objet ──────────────────────────────────────────────
test('cleMessageFichier : dossier messages-fichiers, extension du type réel, unique', () => {
  const cle = cleMessageFichier('image/jpeg');
  assert.match(cle, /^messages-fichiers\/[0-9a-f-]{36}\.jpg$/);
  assert.equal(cleMessageFichier('image/png').endsWith('.png'), true);
  assert.equal(cleMessageFichier('application/pdf').endsWith('.pdf'), true);
  assert.equal(
    cleMessageFichier(
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ).endsWith('.docx'),
    true,
  );
  assert.notEqual(
    cleMessageFichier('image/jpeg'),
    cleMessageFichier('image/jpeg'),
  );
});

// ── Validation ───────────────────────────────────────────────
test('validerMessageFichier : image, PDF et Word passent', () => {
  assert.equal(
    validerMessageFichier({ mime: 'image/jpeg', tailleOctets: 1024 }),
    null,
  );
  assert.equal(
    validerMessageFichier({ mime: 'application/pdf', tailleOctets: 1024 }),
    null,
  );
  assert.equal(
    validerMessageFichier({ mime: 'application/msword', tailleOctets: 1024 }),
    null,
  );
});

test('validerMessageFichier : autre type, vide, trop lourd', () => {
  assert.equal(
    validerMessageFichier({ mime: 'audio/webm', tailleOctets: 1024 }).statut,
    415,
  );
  assert.equal(
    validerMessageFichier({ mime: 'application/zip', tailleOctets: 1024 })
      .statut,
    415,
  );
  assert.equal(
    validerMessageFichier({ mime: 'image/png', tailleOctets: 0 }).statut,
    413,
  );
  assert.equal(
    validerMessageFichier({
      mime: 'image/png',
      tailleOctets: 10 * 1024 * 1024 + 1,
    }).statut,
    413,
  );
});

// ── Formatage ────────────────────────────────────────────────
test('formaterMessageFichier : lien signé, jamais la clé R2', () => {
  const ligne = {
    id: '11111111-1111-4111-8111-111111111111',
    content: 'Photo.jpg',
    type: 'image',
    fichier_mime: 'image/jpeg',
    taille_octets: 1234,
  };
  const f = formaterMessageFichier(ligne, 'https://r2.test/fichier?x=1');
  assert.equal(f.fichier_url, 'https://r2.test/fichier?x=1');
  assert.equal(f.fichier_mime, 'image/jpeg');
  assert.equal(f.taille_octets, 1234);
  assert.equal(f.storage_key, undefined);
});

// ── Présence de la route ─────────────────────────────────────
test('route : POST /messagerie/conversations/:id/messages/fichier existe', () => {
  assert.ok(
    serveur.includes(
      "app.post('/messagerie/conversations/:id/messages/fichier'",
    ),
  );
  assert.ok(serveur.includes('cleMessageFichier(ft.mime)'));
  assert.ok(serveur.includes("ft.mime.startsWith('image/') ? 'image' : 'file'"));
});

test('route : la lecture renvoie le lien signé des pièces jointes', () => {
  assert.ok(serveur.includes('ma.mime_type AS fichier_mime'));
  assert.ok(serveur.includes("ligne.type === 'image' || ligne.type === 'file'"));
  assert.ok(serveur.includes('formaterMessageFichier('));
});
