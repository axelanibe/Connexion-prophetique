// Tests lots C et D, 11 déc. 2026 : rôles visiteur, membre,
// accueil, structure, parcours d'inscription, notifications
// filtrées par rôle, QR de carte signé Ed25519 vérifiable
// hors ligne, cache d'accueil et présence hors ligne.
// Aides pures seulement, sans base. Les gardes des routes
// sont vérifiées sur le texte de server.js, comme les autres
// tests de non-régression du dépôt.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  estVisiteur,
  estMembreOuPlus,
  estStructure,
  estAccueil,
  notificationAutoriseePourRole,
  filtrerCategoriesPourRole,
  deciderParcoursInscription,
  demandeTraitablePar,
} from '../src/roles_acces.js';
import {
  clePubliqueCarteQr,
  signerCarteQr,
  verifierCarteQr,
  carteValideLe,
  formaterMembreCacheAccueil,
  validerPresenceAccueil,
} from '../src/carte_qr_signe.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

const SECRET = 'secret-de-test-au-moins-trente-deux-caracteres';
const MEMBRE = {
  matricule: 'CP-AA-2526',
  nom_complet: 'ANIBE AXEL',
  etablissement: 'ISPAM',
  valide_jusqua: '2027-12-11',
};

test('rôles : visiteur isolé, membre, accueil, structure', () => {
  assert.equal(estVisiteur('visiteur'), true);
  assert.equal(estMembreOuPlus('visiteur'), false);
  assert.equal(estMembreOuPlus('membre'), true);
  assert.equal(estMembreOuPlus('accueil'), true);
  assert.equal(estStructure('membre'), false);
  assert.equal(estStructure('accueil'), false);
  assert.equal(estStructure('admin_etablissement'), true);
  assert.equal(estStructure('admin_general'), true);
  assert.equal(estAccueil('accueil'), true);
  assert.equal(estAccueil('admin_general'), true);
  assert.equal(estAccueil('membre'), false);
  assert.equal(estAccueil('visiteur'), false);
  assert.equal(estMembreOuPlus(null), false);
  assert.equal(estMembreOuPlus('inconnu'), false);
});

test('notifications : visiteur public seulement, jamais cotisation', () => {
  assert.equal(notificationAutoriseePourRole('nouvelle_actualite', 'visiteur'), true);
  assert.equal(notificationAutoriseePourRole('nouvel_enseignement', 'visiteur'), true);
  assert.equal(notificationAutoriseePourRole('nouveau_camp', 'visiteur'), true);
  assert.equal(notificationAutoriseePourRole('cotisation_rappel', 'visiteur'), false);
  assert.equal(notificationAutoriseePourRole('paiement_valide', 'visiteur'), false);
  assert.equal(notificationAutoriseePourRole('nouveau_message', 'visiteur'), false);
  assert.equal(notificationAutoriseePourRole('type_inconnu', 'visiteur'), false);
  assert.equal(notificationAutoriseePourRole('cotisation_rappel', 'membre'), true);
  assert.deepEqual(
    filtrerCategoriesPourRole(['cotisation_rappel', 'nouvelle_actualite'], 'visiteur'),
    ['nouvelle_actualite'],
  );
  assert.deepEqual(
    filtrerCategoriesPourRole(['cotisation_rappel'], 'membre'),
    ['cotisation_rappel'],
  );
});

test('parcours Découvrir : visiteur, sans établissement exigé', () => {
  const d = deciderParcoursInscription({ parcours: 'decouvrir' });
  assert.equal(d.role, 'visiteur');
  assert.equal(d.demandeMembre, false);
  assert.equal(d.refus, null);
});

