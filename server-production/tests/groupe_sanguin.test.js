// Tests du groupe sanguin, 6 déc. 2026 : colonne, route et
// saisie dans Mon profil. Aucun serveur, aucune base, aucune
// donnée réelle. Lancer depuis server-production :
// node --test tests/groupe_sanguin.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normaliserGroupeSanguin, GROUPES_SANGUINS } from '../src/groupe_sanguin.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const racine = path.join(dossier, '..');
const serveur = fs.readFileSync(path.join(racine, 'server.js'), 'utf8');
const modeles = fs.readFileSync(path.join(racine, '..', 'lib', 'app_models.dart'), 'utf8');
const modelesProfil = fs.readFileSync(path.join(racine, '..', 'lib', 'nouveau', 'modeles_profil.dart'), 'utf8');
const profil = fs.readFileSync(path.join(racine, '..', 'lib', 'nouveau', 'page_profil.dart'), 'utf8');
const serviceProfil = fs.readFileSync(path.join(racine, '..', 'lib', 'nouveau', 'service_profil.dart'), 'utf8');
const api = fs.readFileSync(path.join(racine, '..', 'lib', 'api.dart'), 'utf8');

test('Groupe sanguin, liste : 8 groupes, sans doublon', () => {
  assert.equal(GROUPES_SANGUINS.length, 8);
  assert.deepEqual(GROUPES_SANGUINS, ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']);
});

test('Groupe sanguin, normalisation : liste fermée, vide pour effacer', () => {
  assert.equal(normaliserGroupeSanguin('A+'), 'A+');
  assert.equal(normaliserGroupeSanguin('o-'), 'O-');
  assert.equal(normaliserGroupeSanguin('  ab+  '), 'AB+');
  assert.equal(normaliserGroupeSanguin(''), '');
  assert.equal(normaliserGroupeSanguin('   '), '');
  assert.equal(normaliserGroupeSanguin('A'), null);
  assert.equal(normaliserGroupeSanguin('C+'), null);
  assert.equal(normaliserGroupeSanguin('A++'), null);
  assert.equal(normaliserGroupeSanguin(null), null);
  assert.equal(normaliserGroupeSanguin(undefined), null);
});

test('Groupe sanguin, serveur : colonne, route et /moi branchés', () => {
  assert.ok(serveur.includes('ALTER TABLE membres ADD COLUMN IF NOT EXISTS groupe_sanguin text'), 'migration');
  assert.ok(serveur.includes("app.post('/moi/groupe-sanguin'"), 'route');
  assert.ok(serveur.includes('UPDATE membres SET groupe_sanguin = $2 WHERE id = $1'), 'mise à jour');
  assert.ok(serveur.includes('m.groupe_sanguin,'), 'renvoyé par /moi');
  assert.ok(serveur.includes("normaliserGroupeSanguin(b.groupe_sanguin)"), 'validation par la liste fermée');
  assert.ok(serveur.includes("app.post('/moi/groupe-sanguin', { preHandler: membreG }"), 'garde membre, jamais publique');
});

test('Groupe sanguin, application : modèle, profil et carte branchés', () => {
  assert.ok(modeles.includes('groupeSanguin'), 'champ du membre');
  assert.ok(modelesProfil.includes("groupeSanguin: (moi['groupe_sanguin'] ?? '').toString()"), 'lu depuis /moi');
  assert.ok(profil.includes("tr('Groupe sanguin')"), 'champ dans Mon profil');
  assert.ok(profil.includes('groupesSanguins'), 'liste des 8 groupes dans le menu');
  assert.ok(serviceProfil.includes('get groupeSanguin'), 'lu par le service Profil');
  assert.ok(serviceProfil.includes('updateGroupeSanguin'), 'envoyé par Enregistrer');
  assert.ok(api.includes("Future<bool> updateGroupeSanguin"), 'route cliente');
  assert.ok(api.includes("'/moi/groupe-sanguin'"), 'adresse de la route');
});
