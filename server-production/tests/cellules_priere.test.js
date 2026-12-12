// Tests lot E, 11 déc. 2026 : isolation par cellule de
// prière, présence visiteur, transfert et enregistrement
// validés par le Bureau national, activation par code,
// suspension et archivage. Aides pures et gardes des
// routes sur le texte de server.js, comme les lots C et D.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  statutCellule,
  cellulePublique,
  celluleGereable,
  transitionStatutCellule,
  perimetreCellule,
  peutVoirCelluleInterne,
  peutGererCellule,
  estPresenceVisiteur,
  peutMarquerPresenceCellule,
  peutSynchroniserPresence,
  normaliserTexteCellule,
  validerJoursHeuresPriere,
  validerDemandeEnregistrement,
  validerDemandeTransfert,
  demandeCelluleTraitablePar,
  transfertDu,
  formaterCodeCellule,
  normaliserCodeCellule,
  chargeQrRattachement,
  codeDepuisQrRattachement,
} from '../src/cellules_priere.js';
import { formaterMembreCacheAccueil } from '../src/carte_qr_signe.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');
const schema = fs.readFileSync(path.join(dossier, '..', 'schema.sql'), 'utf8');

const A = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const B = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';

test('statut par défaut actif, cellules existantes inchangées', () => {
  assert.equal(statutCellule(undefined), 'actif');
  assert.equal(statutCellule(null), 'actif');
  assert.equal(statutCellule('inconnu'), 'actif');
  assert.equal(cellulePublique('actif'), true);
  assert.equal(cellulePublique('suspendu'), false);
  assert.equal(cellulePublique('archive'), false);
  assert.equal(cellulePublique('en_attente_activation'), false);
  assert.equal(celluleGereable('actif'), true);
  assert.equal(celluleGereable('suspendu'), false);
});

test('transitions suspension réactivation archivage', () => {
  assert.equal(transitionStatutCellule('actif', 'suspendu'), true);
  assert.equal(transitionStatutCellule('suspendu', 'actif'), true);
  assert.equal(transitionStatutCellule('actif', 'archive'), true);
  assert.equal(transitionStatutCellule('suspendu', 'archive'), true);
  assert.equal(transitionStatutCellule('archive', 'actif'), false);
  assert.equal(transitionStatutCellule('en_attente_activation', 'actif'), false);
});

test('périmètre, visiteur aucune cellule interne', () => {
  assert.equal(perimetreCellule({ role: 'visiteur' }), undefined);
  assert.equal(perimetreCellule({ role: 'membre', membreEtablissementId: A }), A);
  assert.equal(perimetreCellule({ role: 'accueil', membreEtablissementId: B }), B);
  assert.equal(perimetreCellule({ role: 'admin_etablissement', eid: A }), A);
  assert.equal(perimetreCellule({ role: 'admin_general' }), null);
  assert.equal(peutVoirCelluleInterne({ role: 'visiteur' }, A), false);
  assert.equal(peutVoirCelluleInterne({ role: 'membre', membreEtablissementId: A }, B), false);
  assert.equal(peutVoirCelluleInterne({ role: 'membre', membreEtablissementId: A }, A), true);
  assert.equal(peutVoirCelluleInterne({ role: 'admin_general' }, B), true);
});

test('gestion locale seulement pour le responsable', () => {
  assert.equal(peutGererCellule({ role: 'admin_etablissement', eid: A }, A), true);
  assert.equal(peutGererCellule({ role: 'admin_etablissement', eid: A }, B), false);
  assert.equal(peutGererCellule({ role: 'membre', eid: A }, A), false);
  assert.equal(peutGererCellule({ role: 'admin_general' }, B), true);
});

test('présence visiteur, membre B chez la cellule A', () => {
  assert.equal(estPresenceVisiteur(B, A), true);
  assert.equal(estPresenceVisiteur(A, A), false);
  assert.equal(estPresenceVisiteur(null, A), false);
  assert.equal(estPresenceVisiteur(B, null), false);
  const activiteA = { type: 'activite_etablissement', etablissement_id: A };
  assert.equal(peutMarquerPresenceCellule({ role: 'admin_etablissement', eid: A }, B, activiteA), true);
  assert.equal(peutMarquerPresenceCellule({ role: 'admin_etablissement', eid: B }, B, activiteA), false);
  const camp = { type: 'evenement', etablissement_id: null };
  assert.equal(peutMarquerPresenceCellule({ role: 'admin_etablissement', eid: A }, B, camp), false);
  assert.equal(peutMarquerPresenceCellule({ role: 'admin_etablissement', eid: A }, null, camp), true);
  assert.equal(peutMarquerPresenceCellule({ role: 'admin_general' }, B, activiteA), true);
});