test('parcours Devenir membre : demande, établissement exigé', () => {
  const sans = deciderParcoursInscription({ parcours: 'membre' });
  assert.equal(sans.refus?.statut, 400);
  const avec = deciderParcoursInscription({
    parcours: 'membre',
    etablissement_id: '00000000-0000-4000-8000-000000000001',
  });
  assert.equal(avec.role, 'visiteur');
  assert.equal(avec.demandeMembre, true);
  assert.equal(avec.refus, null);
  const partenaire = deciderParcoursInscription({
    parcours: 'membre',
    fonction: 'Plateforme',
  });
  assert.equal(partenaire.refus, null);
});

test('parcours absent : ancien comportement gardé, invalide refusé', () => {
  const ancien = deciderParcoursInscription({});
  assert.equal(ancien.role, 'membre');
  assert.equal(ancien.demandeMembre, false);
  const invalide = deciderParcoursInscription({ parcours: 'vip' });
  assert.equal(invalide.refus?.statut, 400);
});

test('demande traitable : Bureau, périmètre établissement', () => {
  const demande = { statut: 'en_attente', etablissement_id: 'etab-1' };
  assert.equal(demandeTraitablePar(demande, { role: 'admin_general' }), true);
  assert.equal(
    demandeTraitablePar(demande, { role: 'admin_etablissement', etablissementAdminId: 'etab-1' }),
    true,
  );
  assert.equal(
    demandeTraitablePar(demande, { role: 'admin_etablissement', etablissementAdminId: 'etab-2' }),
    false,
  );
  assert.equal(demandeTraitablePar(demande, { role: 'membre' }), false);
  assert.equal(
    demandeTraitablePar({ statut: 'validee', etablissement_id: 'etab-1' }, { role: 'admin_general' }),
    false,
  );
});

test('QR signé : aller-retour, clé publique 32 octets', () => {
  const qr = signerCarteQr(SECRET, MEMBRE);
  assert.ok(qr.startsWith('CP1.'));
  const charge = verifierCarteQr(SECRET, qr);
  assert.deepEqual(charge, {
    m: 'CP-AA-2526',
    n: 'ANIBE AXEL',
    e: 'ISPAM',
    v: '2027-12-11',
  });
  const publique = Buffer.from(clePubliqueCarteQr(SECRET), 'base64url');
  assert.equal(publique.length, 32);
  // Même secret, même QR : la clé est dérivée, rien à stocker.
  assert.equal(signerCarteQr(SECRET, MEMBRE), qr);
});

test('QR signé : fausse carte rejetée', () => {
  const qr = signerCarteQr(SECRET, MEMBRE);
  const [prefixe, corps, signature] = qr.split('.');
  // Matricule retouché dans la charge, signature gardée.
  const fausseCharge = Buffer.from(JSON.stringify({
    m: 'CP-ZZ-9999', n: 'ANIBE AXEL', e: 'ISPAM', v: '2099-01-01',
  }), 'utf8').toString('base64url');
  assert.equal(verifierCarteQr(SECRET, `${prefixe}.${fausseCharge}.${signature}`), null);
  // Signature retouchée.
  const sig = Buffer.from(signature, 'base64url');
  sig[0] ^= 1;
  assert.equal(verifierCarteQr(SECRET, `${prefixe}.${corps}.${sig.toString('base64url')}`), null);
  // Autre secret, autre clé.
  assert.equal(verifierCarteQr('autre-secret-au-moins-trente-deux-caracteres', qr), null);
  // Ancien QR, adresse /verify, et textes libres.
  assert.equal(verifierCarteQr(SECRET, 'https://connexionprophetique.com/verify/CP-AA-2526'), null);
  assert.equal(verifierCarteQr(SECRET, 'CP-AA-2526'), null);
  assert.equal(verifierCarteQr(SECRET, ''), null);
  assert.equal(verifierCarteQr(null, qr), null);
  assert.equal(signerCarteQr('court', MEMBRE), null);
});

test('validité de carte : jour inclus, expirée ensuite', () => {
  const charge = verifierCarteQr(SECRET, signerCarteQr(SECRET, MEMBRE));
  assert.equal(carteValideLe(charge, '2027-12-11'), true);
  assert.equal(carteValideLe(charge, '2027-12-12'), false);
  assert.equal(carteValideLe(charge, 'pas-une-date'), false);
});

