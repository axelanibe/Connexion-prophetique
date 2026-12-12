// Tests Jeux bibliques, 11 déc. 2026. Aides pures, seed et
// gardes texte sur les routes, sans serveur ni base.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  niveauPalier,
  tempsLimitePalier,
  niveauSecuritePalier,
  gagnantDuel,
  moyenneDefi,
  expirationInvitation,
  heuresCalmes,
  pourcentagesAide,
  pourcentagesPublicNeutres,
  niveauDepuisPoints,
  referenceValide,
  codeCourt,
  melanger,
  MIGRATIONS_JEUX,
  semerQuestionsJeuxSiVide,
} from '../src/jeux_bibliques.js';
import { QUESTIONS_JEUX_SEED } from '../src/jeux_questions_seed.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const lire = (relatif) => readFileSync(path.join(dossier, relatif), 'utf8');
const moduleTexte = lire('../src/jeux_bibliques.js');
const serveurTexte = lire('../server.js');
const schemaTexte = lire('../schema.sql');
const competitionsTexte = lire('../src/routes_competitions.js');

test('palier, niveau et temps limite par rang', () => {
  assert.equal(niveauPalier(1), 'débutant');
  assert.equal(niveauPalier(5), 'débutant');
  assert.equal(niveauPalier(6), 'moyen');
  assert.equal(niveauPalier(10), 'moyen');
  assert.equal(niveauPalier(11), 'avancé');
  assert.equal(niveauPalier(15), 'avancé');
  assert.equal(tempsLimitePalier(1), 30);
  assert.equal(tempsLimitePalier(5), 30);
  assert.equal(tempsLimitePalier(6), 45);
  assert.equal(tempsLimitePalier(10), 45);
  assert.equal(tempsLimitePalier(11), 60);
  assert.equal(tempsLimitePalier(15), 60);
});

test('palier, sécurité 5 et 10 après échec', () => {
  assert.equal(niveauSecuritePalier(0), 0);
  assert.equal(niveauSecuritePalier(4), 0);
  assert.equal(niveauSecuritePalier(5), 5);
  assert.equal(niveauSecuritePalier(9), 5);
  assert.equal(niveauSecuritePalier(10), 10);
  assert.equal(niveauSecuritePalier(14), 10);
});

test('duel, gagnant par score puis temps, égalité', () => {
  assert.equal(gagnantDuel({ score: 8, temps_ms: 90000 }, { score: 7, temps_ms: 1000 }), 'a');
  assert.equal(gagnantDuel({ score: 7, temps_ms: 1000 }, { score: 8, temps_ms: 90000 }), 'b');
  assert.equal(gagnantDuel({ score: 8, temps_ms: 5000 }, { score: 8, temps_ms: 9000 }), 'a');
  assert.equal(gagnantDuel({ score: 8, temps_ms: 9000 }, { score: 8, temps_ms: 5000 }), 'b');
  assert.equal(gagnantDuel({ score: 8, temps_ms: 5000 }, { score: 8, temps_ms: 5000 }), 'egalite');
});

test('défi cellule, moyenne par participant, minimum 5', () => {
  const petit = moyenneDefi([10, 10, 10, 10]);
  assert.equal(petit.participants, 4);
  assert.equal(petit.moyenne, 10);
  assert.equal(petit.classe, false);
  const grand = moyenneDefi([8, 6, 7, 9, 5, 7]);
  assert.equal(grand.participants, 6);
  assert.equal(grand.total, 42);
  assert.equal(grand.moyenne, 7);
  assert.equal(grand.classe, true);
  assert.deepEqual(moyenneDefi([]),
    { participants: 0, total: 0, moyenne: 0, classe: false });
});

test('invitation duel, expiration à 48 heures', () => {
  const debut = new Date('2026-12-11T10:00:00Z');
  assert.equal(expirationInvitation(debut).toISOString(), '2026-12-13T10:00:00.000Z');
});

