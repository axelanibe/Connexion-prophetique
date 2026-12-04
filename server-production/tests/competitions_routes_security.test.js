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
  'routes_competitions_football.js',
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

test('Qualifications nationales : registre et décisions réservés à admin_general et fondés sur une participation vérifiée', () => {
  const debutLecture = routes.indexOf("app.get('/competitions/saisons/:id/qualifications'");
  const debutEcriture = routes.indexOf("app.post('/competitions/saisons/:id/qualifications'");
  const fin = routes.indexOf('// Synthèse administrative des épreuves rattachées au Camp National', debutEcriture);
  assert.ok(debutLecture >= 0 && debutEcriture > debutLecture && fin > debutEcriture,
    'routes de lecture et de décision présentes');
  const lecture = routes.slice(debutLecture, debutEcriture);
  const ecriture = routes.slice(debutEcriture, fin);
  assert.ok(lecture.includes('{ preHandler: adminG }'), 'consultation réservée à admin_general');
  assert.ok(ecriture.includes('{ preHandler: adminG }'), 'décision réservée à admin_general');
  assert.ok(ecriture.includes("competition.statut_homologation !== 'homologuee'"),
    'une source non homologuée ne peut pas qualifier');
  assert.ok(ecriture.includes('competition_quiz_tentatives') && ecriture.includes('competition_football_matchs'),
    'participation réelle vérifiée selon la discipline');
  assert.ok(ecriture.includes('competition.qualification.'), 'chaque décision est auditée');
  assert.ok(!ecriture.includes('ORDER BY score') && !ecriture.includes('ROW_NUMBER()'),
    'aucun quota ou classement automatique de candidats');
});

test('Synthèse Camp National : les compteurs de suivi sont distincts et non décisionnels', () => {
  const debut = routes.indexOf("app.get('/competitions/evenements/:id/synthese'");
  const fin = routes.indexOf('// Référentiel de délégations', debut);
  assert.ok(debut >= 0 && fin > debut, 'route de synthèse présente');
  const synthese = routes.slice(debut, fin);
  assert.ok(synthese.includes('participants_competition'), 'compteur des participants présent');
  for (const compteur of [
    'resultats_quiz_soumis',
    'tentatives_quiz_en_cours',
    'contestations_quiz_en_attente',
    'competition_football_matchs',
    'rencontres_validees',
    'rencontres_non_resolues',
    'decisions_qualification',
  ]) {
    assert.ok(synthese.includes(compteur), 'compteur présent : ' + compteur);
  }
  assert.ok(synthese.includes('FROM competition_qualifications q'),
    'le total des décisions est issu du registre officiel');
  assert.ok(synthese.includes('q.competition_id = c.id'),
    'les décisions sont agrégées par épreuve');
});

