import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
// Les déclarations sont désormais réparties par domaine. On agrège les
// modules pour conserver les contrôles statiques de sécurité existants.
const routes = [
  'routes_competitions_core.js',
  'routes_competitions_quiz.js',
]
  .map((fichier) => fs.readFileSync(path.join(dossier, '..', 'src', fichier), 'utf8'))
  .join('\n');
const serverSchema = fs.readFileSync(
  path.join(dossier, '..', 'server.js'),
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

test('Homologation : les résultats de quiz doivent être finalisés', () => {
  const debut = routes.indexOf("app.post('/competitions/:id/soumettre-homologation'");
  const fin = routes.indexOf("app.patch('/competitions/:id/statut'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de soumission à homologation présente');
  const homologation = routes.slice(debut, fin);
  assert.ok(homologation.includes('competition_quiz_tentatives'), 'contrôle des tentatives quiz');
  assert.ok(homologation.includes('tentatives_actives'), 'aucune tentative ne doit rester active');
});


test('Compétitions : les statuts terminée et annulée sont définitifs', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/statut'");
  const fin = routes.indexOf("app.get('/competitions/:id/quiz/administration/questions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de changement de statut présente');
  const statut = routes.slice(debut, fin);
  assert.ok(statut.includes("['terminee', 'annulee'].includes(verrou.competition_statut)"),
    'les états terminés et annulés sont traités comme définitifs');
  assert.ok(statut.includes('b.statut !== verrou.competition_statut'),
    'aucune réouverture ou transformation d’un état terminal');
  assert.ok(statut.includes('WHERE id = $1 AND statut = $3'),
    'mise à jour conditionnée par le statut verrouillé');
  assert.ok(statut.includes('Le statut de la compétition a changé'),
    'conflit concurrent signalé sans écrasement');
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


test('Archives : seules les saisons peuvent être archivées par l’administration générale', () => {
  const debut = routes.indexOf("app.patch('/competitions/saisons/:id/statut'");
  const fin = routes.indexOf("app.post('/competitions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de statut de saison présente');
  const archivage = routes.slice(debut, fin);
  assert.ok(archivage.includes('{ preHandler: adminG }'), 'archivage réservé à admin_general');
  assert.ok(archivage.includes("z.enum(['ouverte', 'cloturee', 'archivee'])"),
    'seuls les statuts de saison autorisés sont acceptés');
  assert.ok(archivage.includes('competition.saison.statut.modifie'), 'action inscrite au journal d’audit');
  assert.ok(archivage.includes("saison.statut === 'archivee' && b.statut !== 'archivee'"),
    'une saison archivée ne peut pas être réouverte par une transition de statut');
  assert.ok(!archivage.includes('DELETE FROM'), 'aucune donnée de saison n’est supprimée');
});

test('Archives : les saisons archivées et leurs compétitions terminées restent consultables', () => {
  const debutSaisons = routes.indexOf("app.get('/competitions/saisons'");
  const finSaisons = routes.indexOf("app.post('/competitions/saisons'", debutSaisons);
  const listeSaisons = routes.slice(debutSaisons, finSaisons);
  assert.ok(listeSaisons.includes('statut'), 'le statut archivee reste visible dans la liste des saisons');

  const debutCompetitions = routes.indexOf("app.get('/competitions'");
  const finCompetitions = routes.indexOf("app.get('/competitions/:id'", debutCompetitions);
  const listeCompetitions = routes.slice(debutCompetitions, finCompetitions);
  assert.ok(listeCompetitions.includes("c.statut IN ('ouverte','en_cours','terminee')"),
    'les compétitions terminées restent consultables');
  assert.ok(!listeCompetitions.includes("s.statut <> 'archivee'"),
    'une saison archivée ne masque pas ses compétitions');
});


test('Quiz : modifier et supprimer une question uniquement avant la première tentative', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/quiz/questions/:questionId'");
  const fin = routes.indexOf("app.patch('/competitions/:id/quiz/questions/:questionId/publication'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de modification présente');
  const modification = routes.slice(debut, fin);
  assert.ok(modification.includes("exigerPerimetre(req, 'competitions.modifier'"), 'modification réservée au gestionnaire');
  assert.ok(modification.includes('competition_quiz_tentatives'), 'modification verrouillée après une tentative');
  assert.ok(modification.includes('validerQuestionQuiz(b)'), 'validation métier réutilisée');
  assert.ok(modification.includes('competition.quiz.question.modifiee'), 'modification auditée');

  const suppressionDebut = routes.indexOf("app.delete('/competitions/:id/quiz/questions/:questionId'");
  const suppressionFin = routes.indexOf("app.patch('/competitions/:id/quiz/questions/:questionId/publication'", suppressionDebut);
  assert.ok(suppressionDebut >= 0 && suppressionFin > suppressionDebut, 'route de suppression présente');
  const suppression = routes.slice(suppressionDebut, suppressionFin);
  assert.ok(suppression.includes("exigerPerimetre(req, 'competitions.modifier'"), 'suppression réservée au gestionnaire');
  assert.ok(suppression.includes('competition_quiz_tentatives'), 'suppression verrouillée après une tentative');
  assert.ok(suppression.includes('competition.quiz.question.supprimee'), 'suppression auditée');
});

test('Homologation nationale : une décision exige une demande en attente et ne peut être traitée deux fois', () => {
  const debut = routes.indexOf("app.post('/admin/competitions/:id/homologation'");
  const fin = routes.indexOf("app.get('/competitions/:id/quiz/administration/questions'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de décision nationale présente');
  const decision = routes.slice(debut, fin);
  assert.ok(decision.includes("competition.statut_homologation !== 'en_attente'"),
    'une homologation directe sans demande préalable est refusée');
  assert.ok(decision.includes("WHERE id = $1 AND statut_homologation = 'en_attente'"),
    'la mise à jour est conditionnelle pour empêcher deux décisions concurrentes');
  assert.ok(decision.includes("if (!updated) throw httpError(409"),
    'une demande déjà traitée ne peut pas être décidée une seconde fois');
});

test('Synthèse Camp National : les compteurs de suivi quiz sont distincts et non décisionnels', () => {
  const debut = routes.indexOf("app.get('/competitions/evenements/:id/synthese'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  assert.ok(debut >= 0 && fin > debut, 'route de synthèse présente');
  const synthese = routes.slice(debut, fin);
  assert.ok(synthese.includes('participants_competition'), 'compteur des participants présent');
  for (const compteur of [
    'resultats_quiz_soumis',
    'tentatives_quiz_en_cours',
    'contestations_quiz_en_attente',
  ]) {
    assert.ok(synthese.includes(compteur), 'compteur présent : ' + compteur);
  }
  for (const absent of [
    'competition_football_matchs',
    'competition_qualifications',
    'rencontres_validees',
    'rencontres_non_resolues',
    'decisions_qualification',
  ]) {
    assert.ok(!synthese.includes(absent), 'absent du lot 2 : ' + absent);
  }
});
