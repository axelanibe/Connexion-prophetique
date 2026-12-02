import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const routes = fs.readFileSync(
  path.join(dossier, '..', 'src', 'routes_competitions.js'),
  'utf8',
);

test('Quiz : les clés de correction exigent le droit competitions.modifier', () => {
  const debut = routes.indexOf("app.get('/competitions/:id/quiz/administration/questions'");
  const fin = routes.indexOf("app.get('/competitions/:id/quiz/questions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route privée et route participant présentes');
  const administration = routes.slice(debut, fin);
  assert.ok(
    administration.includes("await exigerPerimetre(req, 'competitions.modifier', competition);"),
    'droit de modification obligatoire',
  );
  assert.ok(administration.includes('reponse_correcte'), 'réponses attendues disponibles dans la seule route privée');
});

test('Quiz : la route participant ne sélectionne jamais les réponses attendues', () => {
  const debut = routes.indexOf("app.get('/competitions/:id/quiz/questions'");
  const fin = routes.indexOf("app.post('/competitions/:id/quiz/questions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route participant présente');
  const participant = routes.slice(debut, fin);
  assert.ok(participant.includes('publiee = true'), 'seules les questions publiées');
  assert.ok(!participant.includes('reponse_correcte'), 'aucune clé de correction dans la route participant');
  assert.ok(!participant.includes('reponses_acceptees'), 'aucune réponse courte attendue dans la route participant');
});