test('Football : la feuille de match est limitée aux joueurs actifs de la bonne équipe', () => {
  const debut = routes.indexOf("app.put('/competitions/:id/football/matchs/:matchId/equipes/:equipeId/feuille'");
  const fin = routes.indexOf("app.post('/competitions/:id/football/matchs'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de composition par équipe présente');
  const feuille = routes.slice(debut, fin);
  assert.ok(feuille.includes("await exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'gestionnaire autorisé obligatoire');
  assert.ok(feuille.includes("statut !== 'planifie'"), 'feuille verrouillée après soumission du score');
  assert.ok(feuille.includes('competition_football_joueurs') && feuille.includes('actif = true'),
    'joueurs actifs uniquement');
  assert.ok(feuille.includes('new Set(ids).size !== ids.length'), 'doublons refusés');
  assert.ok(feuille.includes('competition.football.feuille.modifiee'), 'modification auditée');
});

test('Football : la feuille de match dispose de clés étrangères composites de périmètre', () => {
  const debut = serverSchema.indexOf('CREATE TABLE IF NOT EXISTS competition_football_feuilles_match');
  const fin = serverSchema.indexOf('ix_competition_football_feuille_match', debut);
  assert.ok(debut >= 0 && fin > debut, 'table de feuille de match créée');
  const definition = serverSchema.slice(debut, fin);
  assert.ok(definition.includes('fk_competition_football_feuille_match_scope'));
  assert.ok(definition.includes('fk_competition_football_feuille_equipe_scope'));
  assert.ok(definition.includes('fk_competition_football_feuille_joueur_scope'));
});

test('Football : les événements exigent une rencontre planifiée et des joueurs inscrits sur la feuille', () => {
  const debut = routes.indexOf("app.post('/competitions/:id/football/matchs/:matchId/evenements'");
  const fin = routes.indexOf("app.patch('/competitions/:id/football/matchs/:matchId/score'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de création des événements présente');
  const evenement = routes.slice(debut, fin);
  assert.ok(evenement.includes("await exigerPerimetre(req, 'competitions.football.gerer', competition);"));
  assert.ok(evenement.includes("statut = 'planifie'"), 'événement uniquement avant soumission du résultat');
  assert.ok(evenement.includes('competition_football_feuilles_match'), 'joueurs présents sur la feuille obligatoires');
  assert.ok(evenement.includes('joueur_remplace_id'), 'remplacement contrôlé');
  assert.ok(evenement.includes('competition.football.evenement.ajoute'), 'événement audité');
});

test('Football : les événements sont cloisonnés par compétition, équipe et effectif', () => {
  const debut = serverSchema.indexOf('CREATE TABLE IF NOT EXISTS competition_football_evenements');
  const fin = serverSchema.indexOf('ix_competition_football_evenements_match', debut);
  assert.ok(debut >= 0 && fin > debut, 'table des événements créée');
  const definition = serverSchema.slice(debut, fin);
  assert.ok(definition.includes('fk_competition_football_evenement_match_scope'));
  assert.ok(definition.includes('fk_competition_football_evenement_equipe_scope'));
  assert.ok(definition.includes('fk_competition_football_evenement_joueur_scope'));
  assert.ok(definition.includes('fk_competition_football_evenement_joueur_remplace_scope'));
});

test('Football : statistiques individuelles limitées aux rencontres validées et sans double comptage', () => {
  const debut = routes.indexOf("app.get('/competitions/:id/football/joueurs/:joueurId/statistiques'");
  const fin = routes.indexOf("app.get('/competitions/:id/football/classement'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de statistiques individuelles présente');
  const statistiques = routes.slice(debut, fin);
  assert.ok(statistiques.includes("mf.statut = 'valide'"), 'seules les rencontres validées comptent');
  assert.ok(statistiques.includes('count(DISTINCT ev.id)'), 'événements non multipliés par les jointures');
  assert.ok(statistiques.includes('feuilles_validees'), 'présences décrites comme feuilles validées');
  assert.ok(statistiques.includes('cartons_jaunes') && statistiques.includes('cartons_rouges'));
  assert.ok(statistiques.includes('entrees') && statistiques.includes('sorties'));
  assert.ok(statistiques.includes('j.competition_id = $2'), 'joueur cloisonné à la compétition');
});

test('Football : la programmation est modifiable uniquement avant la soumission du résultat', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/football/matchs/:matchId'");
  const fin = routes.indexOf("app.get('/competitions/:id/football/matchs/:matchId/evenements'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de modification de programmation présente');
  const programmation = routes.slice(debut, fin);
  assert.ok(programmation.includes("exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'modification réservée au gestionnaire de la compétition');
  assert.ok(programmation.includes("statut = 'planifie'"),
    'une rencontre déjà soumise, contestée ou validée est verrouillée');
  assert.ok(programmation.includes('journee = $3') && programmation.includes('date_prevue = $4') && programmation.includes('lieu = $5'),
    'journée, date et lieu sont mis à jour par paramètres liés');
  assert.ok(programmation.includes('competition.football.match.programmation.modifiee'),
    'modification inscrite au journal d’audit');
});

test('Football : édition des équipes et retrait logique des joueurs protégés', () => {
  const equipeDebut = routes.indexOf("app.patch('/competitions/:id/football/equipes/:equipeId'");
  const joueursDebut = routes.indexOf("app.delete('/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId'");
  const matchsDebut = routes.indexOf("app.get('/competitions/:id/football/matchs'");
  assert.ok(equipeDebut >= 0 && joueursDebut > equipeDebut && matchsDebut > joueursDebut,
    'routes d’édition équipe et de retrait joueur présentes');
  const edition = routes.slice(equipeDebut, joueursDebut);
  assert.ok(edition.includes("exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'édition équipe réservée au gestionnaire');
  assert.ok(edition.includes('validerEquipeFootball'), 'validation métier équipe réutilisée');
  const retrait = routes.slice(joueursDebut, matchsDebut);
  assert.ok(retrait.includes("exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'retrait joueur réservé au gestionnaire');
  assert.ok(retrait.includes("SET actif = false"), 'retrait logique sans suppression de l’historique');
  assert.ok(retrait.includes("m.statut = 'planifie'"), 'retrait bloqué si une feuille de match planifiée utilise le joueur');
  assert.ok(retrait.includes('competition.football.joueur.retiré'), 'retrait journalisé');
});

test('Football : modification du numéro et poste sans réécrire les statistiques historiques', () => {
  const debut = routes.indexOf("app.patch('/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId'");
  const fin = routes.indexOf("// Retrait logique", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de modification de joueur présente');
  const modification = routes.slice(debut, fin);
  assert.ok(modification.includes("exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'modification réservée au gestionnaire');
  assert.ok(modification.includes('validerCompositionFootball'), 'validation du numéro et du poste réutilisée');
  assert.ok(modification.includes('competition_football_feuilles_match') && modification.includes('competition_football_evenements'),
    'les joueurs déjà apparus dans un match conservent leur fiche historique');
  assert.ok(modification.includes('competition.football.joueur.modifie'), 'modification auditée');
});

test('Football : le cycle de vie du score impose soumission, contestation et validation séparées', () => {
  const debutSoumission = routes.indexOf("app.patch('/competitions/:id/football/matchs/:matchId/score'");
  const finSoumission = routes.indexOf("app.post('/admin/competitions/:id/football/matchs/:matchId/valider'", debutSoumission);
  assert.ok(debutSoumission >= 0 && finSoumission > debutSoumission, 'route de soumission présente');
  const soumission = routes.slice(debutSoumission, finSoumission);
  assert.ok(soumission.includes("exigerPerimetre(req, 'competitions.football.gerer', competition);"),
    'seul un gestionnaire du périmètre peut soumettre');
  assert.ok(soumission.includes('z.number().int().min(0).max(99)'),
    'les deux scores sont des entiers bornés');
  assert.ok(soumission.includes("statut IN ('planifie','conteste')"),
    'seuls un match planifié ou contesté peut être soumis');
  assert.ok(soumission.includes("statut = 'soumis'") && soumission.includes('motif_contestation = NULL'),
    'la nouvelle soumission efface le motif de contestation et repasse à soumis');
  assert.ok(soumission.includes('competition.football.score.soumis'), 'soumission auditée');

  const debutValidation = routes.indexOf("app.post('/admin/competitions/:id/football/matchs/:matchId/valider'");
  const finValidation = routes.indexOf("app.post('/admin/competitions/:id/football/matchs/:matchId/contester'", debutValidation);
  const validation = routes.slice(debutValidation, finValidation);
  assert.ok(validation.includes('{ preHandler: adminG }'), 'validation réservée à admin_general');
  assert.ok(validation.includes("statut = 'soumis'"), 'seul un score soumis peut être validé');
  assert.ok(validation.includes('competition.football.score.valide'), 'validation auditée');

  const debutContestation = routes.indexOf("app.post('/admin/competitions/:id/football/matchs/:matchId/contester'");
  const finContestation = routes.indexOf('// Statistiques individuelles', debutContestation);
  const contestation = routes.slice(debutContestation, finContestation);
  assert.ok(contestation.includes('{ preHandler: adminG }'), 'contestation réservée à admin_general');
  assert.ok(contestation.includes("z.string().trim().min(5).max(1000)"),
    'motif de contestation obligatoire et borné');
  assert.ok(contestation.includes("statut = 'soumis'"), 'seul un score soumis peut être contesté');
  assert.ok(contestation.includes("statut = 'conteste'"), 'le score contesté est exclu du classement');
  assert.ok(contestation.includes('competition.football.score.conteste'), 'contestation auditée');
});

test('Football : le classement de compétition ne retient que les scores validés', () => {
  const debut = routes.indexOf("app.get('/competitions/:id/football/classement'");
  const fin = routes.indexOf('// Palmarès national', debut);
  assert.ok(debut >= 0 && fin > debut, 'route de classement football présente');
  const classement = routes.slice(debut, fin);
  assert.ok(classement.includes("statut = 'valide'"),
    'les scores soumis ou contestés ne rapportent aucun point');
  assert.ok(classement.includes('calculerClassementFootball'),
    'le barème centralisé est réutilisé');
});

test('Homologation : les rencontres football doivent être finalisées', () => {
  const debut = routes.indexOf("app.post('/competitions/:id/soumettre-homologation'");
  const fin = routes.indexOf("app.patch('/competitions/:id/statut'", debut);
  assert.ok(debut >= 0 && fin > debut, 'route de soumission à homologation présente');
  const homologation = routes.slice(debut, fin);
  assert.ok(homologation.includes('competition_football_matchs'), 'contrôle des rencontres football');
  assert.ok(homologation.includes("statut <> 'valide'"), 'tous les scores doivent être validés');
});
