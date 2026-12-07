// Tests purs de la vérification publique de carte, 6 déc. 2026 :
// GET /verify/<matricule>, page blanche aux couleurs CP, lecture seule.
// Aucun serveur, aucune base, aucune donnée réelle.
// Lancer depuis server-production :
//   node --test tests/verify_carte.test.js
// La page ne montre que le nom, le matricule, l'établissement et la
// photo du membre, jamais de donnée sensible. L'état réel de la carte
// s'affiche : active, en attente ou non créée. Un matricule inconnu
// ou mal formé donne « Carte non trouvée », jamais une erreur.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  normaliserMatricule,
  etatCarte,
  photoCarteValide,
  initiales,
  pageVerificationCarteHtml,
} from '../src/verify_carte.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const racine = path.join(dossier, '..');
const serveur = fs.readFileSync(path.join(racine, 'server.js'), 'utf8');

const MEMBRE = {
  nom_complet: 'Anibe Adja Maurice Axel',
  matricule: 'CP-AA-2526',
  etablissement: 'La Silhouette',
  photo_donnees: 'data:image/jpeg;base64,/9j/abc123',
};

test('normaliserMatricule : casse et espaces acceptées, format invalide rejeté', () => {
  assert.equal(normaliserMatricule('CP-AA-2526'), 'CP-AA-2526');
  assert.equal(normaliserMatricule('  cp-aa-2526  '), 'CP-AA-2526');
  assert.equal(normaliserMatricule('ABC'), null);
  assert.equal(normaliserMatricule('CP-AA-252'), null);
  assert.equal(normaliserMatricule('CP-AAA-2526'), null);
  assert.equal(normaliserMatricule(''), null);
  assert.equal(normaliserMatricule(null), null);
  assert.equal(normaliserMatricule(undefined), null);
});

test('etatCarte : confirmé prime, puis en attente, puis non créée', () => {
  assert.equal(etatCarte(MEMBRE, true, false), 'active');
  assert.equal(etatCarte(MEMBRE, true, true), 'active');
  assert.equal(etatCarte(MEMBRE, false, true), 'en_attente');
  assert.equal(etatCarte(MEMBRE, false, false), 'non_creee');
  assert.equal(etatCarte(null, false, false), 'introuvable');
  assert.equal(etatCarte(null, true, true), 'introuvable');
});

test('photoCarteValide : seule une image en données base64 passe', () => {
  assert.equal(photoCarteValide('data:image/jpeg;base64,/9j/abc'), 'data:image/jpeg;base64,/9j/abc');
  assert.equal(photoCarteValide('data:image/png;base64,iVBORw0'), 'data:image/png;base64,iVBORw0');
  assert.equal(photoCarteValide('https://example.com/photo.jpg'), null);
  assert.equal(photoCarteValide('data:text/html;base64,PHNjcmlwdD4'), null);
  assert.equal(photoCarteValide(null), null);
  assert.equal(photoCarteValide(''), null);
});

test('initiales : deux premiers mots, une seule lettre sinon', () => {
  assert.equal(initiales('Anibe Adja Maurice Axel'), 'AA');
  assert.equal(initiales('Marie'), 'M');
  assert.equal(initiales('  '), '?');
  assert.equal(initiales(null), '?');
});

test('page active : nom en majuscules, matricule, établissement, photo, pastille verte', () => {
  const page = pageVerificationCarteHtml({ etat: 'active', membre: MEMBRE });
  assert.match(page, /Carte active et vérifiée/);
  assert.match(page, /ANIBE ADJA MAURICE AXEL/);
  assert.match(page, /CP-AA-2526/);
  assert.match(page, /La Silhouette/);
  assert.match(page, /<img src="data:image\/jpeg;base64,\/9j\/abc123"/);
  assert.match(page, /#0B1F3A/);
  assert.match(page, /#D4A72C/);
  assert.match(page, /background: #fff/);
});

test('page sans photo : carré des initiales, aucune image', () => {
  const page = pageVerificationCarteHtml({ etat: 'active', membre: { ...MEMBRE, photo_donnees: null } });
  assert.doesNotMatch(page, /<img/);
  assert.match(page, />AA</);
});

test('page sans établissement : la ligne est absente, rien n’est inventé', () => {
  const page = pageVerificationCarteHtml({ etat: 'active', membre: { ...MEMBRE, etablissement: '' } });
  assert.doesNotMatch(page, /Établissement/);
  assert.match(page, /CP-AA-2526/);
});

test('page en attente et non créée : états réels affichés', () => {
  assert.match(pageVerificationCarteHtml({ etat: 'en_attente', membre: MEMBRE }), /Création en attente/);
  assert.match(pageVerificationCarteHtml({ etat: 'non_creee', membre: MEMBRE }), /Carte non créée/);
});

test('page introuvable : aucun nom, aucune donnée de membre', () => {
  const page = pageVerificationCarteHtml({ etat: 'introuvable', membre: null });
  assert.match(page, /Carte non trouvée/);
  assert.doesNotMatch(page, /ANIBE/);
  assert.doesNotMatch(page, /CP-AA-2526/);
  assert.doesNotMatch(page, /<dl>/);
});

test('échappement : un nom hostile sort en texte, jamais en balise', () => {
  const page = pageVerificationCarteHtml({
    etat: 'active',
    membre: { ...MEMBRE, nom_complet: '"><script>alert(1)</script>', etablissement: '<b>X</b>' },
  });
  assert.doesNotMatch(page, /<script>/i);
  assert.match(page, /&lt;SCRIPT&gt;/);
  assert.match(page, /&lt;b&gt;X&lt;\/b&gt;/);
});

test('aucune donnée sensible ne sort, même si l’objet en porte', () => {
  const membre = {
    ...MEMBRE,
    telephone: '+2250700000000',
    email: 'membre@example.com',
    date_naissance: '1998-11-04',
    groupe_sanguin: 'O+',
  };
  const page = pageVerificationCarteHtml({ etat: 'active', membre });
  assert.doesNotMatch(page, /0700000000/);
  assert.doesNotMatch(page, /membre@example\.com/);
  assert.doesNotMatch(page, /1998-11-04/);
  assert.doesNotMatch(page, /O\+/);
});

test('route branchée dans server.js, sans colonne sensible dans sa requête', () => {
  assert.match(serveur, /app\.get\('\/verify\/:matricule'/);
  assert.match(serveur, /pageVerificationCarteHtml/);
  assert.match(serveur, /from '\.\/src\/verify_carte\.js'/);
  const debut = serveur.indexOf("app.get('/verify/:matricule'");
  assert.ok(debut > 0, 'route /verify absente de server.js');
  const bloc = serveur.slice(debut, serveur.indexOf('// ───', debut));
  assert.doesNotMatch(bloc, /telephone/);
  assert.doesNotMatch(bloc, /email/);
  assert.doesNotMatch(bloc, /date_naissance/);
  assert.doesNotMatch(bloc, /groupe_sanguin/);
});
