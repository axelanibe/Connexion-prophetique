// Tests du dictionnaire et des personnages bibliques, 9 déc. 2026,
// maquette validée. Partie pure et routes avec une base simulée,
// sans serveur ni base réelle, comme les autres tests de ce
// dossier. Les routes contre une base de test exigeraient
// TEST_DATABASE_URL ; elles sont vérifiées par le contrôle de
// démarrage et par l'exercice réel contre le serveur en ligne.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { z } from 'zod';

import {
  LANGUES_ORIGINE,
  filtrerDepuis,
  fusionnerMotsDictionnaire,
  langueOrigineDepuisStrong,
  motDepuisEntreeDict,
  personnageDepuisFiche,
  premierLivreReference,
  semerDictionnaireSiVide,
  validerMotDictionnaire,
  validerPersonnageBiblique,
} from '../src/dictionnaire.js';
import { MOTS_SEED, PERSONNAGES_SEED } from '../src/dictionnaire_seed.js';
import { registerDictionnaireRoutes } from '../src/routes_dictionnaire.js';

// ── Langue depuis le Strong ─────────────────────────────────────
test('langue depuis Strong : H hébreu, G grec, vide sinon', () => {
  assert.equal(langueOrigineDepuisStrong('H7965'), 'Hébreu');
  assert.equal(langueOrigineDepuisStrong('G26'), 'Grec');
  assert.equal(langueOrigineDepuisStrong('H1984 + H3050'), 'Hébreu');
  assert.equal(langueOrigineDepuisStrong(''), '');
  assert.equal(langueOrigineDepuisStrong(null), '');
});

// ── Mapping mot ─────────────────────────────────────────────────
test('mot depuis DictEntry : champs repris, langue depuis Strong', () => {
  const mot = motDepuisEntreeDict({
    french: 'Paix',
    hebrew: 'שָׁלוֹם',
    transliteration: 'Shalom',
    meaningFr: 'Paix, plénitude.',
    strong: 'H7965',
    book: 'Genèse',
    reference: 'Genèse 1:1',
  });
  assert.equal(mot.mot, 'Paix');
  assert.equal(mot.ecriture_originale, 'שָׁלוֹם');
  assert.equal(mot.translitteration, 'Shalom');
  assert.equal(mot.definition, 'Paix, plénitude.');
  assert.equal(mot.langue_origine, 'Hébreu');
  assert.equal(mot.livre, 'Genèse');
  assert.equal(mot.reference, 'Genèse 1:1');
  assert.equal(mot.source, 'local');
});

// ── Fusion 48 + 66 ──────────────────────────────────────────────
test('fusion : même mot et même Strong fusionnent, référence gardée', () => {
  const lignes = fusionnerMotsDictionnaire(
    [{ french: 'Commencement', hebrew: 'בְּרֵאשִׁית', transliteration: 'Bereshit', meaningFr: 'Au commencement.', strong: 'H7225' }],
    [{ french: 'Commencement', hebrew: 'בְּרֵאשִׁית', transliteration: 'Bereshit', meaningFr: 'Au commencement, premier mot.', strong: 'H7225', book: 'Genèse', reference: 'Genèse 1:1' }],
  );
  assert.equal(lignes.length, 1);
  assert.equal(lignes[0].definition, 'Au commencement.');
  assert.equal(lignes[0].livre, 'Genèse');
  assert.equal(lignes[0].reference, 'Genèse 1:1');
});

test('fusion : même mot, Strong différent, deux lignes, hébreu et grec', () => {
  const lignes = fusionnerMotsDictionnaire(
    [{ french: 'Grâce', hebrew: 'חֵן', transliteration: 'Hen', meaningFr: 'Faveur.', strong: 'H2580' }],
    [{ french: 'Grâce', hebrew: 'χάρις', transliteration: 'Charis', meaningFr: 'Grâce, sauvés par la grâce.', strong: 'G5485', book: 'Éphésiens', reference: 'Éphésiens 2:8' }],
  );
  assert.equal(lignes.length, 2);
  assert.deepEqual(lignes.map((l) => l.langue_origine).sort(), ['Grec', 'Hébreu']);
});