test('synchronisation accueil, sa cellule seulement', () => {
  const activiteA = { type: 'activite_etablissement', etablissement_id: A };
  assert.equal(peutSynchroniserPresence({ role: 'accueil', membreEtablissementId: A }, activiteA), true);
  assert.equal(peutSynchroniserPresence({ role: 'accueil', membreEtablissementId: B }, activiteA), false);
  assert.equal(peutSynchroniserPresence({ role: 'admin_etablissement', eid: A }, activiteA), true);
  assert.equal(peutSynchroniserPresence({ role: 'admin_general' }, activiteA), true);
  assert.equal(peutSynchroniserPresence({ role: 'accueil', membreEtablissementId: B }, { type: 'evenement', etablissement_id: null }), true);
});

test('cache accueil, cotisation de la cellule de l’agent seulement', () => {
  const ligne = {
    matricule: 'CP-AA-0001',
    nom_complet: 'MEMBRE B',
    etablissement: 'Cellule B',
    etablissement_id: B,
    valide_jusqua: '2027-12-11',
    cotisation_paiement_mois: false,
    cotisation_enregistree_mois: false,
  };
  const visiteur = formaterMembreCacheAccueil(ligne, A);
  assert.equal(visiteur.cotisation_a_jour, null);
  assert.equal(visiteur.etablissement_id, B);
  const sien = formaterMembreCacheAccueil(ligne, B);
  assert.equal(sien.cotisation_a_jour, false);
  const bureau = formaterMembreCacheAccueil(ligne, undefined);
  assert.equal(bureau.cotisation_a_jour, false);
});

test('doublon normalisé, accents et casse ignorés', () => {
  assert.equal(normaliserTexteCellule('  Céleste   Église '), 'celeste eglise');
  assert.equal(normaliserTexteCellule('ISPAM'), 'ispam');
});

test('jours et heures de prière validés', () => {
  const ok = validerJoursHeuresPriere([
    { jour: 3, heure: '19:00' },
    { jour: 1, heure: '18:30' },
    { jour: 1, heure: '18:30' },
  ]);
  assert.deepEqual(ok.creneaux, [
    { jour: 1, heure: '18:30' },
    { jour: 3, heure: '19:00' },
  ]);
  assert.ok(validerJoursHeuresPriere([{ jour: 8, heure: '18:30' }]).refus);
  assert.ok(validerJoursHeuresPriere([{ jour: 1, heure: '25:00' }]).refus);
  assert.deepEqual(validerJoursHeuresPriere(null).creneaux, []);
});

test('demande d’enregistrement complète exigée', () => {
  const ok = validerDemandeEnregistrement({
    nom: 'Cellule Grâce',
    lieu: 'Bingerville',
    adresse: 'Rue des Jardins',
    contact: '0700000000',
    jours_heures_priere: [{ jour: 5, heure: '19:00' }],
  });
  assert.equal(ok.demande.nom, 'Cellule Grâce');
  assert.ok(validerDemandeEnregistrement({ nom: 'X' }).refus);
  assert.ok(validerDemandeEnregistrement({
    nom: 'Cellule Grâce', lieu: 'Bingerville', adresse: '', contact: '07',
  }).refus);
});

test('demande de transfert, motif et date d’effet', () => {
  const jour = new Date('2026-12-11T10:00:00Z');
  const ok = validerDemandeTransfert(
    { motif: 'Déménagement à Bingerville', date_effet: '2027-01-01' }, jour);
  assert.equal(ok.demande.date_effet, '2027-01-01');
  assert.ok(validerDemandeTransfert({ motif: '' }, jour).refus);
  assert.ok(validerDemandeTransfert(
    { motif: 'Déménagement', date_effet: '2026-12-01' }, jour).refus);
  assert.ok(validerDemandeTransfert(
    { motif: 'Déménagement', date_effet: '2027-02-30' }, jour).refus);
});

test('validation Bureau national seulement', () => {
  const demande = { statut: 'en_attente' };
  assert.equal(demandeCelluleTraitablePar(demande, { role: 'admin_general' }), true);
  assert.equal(demandeCelluleTraitablePar(demande, { role: 'admin_etablissement' }), false);
  assert.equal(demandeCelluleTraitablePar({ statut: 'validee' }, { role: 'admin_general' }), false);
});

test('transfert dû à la date d’effet seulement', () => {
  const jour = new Date('2026-12-11T10:00:00Z');
  assert.equal(transfertDu({ statut: 'validee', date_effet: '2026-12-11' }, jour), true);
  assert.equal(transfertDu({ statut: 'validee', date_effet: '2026-12-20' }, jour), false);
  assert.equal(transfertDu({ statut: 'validee', date_effet: null }, jour), true);
  assert.equal(transfertDu({ statut: 'en_attente', date_effet: null }, jour), false);
  assert.equal(transfertDu(
    { statut: 'validee', date_effet: null, applique_le: '2026-12-11' }, jour), false);
});

