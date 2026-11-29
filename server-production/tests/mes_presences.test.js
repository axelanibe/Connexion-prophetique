// Tests Mes présences, 28 nov. 2026.
//
// Vérification statique de la route GET /moi/presences dans
// server.js : lecture seule, pour le membre connecté, nom et
// date de l'activité, méthode et statut. L'intégration contre
// une base de test exigerait TEST_DATABASE_URL, comme pour
// les autres routes membres.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

test('route : GET /moi/presences existe, réservée au membre', () => {
  assert.ok(
    serveur.includes("app.get('/moi/presences', { preHandler: membreG }"),
  );
});

test('route : ne renvoie que les présences du membre connecté', () => {
  assert.ok(serveur.includes('WHERE p.membre_id = $1'));
  assert.ok(
    serveur.includes('if (req.user.mid == null) return [];'),
  );
});

test('route : nom et date de l’activité, par jointure', () => {
  assert.ok(serveur.includes('COALESCE(e.nom, a.titre) AS activite_nom'));
  assert.ok(serveur.includes('e.date_debut AS activite_date'));
  assert.ok(serveur.includes('LEFT JOIN evenements e ON e.id = p.activite_id'));
  assert.ok(
    serveur.includes(
      'LEFT JOIN activites_etablissement a ON a.id = p.activite_id',
    ),
  );
});

test('route : lecture seule, triée par date de scan, 200 au plus', () => {
  assert.ok(serveur.includes('ORDER BY p.scanne_le DESC LIMIT 200'));
});