test('heures calmes 22 h à 7 h, Africa/Abidjan', () => {
  // Abidjan est à UTC+0, les heures ci-dessous sont locales.
  assert.equal(heuresCalmes(new Date('2026-12-11T21:59:00Z')), false);
  assert.equal(heuresCalmes(new Date('2026-12-11T22:00:00Z')), true);
  assert.equal(heuresCalmes(new Date('2026-12-11T23:30:00Z')), true);
  assert.equal(heuresCalmes(new Date('2026-12-12T03:00:00Z')), true);
  assert.equal(heuresCalmes(new Date('2026-12-12T06:59:00Z')), true);
  assert.equal(heuresCalmes(new Date('2026-12-12T07:00:00Z')), false);
  assert.equal(heuresCalmes(new Date('2026-12-11T12:00:00Z')), false);
});

test('aide cellule, pourcentages sans noms, somme 100', () => {
  assert.deepEqual(pourcentagesAide([]), [0, 0, 0, 0]);
  assert.deepEqual(pourcentagesAide([0, 0, 1, 2]), [50, 25, 25, 0]);
  const pct = pourcentagesAide([0, 1, 2]);
  assert.equal(pct.reduce((s, v) => s + v, 0), 100);
  assert.deepEqual(pourcentagesAide([3, 3, 3, 3, 3, 3, 3, 3, 3, 0]),
    [10, 0, 0, 90]);
});

test('joker public neutre, 50 25 15 10 orienté bonne réponse', () => {
  assert.deepEqual(pourcentagesPublicNeutres(0), [50, 25, 15, 10]);
  assert.deepEqual(pourcentagesPublicNeutres(2), [25, 15, 50, 10]);
  for (let i = 0; i < 4; i += 1) {
    const pct = pourcentagesPublicNeutres(i);
    assert.equal(pct[i], 50);
    assert.equal(pct.reduce((s, v) => s + v, 0), 100);
  }
});

test('progression, niveau depuis les points', () => {
  assert.equal(niveauDepuisPoints(0).niveau, 1);
  assert.equal(niveauDepuisPoints(149).niveau, 1);
  assert.equal(niveauDepuisPoints(150).niveau, 2);
  assert.equal(niveauDepuisPoints(500).niveau, 3);
  assert.equal(niveauDepuisPoints(5000).niveau, 6);
});

test('référence biblique, format livre chapitre:verset', () => {
  assert.equal(referenceValide('Genèse 2:8'), true);
  assert.equal(referenceValide('1 Samuel 16:13'), true);
  assert.equal(referenceValide('Cantique des cantiques 8:7'), true);
  assert.equal(referenceValide('Genèse'), false);
  assert.equal(referenceValide('2:8'), false);
  assert.equal(referenceValide(''), false);
});