test('cache accueil : photo légère seulement, cotisation douce', () => {
  const ligne = formaterMembreCacheAccueil({
    matricule: 'CP-AA-2526',
    nom_complet: 'ANIBE AXEL',
    etablissement: 'ISPAM',
    photo_donnees: 'data:image/jpeg;base64,/9j/abc',
    valide_jusqua: '2027-12-11',
    cotisation_paiement_mois: false,
    cotisation_enregistree_mois: true,
  });
  assert.equal(ligne.photo, 'data:image/jpeg;base64,/9j/abc');
  assert.equal(ligne.cotisation_a_jour, true);
  const lourde = formaterMembreCacheAccueil({
    matricule: 'CP-AA-2526',
    photo_donnees: `data:image/jpeg;base64,${'a'.repeat(70 * 1024)}`,
  });
  assert.equal(lourde.photo, null);
  assert.equal(lourde.cotisation_a_jour, false);
});

test('présence hors ligne : validation bornée', () => {
  const maintenant = new Date('2026-12-11T20:00:00Z');
  const bonne = validerPresenceAccueil({
    id_local: '00000000-0000-4000-8000-000000000001',
    evenement_id: '00000000-0000-4000-8000-000000000002',
    matricule: 'cp-aa-2526',
    lieu: 'ISPAM',
    appareil: 'Téléphone accueil',
    scanne_le: '2026-12-11T18:30:00Z',
  }, maintenant);
  assert.equal(bonne.presence.matricule, 'CP-AA-2526');
  assert.equal(validerPresenceAccueil({ id_local: 'x' }, maintenant).refus, 'id_local invalide');
  const future = validerPresenceAccueil({
    id_local: '00000000-0000-4000-8000-000000000001',
    evenement_id: '00000000-0000-4000-8000-000000000002',
    matricule: 'CP-AA-2526',
    scanne_le: '2026-12-20T18:30:00Z',
  }, maintenant);
  assert.ok(future.refus);
  const ancienne = validerPresenceAccueil({
    id_local: '00000000-0000-4000-8000-000000000001',
    evenement_id: '00000000-0000-4000-8000-000000000002',
    matricule: 'CP-AA-2526',
    scanne_le: '2026-10-01T18:30:00Z',
  }, maintenant);
  assert.ok(ancienne.refus);
});

test('gardes serveur : visiteur hors routes sensibles, accueil seul au scan', () => {
  // Le visiteur n'est dans aucune garde membre ou structure.
  assert.ok(serveur.includes("const membreG = guard('membre', 'accueil', 'admin_general', 'admin_etablissement')"));
  assert.ok(serveur.includes("const compteG = guard('visiteur', 'membre', 'accueil', 'admin_general', 'admin_etablissement')"));
  assert.ok(serveur.includes("const accueilG = guard('accueil', 'admin_general', 'admin_etablissement')"));
  for (const route of [
    "app.post('/elections/:id/voter', { preHandler: membreG }",
    "app.get('/documents', { preHandler: membreG }",
    "app.get('/encadrement', { preHandler: membreG }",
    "app.get('/accueil/cache', { preHandler: accueilG }",
    "app.post('/accueil/presences', { preHandler: accueilG }",
    "app.get('/moi/carte-qr', { preHandler: membreG }",
    "app.post('/moi/demande-membre', { preHandler: compteG }",
    "app.get('/admin/demandes-adhesion', { preHandler: contenuG }",
  ]) {
    assert.ok(serveur.includes(route), route);
  }
  // Migration douce : valeurs ajoutées, défaut membre gardé.
  assert.ok(serveur.includes("ALTER TYPE role_utilisateur ADD VALUE IF NOT EXISTS 'visiteur'"));
  assert.ok(serveur.includes("ALTER TYPE role_utilisateur ADD VALUE IF NOT EXISTS 'accueil'"));
});
