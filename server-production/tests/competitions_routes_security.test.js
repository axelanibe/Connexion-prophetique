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

test('Palmarès national : seules les compétitions terminées et homologuées sont retenues', () => {
  const debut = routes.indexOf("app.get('/classements-nationaux'");
  const fin = routes.indexOf("// Référentiel de délégations", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de palmarès national présente');
  const palmares = routes.slice(debut, fin);
  assert.ok(palmares.includes("{ preHandler: membreG }"), 'lecture réservée aux membres authentifiés');
  assert.ok(palmares.includes("c.statut = 'terminee'"), 'compétition terminée obligatoire');
  assert.ok(palmares.includes("c.statut_homologation = 'homologuee'"), 'homologation obligatoire');
  assert.ok(palmares.includes('c.compte_classement_national = true'), 'activation nationale obligatoire');
  assert.ok(palmares.includes('quiz_biblique: []') && palmares.includes('football: []'),
    'classements séparés par discipline');
});

test('Homologation : les résultats de quiz et les rencontres football doivent être finalisés', () => {
  const debut = routes.indexOf("app.post('/competitions/:id/soumettre-homologation'");
  const fin = routes.indexOf("app.patch('/competitions/:id/statut'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de soumission à homologation présente');
  const homologation = routes.slice(debut, fin);
  assert.ok(homologation.includes('competition_football_matchs'), 'contrôle des rencontres football');
  assert.ok(homologation.includes("statut <> 'valide'"), 'tous les scores doivent être validés');
  assert.ok(homologation.includes('competition_quiz_tentatives'), 'contrôle des tentatives quiz');
  assert.ok(homologation.includes('tentatives_actives'), 'aucune tentative ne doit rester active');
});


test('Homologation : une demande en attente ou homologuée verrouille les transitions de statut', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/statut'");
  const fin = routes.indexOf("app.get('/competitions/:id/quiz/administration/questions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de changement de statut présente');
  const statut = routes.slice(debut, fin);
  assert.ok(statut.includes("['en_attente', 'homologuee'].includes(competition.statut_homologation)"),
    'transition verrouillée pendant et après homologation');
  const soumission = routes.slice(
    routes.indexOf("app.post('/competitions/:id/soumettre-homologation'"),
    debut,
  );
  assert.ok(soumission.includes("competition.statut_homologation === 'en_attente'"),
    'une deuxième demande ne peut pas être déposée pendant une demande en cours');
});