// ── Premier livre ───────────────────────────────────────────────
test('premier livre : premier livre cité dans la référence', () => {
  assert.equal(premierLivreReference('Genèse 6 à 9'), 'Genèse');
  assert.equal(premierLivreReference('2 Samuel 11 et 12 ; 1 Rois 1 et 2'), '2 Samuel');
  assert.equal(premierLivreReference('Jean 1:35-42 ; Matthieu 4:18-20'), 'Jean');
  assert.equal(premierLivreReference(''), '');
});

// ── Mapping personnage ──────────────────────────────────────────
const ficheNoe = {
  nom: 'Noé',
  role: 'Personnage : Genèse 5-9.',
  reference: 'Genèse 6 à 9',
  ancienTestament: true,
  femme: false,
  resume: 'L’homme qui a construit l’arche.',
  significationNom: 'Noé veut dire repos.',
  reperes: [{ titre: 'Son nom', texte: 'Noé veut dire repos.', reference: 'Genèse 5:29' }],
  histoire: [{ titre: 'Un monde corrompu', texte: 'La terre était corrompue.', reference: 'Genèse 6:11' }],
  titreRetient: 'Ce que le récit retient',
  retient: [{ titre: 'La grâce trouvée', texte: 'Noé trouva grâce.', reference: 'Genèse 6:8' }],
  lecons: [
    { titre: 'La grâce précède l’œuvre', texte: 'Tout commence par ce que Dieu donne.', reference: 'Genèse 6:8' },
    { titre: 'Obéir sans voir', texte: 'Noé construit sur la terre sèche.', reference: 'Genèse 6:22' },
  ],
  questions: ['Que ferais-tu ?'],
  planLecture: [{ jour: 1, texte: 'Genèse 5:28-6:9' }],
  verset: 'C’est ce que fit Noé.',
  referenceVerset: 'Genèse 6:22',
  priere: 'Seigneur, donne-moi la foi de Noé. Amen.',
  volume: 1,
};

test('personnage depuis fiche : leçon égale au titre de la première leçon', () => {
  const ligne = personnageDepuisFiche(ficheNoe);
  assert.equal(ligne.nom, 'Noé');
  assert.equal(ligne.livre_principal, 'Genèse');
  assert.equal(ligne.lecon, 'La grâce précède l’œuvre');
  assert.equal(ligne.periode, '');
  assert.equal(ligne.ancien_testament, true);
  assert.equal(ligne.femme, false);
  assert.equal(ligne.source, 'local');
  assert.equal(ligne.detail.lecons.length, 2);
  assert.equal(ligne.detail.planLecture[0].jour, 1);
  assert.equal(ligne.detail.verset, 'C’est ce que fit Noé.');
});

test('personnage depuis fiche : sans leçon, leçon vide, jamais inventée', () => {
  const ligne = personnageDepuisFiche({ ...ficheNoe, nom: 'Sans leçon', lecons: [] });
  assert.equal(ligne.lecon, '');
  assert.deepEqual(ligne.detail.lecons, []);
});

// ── Validation ──────────────────────────────────────────────────
test('validation mot : mot et définition obligatoires, langue fermée', () => {
  const mot = validerMotDictionnaire({ mot: 'Paix', langue_origine: 'Hébreu', definition: 'Paix.' });
  assert.equal(mot.mot, 'Paix');
  assert.equal(mot.translitteration, '');
  assert.throws(() => validerMotDictionnaire({ mot: '', langue_origine: 'Hébreu', definition: 'Paix.' }));
  assert.throws(() => validerMotDictionnaire({ mot: 'Paix', langue_origine: 'Hébreu', definition: '' }));
  assert.throws(() => validerMotDictionnaire({ mot: 'Paix', langue_origine: 'Français', definition: 'Paix.' }));
  assert.deepEqual([...LANGUES_ORIGINE], ['Grec', 'Hébreu', 'Araméen', 'Latin']);
});

test('validation personnage : nom et résumé obligatoires', () => {
  const personnage = validerPersonnageBiblique({ nom: 'Josué', resume: 'Successeur de Moïse.' });
  assert.equal(personnage.nom, 'Josué');
  assert.equal(personnage.periode, '');
  assert.equal(personnage.ancien_testament, true);
  assert.throws(() => validerPersonnageBiblique({ nom: '', resume: 'Résumé.' }));
  assert.throws(() => validerPersonnageBiblique({ nom: 'Josué', resume: '' }));
});

