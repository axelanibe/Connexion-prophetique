// Tests carte physique optionnelle, modèle Apple.
// Aucune base, aucun serveur lancé. Les routes sont lues
// dans server.js pour prouver gardes, audit et migration.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  MONTANT_CARTE_PHYSIQUE_FCFA,
  STATUTS_CARTE_PHYSIQUE,
  transitionCartePhysiqueValide,
  peutMarquerCartePhysiquePrete,
  formaterDemandeCartePhysique,
  MIGRATION_CARTE_PHYSIQUE,
  MIGRATIONS_CARTE_PHYSIQUE_INDEX,
} from '../src/carte_physique.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const racine = path.join(dossier, '..');
const serveur = fs.readFileSync(path.join(racine, 'server.js'), 'utf8');
const migration = fs.readFileSync(
  path.join(racine, 'migrations/20261214_carte_physique.sql'),
  'utf8',
);

test('statuts exacts En attente, Prête, Retirée', () => {
  assert.deepEqual(STATUTS_CARTE_PHYSIQUE, [
    'en_attente',
    'prete',
    'retiree',
  ]);
  assert.equal(MONTANT_CARTE_PHYSIQUE_FCFA, 1000);
});

test('transitions structure sans saut ni retour', () => {
  assert.equal(transitionCartePhysiqueValide('en_attente', 'prete'), true);
  assert.equal(transitionCartePhysiqueValide('prete', 'retiree'), true);
  assert.equal(transitionCartePhysiqueValide('en_attente', 'retiree'), false);
  assert.equal(transitionCartePhysiqueValide('prete', 'en_attente'), false);
  assert.equal(transitionCartePhysiqueValide('retiree', 'prete'), false);
});

test('Prête exige paiement confirmé ou règlement siège validé', () => {
  assert.equal(
    peutMarquerCartePhysiquePrete({ paiementStatut: 'confirme' }),
    true,
  );
  assert.equal(
    peutMarquerCartePhysiquePrete({
      paiementStatut: '',
      reglementSiege: true,
    }),
    true,
  );
  assert.equal(
    peutMarquerCartePhysiquePrete({ paiementStatut: 'en_attente' }),
    false,
  );
  assert.equal(peutMarquerCartePhysiquePrete({ paiementStatut: '' }), false);
});

test('réponse sans montant, statuts lisibles', () => {
  const demande = formaterDemandeCartePhysique({
    id: 'id-test',
    statut: 'prete',
    paiement_id: 'paiement-test',
    paiement_statut: 'confirme',
    paiement_reference: 'CARTE-TEST',
    montant_fcfa: 1000,
    nom_complet: 'Jean Test',
    matricule: 'CP-JT-0001',
    etablissement: 'Abidjan',
  });
  assert.equal(demande.libelle_statut, 'Prête');
  assert.equal(demande.paiement_statut, 'confirme');
  assert.equal('montant_fcfa' in demande, false);
});

test('migration additive, une demande active, paiement unique', () => {
  assert.match(MIGRATION_CARTE_PHYSIQUE, /CREATE TABLE IF NOT EXISTS/);
  assert.match(MIGRATION_CARTE_PHYSIQUE, /en_attente.*prete.*retiree/s);
  assert.match(
    MIGRATIONS_CARTE_PHYSIQUE_INDEX.join('\n'),
    /ux_demandes_carte_physique_active/,
  );
  assert.match(
    MIGRATIONS_CARTE_PHYSIQUE_INDEX.join('\n'),
    /ux_demandes_carte_physique_paiement/,
  );
  assert.match(migration, /BEGIN;/);
  assert.match(migration, /COMMIT;/);
  assert.doesNotMatch(migration, /DROP TABLE|DELETE FROM|ALTER TABLE .* DROP/);
});

test('routes membre et admin gardées, audit présent', () => {
  assert.match(
    serveur,
    /app\.get\('\/moi\/carte-physique', \{ preHandler: membreG \}/,
  );
  assert.match(
    serveur,
    /app\.post\('\/moi\/carte-physique', \{ preHandler: membreG \}/,
  );
  assert.match(
    serveur,
    /app\.get\('\/admin\/cartes-physiques', \{ preHandler: guard\('admin_general', 'admin_etablissement'\) \}/,
  );
  assert.match(
    serveur,
    /app\.post\('\/admin\/cartes-physiques\/:id\/statut', \{ preHandler: guard\('admin_general', 'admin_etablissement'\) \}/,
  );
  assert.match(serveur, /exigerFonctionAdmin\(req, 'tresorier', 'responsable'\)/);
  assert.match(serveur, /carte_physique\.demande/);
  assert.match(serveur, /carte_physique\.\$\{b\.statut\}/);
  assert.match(serveur, /carte_numerique: \{ statut: 'active', gratuite: true \}/);
});

test('paiement carte reste physique et montant serveur imposé', () => {
  assert.match(serveur, /ne paie que la carte physique optionnelle/);
  assert.match(
    serveur,
    /Le montant de la carte physique et de la cotisation est de 1 000 FCFA/,
  );
});