test('code court et mélange, mêmes éléments', () => {
  assert.match(codeCourt(), /^[A-Z0-9]{6}$/);
  const source = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  assert.deepEqual([...melanger(source)].sort((a, b) => a - b), source);
  assert.deepEqual(source, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('seed, 172 questions, 92 français et 80 anglais', () => {
  assert.equal(QUESTIONS_JEUX_SEED.length, 172);
  const fr = QUESTIONS_JEUX_SEED.filter((q) => q.langue === 'fr');
  const en = QUESTIONS_JEUX_SEED.filter((q) => q.langue === 'en');
  assert.equal(fr.length, 92);
  assert.equal(en.length, 80);
  for (const q of QUESTIONS_JEUX_SEED) {
    assert.equal(q.choix.length, 4);
    assert.ok(q.bonne_reponse >= 0 && q.bonne_reponse <= 3);
    assert.ok(referenceValide(q.reference), q.reference);
    assert.equal(q.validee, true);
    assert.ok(['débutant', 'moyen', 'avancé'].includes(q.niveau));
    assert.ok(q.theme.length > 0 && q.enonce.length > 0);
  }
  const cles = new Set(QUESTIONS_JEUX_SEED.map((q) => `${q.langue}|${q.enonce}`));
  assert.equal(cles.size, 172);
});

test('seed, niveaux répartis par ordre dans le personnage', () => {
  const compte = (liste, niveau) => liste.filter((q) => q.niveau === niveau).length;
  const fr = QUESTIONS_JEUX_SEED.filter((q) => q.langue === 'fr');
  const en = QUESTIONS_JEUX_SEED.filter((q) => q.langue === 'en');
  assert.equal(compte(fr, 'débutant'), 48);
  assert.equal(compte(fr, 'moyen'), 24);
  assert.equal(compte(fr, 'avancé'), 20);
  assert.equal(compte(en, 'débutant'), 42);
  assert.equal(compte(en, 'moyen'), 21);
  assert.equal(compte(en, 'avancé'), 17);
  const adam = fr.filter((q) => q.theme === 'Adam et Ève');
  assert.deepEqual(adam.map((q) => q.niveau),
    ['débutant', 'débutant', 'moyen', 'avancé']);
});

test('seed idempotent, rien si la table a déjà des questions', async () => {
  let appels = 0;
  const qPlein = async () => { appels += 1; return { rows: [{ n: 172 }], rowCount: 0 }; };
  assert.equal(await semerQuestionsJeuxSiVide(qPlein, QUESTIONS_JEUX_SEED), 0);
  assert.equal(appels, 1);
  const requetes = [];
  const qVide = async (sql, params) => {
    requetes.push(sql);
    if (sql.startsWith('SELECT count')) return { rows: [{ n: 0 }], rowCount: 0 };
    return { rows: [], rowCount: params.length / 9 };
  };
  assert.equal(await semerQuestionsJeuxSiVide(qVide, QUESTIONS_JEUX_SEED), 172);
  assert.ok(requetes.some((sql) => sql.includes('ON CONFLICT (langue, enonce) DO NOTHING')));
});

test('routes jeux, toutes gardées membreG sauf ajout question contenuG', () => {
  const routes = [...moduleTexte.matchAll(
    /app\.(get|post|delete)\('(\/jeux[^']*)', \{ preHandler: (\w+) \}/g,
  )];
  assert.ok(routes.length >= 30, `routes trouvées : ${routes.length}`);
  for (const [, methode, chemin, garde] of routes) {
    if (methode === 'post' && chemin === '/jeux/questions') {
      assert.equal(garde, 'contenuG');
    } else {
      assert.equal(garde, 'membreG', `${methode} ${chemin}`);
    }
  }
  const chemins = routes.map((r) => `${r[1]} ${r[2]}`);
  for (const attendu of [
    'get /jeux/questions', 'post /jeux/questions',
    'post /jeux/duels', 'post /jeux/duels/rejoindre',
    'post /jeux/duels/:id/accepter', 'post /jeux/duels/:id/refuser',
    'post /jeux/duels/:id/repondre', 'post /jeux/duels/:id/abandonner',
    'post /jeux/duels/:id/revanche', 'get /jeux/duels', 'get /jeux/duels/:id',
    'post /jeux/blocages', 'delete /jeux/blocages/:membre_id',
    'post /jeux/signalements',
    'post /jeux/defis-cellule', 'post /jeux/defis-cellule/:id/accepter',
    'post /jeux/defis-cellule/:id/refuser',
    'post /jeux/defis-cellule/:id/participer',
    'get /jeux/defis-cellule', 'get /jeux/defis-cellule/:id',
    'post /jeux/paliers', 'post /jeux/paliers/:id/repondre',
    'post /jeux/paliers/:id/abandonner', 'post /jeux/paliers/:id/jokers',
    'post /jeux/aides-cellule/:id/repondre',
    'get /jeux/aides-cellule/en-attente', 'get /jeux/aides-cellule/:id',
    'get /jeux/progression', 'get /jeux/classement',
    'post /jeux/classement/opt-in',
  ]) {
    assert.ok(chemins.includes(attendu), attendu);
  }
});

test('garde membre, req.user.mid requis, audit sur écritures', () => {
  assert.ok(moduleTexte.includes('const mid = req.user?.mid;'));
  assert.ok(moduleTexte.includes('Un profil membre est requis pour les jeux bibliques.'));
  for (const action of [
    'jeux.question.ajoutee', 'jeux.duel.cree', 'jeux.duel.reponse',
    'jeux.blocage.ajoute', 'jeux.signalement',
    'jeux.defi_cellule.cree', 'jeux.defi_cellule.participation',
    'jeux.palier.cree', 'jeux.palier.reponse', 'jeux.palier.joker',
    'jeux.aide_cellule.reponse', 'jeux.classement.opt_in',
  ]) {
    assert.ok(moduleTexte.includes(`'${action}'`), action);
  }
});

test('lecture questions sans bonne réponse ni explication', () => {
  const debut = moduleTexte.indexOf("app.get('/jeux/questions'");
  const fin = moduleTexte.indexOf('const questionSchema', debut);
  const bloc = moduleTexte.slice(debut, fin);
  assert.ok(!bloc.includes('bonne_reponse'));
  assert.ok(!bloc.includes('explication'));
  assert.ok(moduleTexte.includes(
    'SELECT id, langue, theme, niveau, enonce, choix, reference'));
});

test('notifications jeux, plafond semaine et heures calmes', () => {
  assert.ok(moduleTexte.includes("type = 'jeux' AND cree_le > now() - interval '7 days'"));
  assert.ok(moduleTexte.includes('MAX_INVITATIONS_SEMAINE'));
  assert.ok(moduleTexte.includes('notifierClocheSeule'));
  assert.ok(moduleTexte.includes('heuresCalmes(new Date())'));
});

test('migrations jeux idempotentes, aussi dans schema.sql', () => {
  assert.ok(MIGRATIONS_JEUX.length >= 14);
  for (const sql of MIGRATIONS_JEUX) {
    assert.match(sql, /CREATE (TABLE|INDEX) IF NOT EXISTS (jeux_|ix_jeux_)/);
    const nom = sql.match(/IF NOT EXISTS (\w+)/)[1];
    assert.ok(schemaTexte.includes(nom), nom);
  }
  for (const table of [
    'jeux_questions', 'jeux_duels', 'jeux_duel_reponses', 'jeux_blocages',
    'jeux_signalements', 'jeux_defis_cellule', 'jeux_defi_participations',
    'jeux_paliers', 'jeux_palier_reponses', 'jeux_aides_cellule',
    'jeux_aide_reponses', 'jeux_progression',
  ]) {
    assert.ok(schemaTexte.includes(`CREATE TABLE IF NOT EXISTS ${table}`), table);
  }
});

test('serveur, import, enregistrement et migrations démarrage', () => {
  assert.ok(serveurTexte.includes("from './src/jeux_bibliques.js'"));
  assert.ok(serveurTexte.includes("from './src/jeux_questions_seed.js'"));
  assert.ok(serveurTexte.includes('registerJeuxBibliquesRoutes(app, {'));
  assert.ok(serveurTexte.includes('notifierMembre, notifierClocheSeule,'));
  assert.ok(serveurTexte.includes('for (const migrationJeux of MIGRATIONS_JEUX)'));
  assert.ok(serveurTexte.includes('await semerQuestionsJeuxSiVide(q, QUESTIONS_JEUX_SEED)'));
});

test('football retiré des routes compétitions, lecture gardée', () => {
  assert.ok(!competitionsTexte.includes('registerCompetitionFootballRoutes'));
  assert.ok(!competitionsTexte.includes('routes_competitions_football'));
  assert.ok(competitionsTexte.includes("discipline: z.enum(['quiz_biblique', 'autre'])"));
  assert.ok(!competitionsTexte.includes("'quiz_biblique', 'football'"));
});