// ── Filtre depuis ───────────────────────────────────────────────
test('filtrerDepuis : après la borne seulement, repli complet sinon', () => {
  const lignes = [
    { mot: 'A', cree_le: '2026-12-01T10:00:00.000Z' },
    { mot: 'B', cree_le: '2026-12-09T10:00:00.000Z' },
  ];
  assert.deepEqual(filtrerDepuis(lignes, '2026-12-05T00:00:00.000Z').map((l) => l.mot), ['B']);
  assert.equal(filtrerDepuis(lignes, null).length, 2);
  assert.equal(filtrerDepuis(lignes, 'pas-une-date').length, 2);
  assert.equal(filtrerDepuis(lignes, '2026-12-01T10:00:00.000Z').length, 1);
});

// ── Seed ────────────────────────────────────────────────────────
test('seed mots : 116 lignes, clé (mot, strong) unique, langues fermées', () => {
  assert.equal(MOTS_SEED.length, 116);
  const cles = new Set(MOTS_SEED.map((m) => `${m.mot}\u0000${m.strong}`));
  assert.equal(cles.size, 116);
  for (const mot of MOTS_SEED) {
    assert.ok(mot.mot && mot.definition && mot.strong, mot.mot);
    assert.ok(LANGUES_ORIGINE.includes(mot.langue_origine), mot.mot);
    assert.equal(mot.source, 'local');
  }
  const graces = MOTS_SEED.filter((m) => m.mot === 'Grâce');
  assert.equal(graces.length, 2);
  assert.deepEqual(graces.map((m) => m.strong).sort(), ['G5485', 'H2580']);
  const commencement = MOTS_SEED.find((m) => m.mot === 'Commencement' && m.strong === 'H7225');
  assert.equal(commencement.livre, 'Genèse');
  assert.equal(commencement.reference, 'Genèse 1:1');
});

test('seed mots : aucun exemple de la maquette recopié', () => {
  assert.equal(MOTS_SEED.filter((m) => m.mot === 'Agapè').length, 0);
  assert.equal(MOTS_SEED.filter((m) => m.mot === 'Koinonia').length, 0);
  assert.equal(MOTS_SEED.filter((m) => m.definition.includes('Amour qui cherche le bien de l’autre')).length, 0);
  assert.equal(MOTS_SEED.filter((m) => m.definition.includes('Faveur imméritée. Don reçu sans l’avoir mérité')).length, 0);
});

test('seed personnages : 103 fiches, noms uniques, leçon jamais inventée', () => {
  assert.equal(PERSONNAGES_SEED.length, 103);
  assert.equal(new Set(PERSONNAGES_SEED.map((p) => p.nom)).size, 103);
  for (const personnage of PERSONNAGES_SEED) {
    assert.ok(personnage.nom && personnage.resume && personnage.livre_principal, personnage.nom);
    assert.equal(personnage.periode, '');
    assert.equal(personnage.source, 'local');
    const attendue = personnage.detail.lecons.length > 0 ? personnage.detail.lecons[0].titre : '';
    assert.equal(personnage.lecon, attendue, personnage.nom);
  }
  const noe = PERSONNAGES_SEED.find((p) => p.nom === 'Noé');
  assert.equal(noe.lecon, "La grâce précède l'œuvre");
  assert.equal(noe.livre_principal, 'Genèse');
  const bath = PERSONNAGES_SEED.find((p) => p.nom === 'Bath-Schéba');
  assert.equal(bath.lecon, 'Leçon 1');
  assert.equal(bath.livre_principal, '2 Samuel');
});

test('seed personnages : les fiches réelles ne reprennent pas les exemples', () => {
  const moise = PERSONNAGES_SEED.find((p) => p.nom === 'Moïse');
  assert.ok(moise);
  assert.notEqual(
    moise.resume,
    'Prophète et conducteur d’Israël. Il reçoit la Loi et guide le peuple hors d’Égypte vers la terre promise.',
  );
  assert.equal(PERSONNAGES_SEED.filter((p) => p.nom === 'Barnabas').length, 0);
});

// ── Seed idempotent ─────────────────────────────────────────────
function simulerBase({ existants = false } = {}) {
  const appels = [];
  const q = async (sql, params) => {
    appels.push({ sql, params });
    if (sql.includes('INSERT INTO')) return { rows: [], rowCount: existants ? 0 : 1 };
    return { rows: [] };
  };
  return { q, appels };
}

