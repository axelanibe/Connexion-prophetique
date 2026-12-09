// Tests purs des documents, version 2, 9 déc. 2026 : aucun
// serveur, aucune base, aucune donnée réelle. Lancer depuis
// server-production :
//   node --test tests/documents.test.js
// Les routes sont vérifiées par leur présence dans server.js,
// comme dans attestation.test.js. Le PDF est généré en
// mémoire, jamais écrit sur disque.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import {
  referenceDocument,
  documentVisible,
  decouperContenuDocument,
  decouperRiche,
} from '../src/documents.js';
import { genererDocumentPdf } from '../src/generer_document_pdf.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// Le texte d'un PDF pdfkit est écrit en hexadécimal, découpé
// par mots : on décode les chaînes <...> des flux de contenu
// (BT ... Tj/TJ) et on les recolle, dans l'ordre. Les flux
// d'images sont ignorés : ils n'ont pas de BT. Les caractères
// Windows-1252 (’, •, …) sont ramenés à leur équivalent
// Unicode, pour comparer avec les chaînes du test.
function extraireTextePdf(buffer) {
  const s = buffer.toString('latin1');
  const textes = [];
  for (const m of s.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)) {
    let contenu = m[1];
    if (contenu.charCodeAt(0) === 0x78) {
      try { contenu = zlib.inflateSync(Buffer.from(contenu, 'latin1')).toString('latin1'); } catch { continue; }
    }
    if (!contenu.includes('BT') || (!contenu.includes('Tj') && !contenu.includes('TJ'))) continue;
    for (const h of contenu.matchAll(/<([0-9A-Fa-f]+)>/g)) {
      textes.push(Buffer.from(h[1], 'hex').toString('latin1'));
    }
  }
  return textes.join('')
    .replace(/\x92/g, '’').replace(/\x93/g, '“').replace(/\x94/g, '”')
    .replace(/\x95/g, '•').replace(/\x85/g, '…');
}

test('référence officielle, BN-AAAA-NNN', () => {
  assert.equal(referenceDocument(2026, 42), 'BN-2026-042');
  assert.equal(referenceDocument(2026, 1), 'BN-2026-001');
  assert.equal(referenceDocument(2027, 123), 'BN-2027-123');
});

test('visibilité, administrateur général voit tout', () => {
  const admin = { role: 'admin_general', fad: null, eid: null };
  assert.equal(documentVisible(admin, { statut: 'brouillon', visibilite: 'bureau', etablissement_id: 'e1' }), true);
  assert.equal(documentVisible(admin, { statut: 'publie', visibilite: 'membres', etablissement_id: null }), true);
});

test('visibilité, membre voit seulement publié et membres, son établissement', () => {
  const membre = { role: 'membre', fad: null, eid: 'e1' };
  assert.equal(documentVisible(membre, { statut: 'publie', visibilite: 'membres', etablissement_id: 'e1' }), true);
  assert.equal(documentVisible(membre, { statut: 'publie', visibilite: 'membres', etablissement_id: null }), true);
  assert.equal(documentVisible(membre, { statut: 'brouillon', visibilite: 'membres', etablissement_id: 'e1' }), false);
  assert.equal(documentVisible(membre, { statut: 'publie', visibilite: 'bureau', etablissement_id: 'e1' }), false);
  assert.equal(documentVisible(membre, { statut: 'publie', visibilite: 'membres', etablissement_id: 'e2' }), false);
});

test('visibilité, administrateur avec fonction éditeur voit brouillons et bureau', () => {
  const editeur = { role: 'admin_etablissement', fad: 'editeur', eid: 'e1' };
  assert.equal(documentVisible(editeur, { statut: 'brouillon', visibilite: 'bureau', etablissement_id: 'e1' }), true);
  assert.equal(documentVisible(editeur, { statut: 'publie', visibilite: 'membres', etablissement_id: null }), true);
  assert.equal(documentVisible(editeur, { statut: 'publie', visibilite: 'membres', etablissement_id: 'e2' }), false);
});

