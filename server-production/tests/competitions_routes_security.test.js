import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dossier = path.dirname(fileURLToPath(import.meta.url));
// Le lot 1 ne garde que le noyau. On agrège le module conservé
// pour garder les contrôles statiques de sécurité existants.
const routes = [
  'routes_competitions_core.js',
]
  .map((fichier) => fs.readFileSync(path.join(dossier, '..', 'src', fichier), 'utf8'))
  .join('\n');
const serverSchema = fs.readFileSync(
  path.join(dossier, '..', 'server.js'),
  'utf8',
);

test('Palmarès national : seules les compétitions terminées et homologuées sont retenues', () => {
  const debut = routes.indexOf("app.get('/classements-nationaux'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  assert.ok(debut >= 0 && fin > debut, 'route de palmarès national présente');
  const palmares = routes.slice(debut, fin);
  assert.ok(palmares.includes("{ preHandler: membreG }"), 'lecture réservée aux membres authentifiés');
  assert.ok(palmares.includes("c.statut = 'terminee'"), 'compétition terminée obligatoire');
  assert.ok(palmares.includes("c.statut_homologation = 'homologuee'"), 'homologation obligatoire');
  assert.ok(palmares.includes('c.compte_classement_national = true'), 'activation nationale obligatoire');
  assert.ok(palmares.includes('quiz_biblique: []') && palmares.includes('football: []'),
    'classements séparés par discipline');
});

test('Palmarès national : les filtres utilisent des paramètres PostgreSQL liés', () => {
  const debut = routes.indexOf("app.get('/classements-nationaux'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  const palmares = routes.slice(debut, fin);
  assert.ok(palmares.includes('c.saison_id = $${params.length}'), 'filtre saison paramétré');
  assert.ok(palmares.includes('c.discipline = $${params.length}'), 'filtre discipline paramétré');
  assert.ok(!palmares.includes('c.saison_id = ${params.length}'), 'aucune interpolation numérique SQL');
  assert.ok(!palmares.includes('c.discipline = ${params.length}'), 'aucune interpolation numérique SQL');
});

test('Palmarès national : le filtre de délégation est paramétré côté serveur', () => {
  const debut = routes.indexOf("app.get('/classements-nationaux'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  const palmares = routes.slice(debut, fin);
  assert.ok(palmares.includes('delegation_id: z.string().uuid().optional()'), 'identifiant de délégation validé');
  assert.ok(palmares.includes('c.delegation_id = $${params.length}'), 'filtre de délégation lié en paramètre SQL');
  assert.ok(palmares.includes('delegation_id: filtre.delegation_id ?? null'), 'filtre renvoyé dans la réponse');
});

test('Compétitions : les statuts terminée et annulée sont définitifs', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/statut'");
  const fin = routes.indexOf("app.get('/competitions/evenements/:id/synthese'", debut);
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
  const fin = routes.indexOf("app.get('/competitions/evenements/:id/synthese'", debut);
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


test('Homologation nationale : une décision exige une demande en attente et ne peut être traitée deux fois', () => {
  const debut = routes.indexOf("app.post('/admin/competitions/:id/homologation'");
  assert.ok(debut >= 0, 'route de décision nationale présente');
  // Cette route est la dernière du module : vérifier son bloc jusqu’à la fin
  // évite de couper prématurément sur une fermeture interne.
  const decision = routes.slice(debut);
  assert.ok(decision.includes("competition.statut_homologation !== 'en_attente'"),
    'une homologation directe sans demande préalable est refusée');
  assert.ok(decision.includes("WHERE id = $1 AND statut_homologation = 'en_attente'"),
    'la mise à jour est conditionnelle pour empêcher deux décisions concurrentes');
  assert.ok(decision.includes("if (!updated) throw httpError(409"),
    'une demande déjà traitée ne peut pas être décidée une seconde fois');
});

test('Synthèse Camp National : le lot 1 ne compte que les participants et les homologations', () => {
  const debut = routes.indexOf("app.get('/competitions/evenements/:id/synthese'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  assert.ok(debut >= 0 && fin > debut, 'route de synthèse présente');
  const synthese = routes.slice(debut, fin);
  assert.ok(synthese.includes('participants_competition'), 'compteur des participants présent');
  for (const absent of [
    'competition_quiz_tentatives',
    'competition_quiz_contestations',
    'competition_football_matchs',
    'competition_qualifications',
    'resultats_quiz_soumis',
    'decisions_qualification',
  ]) {
    assert.ok(!synthese.includes(absent), 'absent du lot 1 : ' + absent);
  }
});