test('seed additif : propose tout, insère les nouveautés, ne réécrit rien', async () => {
  const vide = simulerBase();
  const premier = await semerDictionnaireSiVide(vide.q, MOTS_SEED, PERSONNAGES_SEED);
  assert.equal(premier.mots, 116);
  assert.equal(premier.personnages, 103);
  const insertions = vide.appels.filter((a) => a.sql.includes('INSERT INTO'));
  assert.equal(insertions.length, 116 + 103);
  assert.ok(insertions.every((a) => a.sql.includes('ON CONFLICT') && a.sql.includes('DO NOTHING')));
  assert.ok(!vide.appels.some((a) => a.sql.includes('COUNT(*)')));

  // Tables déjà remplies : le seed est quand même proposé par
  // clé unique, pour que les nouveautés entrent. Les lignes
  // existantes, modifiées par la structure, ne sont pas
  // écrasées, DO NOTHING, et rien n'est compté comme inséré.
  const pleine = simulerBase({ existants: true });
  const second = await semerDictionnaireSiVide(pleine.q, MOTS_SEED, PERSONNAGES_SEED);
  assert.equal(second.mots, 0);
  assert.equal(second.personnages, 0);
  assert.equal(pleine.appels.filter((a) => a.sql.includes('INSERT INTO')).length, 116 + 103);
});

// ── Routes, base simulée ────────────────────────────────────────
function creerApi({ role = 'membre', inserts = null } = {}) {
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    const status = error.statusCode ?? (error.name === 'ZodError' ? 400 : 500);
    reply.code(status).send({ erreur: error.message });
  });
  const auditAppels = [];
  const lignesMots = [
    { id: '11111111-1111-4111-8111-111111111111', mot: 'Paix', langue_origine: 'Hébreu', definition: 'Paix.', cree_le: '2026-12-01T10:00:00Z', modifie_le: '2026-12-01T10:00:00Z' },
  ];
  const lignesPersonnages = [
    { id: '22222222-2222-4222-8222-222222222222', nom: 'Noé', resume: 'Résumé.', cree_le: '2026-12-01T10:00:00Z', modifie_le: '2026-12-01T10:00:00Z' },
  ];
  let depuisRecu = null;
  const q = async (sql, params) => {
    if (sql.includes('FROM dictionnaire_mots WHERE ($1')) {
      depuisRecu = params[0];
      return { rows: depuisRecu ? [] : lignesMots };
    }
    if (sql.includes('FROM dictionnaire_mots WHERE id')) {
      return { rows: params[0] === lignesMots[0].id ? lignesMots : [] };
    }
    if (sql.includes('FROM personnages_bibliques WHERE ($1')) {
      return { rows: lignesPersonnages };
    }
    if (sql.includes('FROM personnages_bibliques WHERE id')) {
      return { rows: params[0] === lignesPersonnages[0].id ? lignesPersonnages : [] };
    }
    if (sql.startsWith('INSERT INTO dictionnaire_mots')) {
      if (inserts?.erreur) {
        const erreur = new Error('doublon');
        erreur.code = inserts.erreur;
        throw erreur;
      }
      return { rows: [{ id: '33333333-3333-4333-8333-333333333333', mot: params[0], langue_origine: params[1], definition: params[4] }] };
    }
    if (sql.startsWith('UPDATE dictionnaire_mots')) return { rows: [] };
    if (sql.startsWith('SELECT id, mot FROM dictionnaire_mots')) {
      return { rows: params[0] === lignesMots[0].id ? [{ id: lignesMots[0].id, mot: 'Paix' }] : [] };
    }
    if (sql.startsWith('DELETE FROM dictionnaire_mots')) return { rows: [] };
    if (sql.startsWith('INSERT INTO personnages_bibliques')) {
      return { rows: [{ id: '44444444-4444-4333-8333-444444444444', nom: params[0] }] };
    }
    return { rows: [] };
  };
  const httpError = (status, message) => Object.assign(new Error(message), { statusCode: status });
  const membreG = async (req) => {
    req.user = { sub: 'utilisateur-test', role };
  };
  const contenuG = async (req, reply) => {
    req.user = { sub: 'utilisateur-test', role };
    if (role !== 'admin_general' && role !== 'admin_etablissement') {
      return reply.code(403).send({ erreur: 'Accès refusé.' });
    }
  };
  registerDictionnaireRoutes(app, {
    z,
    q,
    pool: {},
    membreG,
    contenuG,
    httpError,
    audit: async (_c, req, action, entite, entiteId, details) => {
      auditAppels.push({ action, entite, entiteId, details, utilisateur: req.user.sub });
    },
  });
  return { app, auditAppels, lireDepuis: () => depuisRecu };
}