test('visibilité, administrateur sans fonction clé garde le comportement d’avant', () => {
  const sansFonction = { role: 'admin_etablissement', fad: null, eid: 'e1' };
  assert.equal(documentVisible(sansFonction, { statut: 'brouillon', visibilite: 'bureau', etablissement_id: 'e1' }), true);
  assert.equal(documentVisible(sansFonction, { statut: 'publie', visibilite: 'membres', etablissement_id: 'e2' }), false);
});

test('visibilité, administrateur avec une autre fonction voit comme un membre', () => {
  const tresorier = { role: 'admin_etablissement', fad: 'tresorier', eid: 'e1' };
  assert.equal(documentVisible(tresorier, { statut: 'publie', visibilite: 'membres', etablissement_id: 'e1' }), true);
  assert.equal(documentVisible(tresorier, { statut: 'brouillon', visibilite: 'membres', etablissement_id: 'e1' }), false);
  assert.equal(documentVisible(tresorier, { statut: 'publie', visibilite: 'bureau', etablissement_id: 'e1' }), false);
});

test('découpe du contenu, h2, puce, décision, paragraphe', () => {
  const blocs = decouperContenuDocument(
    '## Titre\n\nUn paragraphe **gras**.\n- Une puce\n> DÉCISION ADOPTÉE : on publie.\n',
  );
  assert.deepEqual(blocs.map((b) => b.kind), ['h2', 'paragraphe', 'puce', 'decision']);
  assert.equal(blocs[0].texte, 'Titre');
  assert.equal(blocs[2].texte, 'Une puce');
  assert.equal(blocs[3].texte, 'on publie.');
  assert.deepEqual(decouperContenuDocument(''), []);
  assert.deepEqual(decouperContenuDocument('\n\n  \n'), []);
});

test('découpe riche, gras et italique', () => {
  const segments = decouperRiche('Un **mot gras** et _un mot doux_.');
  assert.deepEqual(segments.map((s) => s.texte), ['Un ', 'mot gras', ' et ', 'un mot doux', '.']);
  assert.equal(segments[1].gras, true);
  assert.equal(segments[3].italique, true);
});

test('routes documents présentes dans server.js', () => {
  assert.ok(serveur.includes("app.get('/documents'"), 'liste');
  assert.ok(serveur.includes("app.get('/documents/:id'"), 'détail');
  assert.ok(serveur.includes("app.post('/documents/:id/vue'"), 'compteur de vues');
  assert.ok(serveur.includes("app.post('/admin/documents'"), 'publication');
  assert.ok(serveur.includes("app.put('/admin/documents/:id'"), 'mise à jour');
  assert.ok(serveur.includes("app.get('/documents/:id/annexe'"), 'annexe');
  assert.ok(serveur.includes("app.get('/documents/:id/pdf'"), 'PDF officiel');
  assert.ok(serveur.includes('documents_ref_seq'), 'séquence de référence');
  assert.ok(serveur.includes('documents_ref_unique'), 'index unique de référence');
});

test('PDF officiel, titre, référence, type, signataire, décision, cachet', async () => {
  const pdf = await genererDocumentPdf({
    titre: 'Rapport de test',
    type: 'Rapport',
    ref: 'BN-2026-042',
    signataire: 'Président',
    visibilite: 'membres',
    publie_le: new Date('2026-12-09T10:00:00Z'),
    contenu: '## Section\n\nUn paragraphe **gras**.\n- Une puce\n> DÉCISION ADOPTÉE : on publie.\n',
    annexe_nom: 'annexe-test.xlsx',
  });
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  const texte = extraireTextePdf(pdf);
  assert.ok(texte.includes('CONNEXION PROPHÉTIQUE'), 'en-tête');
  assert.ok(texte.includes('BUREAU NATIONAL'), 'bureau national');
  assert.ok(texte.includes('Rapport de test'), 'titre');
  assert.ok(texte.includes('BN-2026-042'), 'référence');
  assert.ok(texte.includes('Section'), 'titre de section');
  assert.ok(texte.includes('DÉCISION ADOPTÉE'), 'décision');
  assert.ok(texte.includes('Président'), 'signataire');
  assert.ok(texte.includes('annexe-test.xlsx'), 'annexe');
  assert.ok(texte.includes('Cachet numérique vérifié'), 'cachet');
});