test('codes de cellule et QR de rattachement', () => {
  const code = formaterCodeCellule([1, 2, 3, 4, 5, 6]);
  assert.match(code, /^CP-CELL-[A-Z2-9]{6}$/);
  assert.equal(formaterCodeCellule([1, 2]), null);
  assert.equal(normaliserCodeCellule(' cp-cell-abc234 '), 'CP-CELL-ABC234');
  assert.equal(chargeQrRattachement(code), `CP-CELLULE:${code}`);
  assert.equal(codeDepuisQrRattachement(`CP-CELLULE:${code}`), code);
  assert.equal(codeDepuisQrRattachement(code), code);
});

test('routes du lot E présentes avec leurs gardes', () => {
  for (const route of [
    "app.get('/moi/cellule', { preHandler: compteG }",
    "app.post('/moi/demande-transfert', { preHandler: membreG }",
    "app.post('/admin/demandes-transfert', { preHandler: contenuG }",
    "app.get('/admin/demandes-transfert', { preHandler: contenuG }",
    "app.post('/admin/demandes-transfert/:id/valider', { preHandler: adminG }",
    "app.post('/admin/demandes-transfert/:id/refuser', { preHandler: adminG }",
    "app.post('/cellules/demande-enregistrement', { preHandler: membreG }",
    "app.get('/admin/demandes-enregistrement', { preHandler: adminG }",
    "app.post('/admin/demandes-enregistrement/:id/valider', { preHandler: adminG }",
    "app.post('/admin/demandes-enregistrement/:id/refuser', { preHandler: adminG }",
    "app.post('/cellules/activer', { preHandler: membreG }",
    "app.get('/admin/cellules', { preHandler: contenuG }",
    "app.post('/admin/etablissements/:id/statut', { preHandler: adminG }",
  ]) {
    assert.ok(serveur.includes(route), route);
  }
});

test('isolation serveur, membres présences cotisations documents', () => {
  // Public, cellules actives seulement.
  assert.ok(serveur.includes("COALESCE(statut, 'actif') = 'actif'"));
  // Membres sans cellule, Bureau seulement.
  assert.ok(serveur.includes("inclure_sans_etablissement === '1' && req.user.role === 'admin_general'"));
  assert.ok(serveur.includes('r.etablissement_id !== req.user.eid'));
  // Transfert jamais direct depuis le profil.
  assert.ok(serveur.includes('demande_transfert: true'));
  assert.ok(!serveur.includes("UPDATE membres SET etablissement_id = $2 WHERE id = $1', [req.user.mid, trouve.id]"));
  // Présence visiteur gardée, cellule hôte.
  assert.ok(serveur.includes('etablissement_hote_id'));
  assert.ok(serveur.includes('estPresenceVisiteur(membre.etablissement_id, hoteId)'));
  // Document fichier, même visibilité que le détail.
  const fichier = serveur.slice(serveur.indexOf("app.get('/documents/:id/fichier'"));
  assert.ok(fichier.slice(0, 600).includes('await documentPourLecture(req, id)'));
  // Cotisation locale fermée quand la cellule est suspendue.
  assert.ok(serveur.includes('exigerCelluleGereable(m.etablissement_id)'));
  // Audit et notifications des demandes.
  assert.ok(serveur.includes("'cellule.transfert_demande'"));
  assert.ok(serveur.includes("'cellule.enregistrement_valide'"));
  assert.ok(serveur.includes("'cellule.statut'"));
  assert.ok(serveur.includes('notifierBureauNational'));
});

test('migrations idempotentes et schéma aligné', () => {
  for (const morceau of [
    'ADD COLUMN IF NOT EXISTS lieu text',
    "ADD COLUMN IF NOT EXISTS statut text NOT NULL DEFAULT 'actif'",
    'CREATE TABLE IF NOT EXISTS demandes_transfert_cellule',
    'CREATE TABLE IF NOT EXISTS demandes_enregistrement_cellule',
    'ALTER TABLE presences ADD COLUMN IF NOT EXISTS visiteur',
    'ALTER TABLE presences_accueil ADD COLUMN IF NOT EXISTS visiteur',
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
  assert.ok(schema.includes("statut      text NOT NULL DEFAULT 'actif'"));
  assert.ok(schema.includes('CREATE TABLE demandes_transfert_cellule'));
  assert.ok(schema.includes('CREATE TABLE demandes_enregistrement_cellule'));
});
