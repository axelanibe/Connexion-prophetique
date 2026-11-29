// Tests du studio actualités, 28 nov. 2026.
//
// Partie pure seulement : validateurs et formateur du module
// src/actualites_studio.js, sans serveur ni base, comme
// neuf_points.test.js. Les routes sont vérifiées par présence
// dans server.js, ci-dessous. La partie intégration (routes
// contre une base de test) exigerait TEST_DATABASE_URL, comme
// pour les stories et les témoignages.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CATEGORIES_ACTUALITE,
  AUDIENCES_ACTUALITE,
  LIBELLES_AUDIENCE_ACTUALITE,
  validerPublicationStudio,
  formaterActualiteStudio,
} from '../src/actualites_studio.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// ── Listes fermées ─────────────────────────────────────────────
test('catégories : les 5 du studio, audiences : les 4 du studio', () => {
  assert.deepEqual(CATEGORIES_ACTUALITE, [
    'Actualité',
    'Enseignement',
    'Vie de l’église',
    'Jeunesse & Campus',
    'Urgence',
  ]);
  assert.deepEqual(AUDIENCES_ACTUALITE, [
    'tous',
    'responsables',
    'jeunes',
    'parents',
  ]);
  assert.equal(LIBELLES_AUDIENCE_ACTUALITE.tous, 'Tous les membres');
  assert.equal(
    LIBELLES_AUDIENCE_ACTUALITE.responsables,
    'Responsables & Ouvriers',
  );
  assert.equal(LIBELLES_AUDIENCE_ACTUALITE.jeunes, 'Jeunes & Étudiants');
  assert.equal(LIBELLES_AUDIENCE_ACTUALITE.parents, 'Parents');
});

// ── Validation ─────────────────────────────────────────────────
test('validerPublicationStudio : tout vide, rien à refuser', () => {
  assert.equal(validerPublicationStudio({}), null);
  assert.equal(
    validerPublicationStudio({
      categorie: 'Urgence',
      audience: 'parents',
      epingle: true,
      brouillon: false,
      notifier: true,
      date_evenement: '2099-12-24T19:00:00.000Z',
      lieu_evenement: 'Abidjan',
    }),
    null,
  );
});

test('validerPublicationStudio : catégorie et audience hors liste', () => {
  assert.equal(validerPublicationStudio({ categorie: 'Sport' }).statut, 400);
  assert.equal(validerPublicationStudio({ audience: 'tous!' }).statut, 400);
  assert.equal(validerPublicationStudio({ epingle: 'oui' }).statut, 400);
  assert.equal(validerPublicationStudio({ brouillon: 1 }).statut, 400);
  assert.equal(validerPublicationStudio({ notifier: 'non' }).statut, 400);
});

test('validerPublicationStudio : événement passé ou lieu trop long', () => {
  assert.equal(
    validerPublicationStudio({ date_evenement: '2020-01-01T00:00:00.000Z' })
      .statut,
    400,
  );
  assert.equal(
    validerPublicationStudio({ date_evenement: 'pas-une-date' }).statut,
    400,
  );
  assert.equal(
    validerPublicationStudio({ lieu_evenement: 'x'.repeat(201) }).statut,
    400,
  );
  assert.equal(
    validerPublicationStudio({ lieu_evenement: 'x'.repeat(200) }),
    null,
  );
});

// ── Formatage ──────────────────────────────────────────────────
test('formaterActualiteStudio : champs du studio, défauts sains', () => {
  const f = formaterActualiteStudio({
    id: '11111111-1111-4111-8111-111111111111',
    etablissement_id: null,
    titre: 'SOIRÉE',
    texte: 'Texte.',
    image_id: null,
    categorie: null,
    epingle: null,
    brouillon: null,
    audience: null,
    date_evenement: null,
    lieu_evenement: null,
    notifier: null,
    publiee_le: new Date('2026-11-28T20:00:00.000Z'),
    programmee_le: null,
  });
  assert.equal(f.categorie, 'Actualité');
  assert.equal(f.epingle, false);
  assert.equal(f.brouillon, false);
  assert.equal(f.audience, 'tous');
  assert.equal(f.date_evenement, null);
  assert.equal(f.lieu_evenement, null);
  assert.equal(f.notifier, true);
  assert.equal(f.publiee_le, '2026-11-28T20:00:00.000Z');
});

// ── Présence des routes et des colonnes ────────────────────────
test('routes : création et modification acceptent les champs du studio', () => {
  assert.ok(serveur.includes("categorie: z.enum(CATEGORIES_ACTUALITE)"));
  assert.ok(serveur.includes("audience: z.enum(AUDIENCES_ACTUALITE)"));
  assert.ok(serveur.includes('epingle: z.boolean()'));
  assert.ok(serveur.includes('brouillon: z.boolean()'));
  assert.ok(serveur.includes('date_evenement: opt(dateHeure)'));
  assert.ok(serveur.includes('lieu_evenement: opt(z.string().trim().max(200))'));
  assert.ok(serveur.includes('notifier: z.boolean()'));
});

test('routes : le fil membre exclut les brouillons, épinglés en tête', () => {
  assert.ok(
    serveur.includes('COALESCE(brouillon, false) = false ORDER BY epingle DESC, publiee_le DESC LIMIT 100'),
  );
});

test('migrations : les colonnes du studio sont créées au démarrage', () => {
  assert.ok(
    serveur.includes(
      "ALTER TABLE actualites ADD COLUMN IF NOT EXISTS categorie text NOT NULL DEFAULT 'Actualité'",
    ),
  );
  assert.ok(
    serveur.includes(
      'ALTER TABLE actualites ADD COLUMN IF NOT EXISTS epingle boolean NOT NULL DEFAULT true',
    ),
  );
  assert.ok(
    serveur.includes(
      'ALTER TABLE actualites ADD COLUMN IF NOT EXISTS brouillon boolean NOT NULL DEFAULT false',
    ),
  );
  assert.ok(
    serveur.includes(
      "ALTER TABLE actualites ADD COLUMN IF NOT EXISTS audience text NOT NULL DEFAULT 'tous'",
    ),
  );
  assert.ok(
    serveur.includes(
      'ALTER TABLE actualites ADD COLUMN IF NOT EXISTS date_evenement timestamptz',
    ),
  );
  assert.ok(
    serveur.includes(
      'ALTER TABLE actualites ADD COLUMN IF NOT EXISTS lieu_evenement text',
    ),
  );
  assert.ok(
    serveur.includes(
      'ALTER TABLE actualites ADD COLUMN IF NOT EXISTS notifier boolean NOT NULL DEFAULT true',
    ),
  );
});

test('tâche de fond : les programmées dues sautent brouillons et sans notification', () => {
  assert.ok(
    serveur.includes(
      'COALESCE(brouillon, false) = false AND COALESCE(notifier, true) = true',
    ),
  );
});