test('routes GET : liste des mots et des personnages pour un membre', async () => {
  const { app } = creerApi();
  const mots = await app.inject({ method: 'GET', url: '/dictionnaire' });
  assert.equal(mots.statusCode, 200);
  assert.equal(JSON.parse(mots.body)[0].mot, 'Paix');
  const personnages = await app.inject({ method: 'GET', url: '/personnages-bibliques' });
  assert.equal(personnages.statusCode, 200);
  assert.equal(JSON.parse(personnages.body)[0].nom, 'Noé');
});

test('routes GET : ?depuis= transmis au filtre, mot inconnu en 404', async () => {
  const { app, lireDepuis } = creerApi();
  const reponse = await app.inject({ method: 'GET', url: '/dictionnaire?depuis=2026-12-05T00:00:00.000Z' });
  assert.equal(reponse.statusCode, 200);
  assert.equal(lireDepuis(), '2026-12-05T00:00:00.000Z');
  const absent = await app.inject({ method: 'GET', url: '/dictionnaire/99999999-9999-4999-8999-999999999999' });
  assert.equal(absent.statusCode, 404);
});

test('routes POST : membre refusé en écriture, admin accepté avec audit', async () => {
  const refuse = creerApi({ role: 'membre' });
  const blocage = await refuse.app.inject({
    method: 'POST',
    url: '/admin/dictionnaire',
    payload: { mot: 'Paix', langue_origine: 'Hébreu', definition: 'Paix.' },
  });
  assert.equal(blocage.statusCode, 403);

  const { app, auditAppels } = creerApi({ role: 'admin_general' });
  const creation = await app.inject({
    method: 'POST',
    url: '/admin/dictionnaire',
    payload: { mot: 'Patience', langue_origine: 'Grec', translitteration: 'hupomonē', definition: 'Endurance.', reference: 'Romains 5:3' },
  });
  assert.equal(creation.statusCode, 201);
  assert.equal(JSON.parse(creation.body).mot, 'Patience');
  assert.equal(auditAppels.length, 1);
  assert.equal(auditAppels[0].action, 'dictionnaire.mot.publie');
  assert.equal(auditAppels[0].entite, 'dictionnaire_mots');
});

test('routes POST : doublon en 409, corps invalide en 400', async () => {
  const { app } = creerApi({ role: 'admin_general', inserts: { erreur: '23505' } });
  const doublon = await app.inject({
    method: 'POST',
    url: '/admin/dictionnaire',
    payload: { mot: 'Paix', langue_origine: 'Hébreu', definition: 'Paix.' },
  });
  assert.equal(doublon.statusCode, 409);
  const invalide = await app.inject({
    method: 'POST',
    url: '/admin/dictionnaire',
    payload: { mot: 'Paix', langue_origine: 'Français', definition: 'Paix.' },
  });
  assert.equal(invalide.statusCode, 400);
});

test('routes PUT et DELETE : mot absent en 404, suppression auditée', async () => {
  const { app, auditAppels } = creerApi({ role: 'admin_general' });
  const absent = await app.inject({
    method: 'PUT',
    url: '/admin/dictionnaire/99999999-9999-4999-8999-999999999999',
    payload: { mot: 'Paix', langue_origine: 'Hébreu', definition: 'Paix.' },
  });
  assert.equal(absent.statusCode, 404);
  const suppression = await app.inject({
    method: 'DELETE',
    url: '/admin/dictionnaire/11111111-1111-4111-8111-111111111111',
  });
  assert.equal(suppression.statusCode, 200);
  assert.equal(JSON.parse(suppression.body).ok, true);
  assert.equal(auditAppels[0].action, 'dictionnaire.mot.supprime');
});
