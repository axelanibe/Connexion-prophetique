// Connexion Google, 5 déc. 2026 : vérification du jeton
// d'identité et décision sans fusion automatique.
//
// Deux parties, comme les autres tests du dépôt. La première,
// pure, vérifie les helpers de src/connexion_google.js : elle
// tourne ici, sans base ni réseau. La seconde, intégration,
// lance le serveur réel en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production) ;
// sans TEST_DATABASE_URL, elle s'arrête, la partie pure
// ci-dessus tourne. La vérification tokeninfo passe par
// Google : l'intégration ne teste que les cas qui n'y font
// pas appel, 503 sans GOOGLE_CLIENT_ID et 400 sans jeton.
//
// Lancer :  TEST_DATABASE_URL=<redacted>
// ou simplement : npm test   (avec .env.test)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import {
  verifierJetonGoogleInfo,
  nomCompletValide,
  deciderConnexionGoogle,
  audiencesGoogle,
} from '../src/connexion_google.js';

const CLIENT = 'test-client.apps.googleusercontent.com';
const JETON_VALIDE = {
  aud: CLIENT,
  iss: 'https://accounts.google.com',
  exp: Math.floor(Date.now() / 1000) + 3600,
  email_verified: 'true',
  email: 'Membre@Test.ci',
  sub: 'google-sub-1',
  name: 'Awa Koné',
};

// ── Pur : vérification du jeton ──────────────────────────
test('jeton Google : valide, e-mail en minuscules', () => {
  const info = verifierJetonGoogleInfo(JETON_VALIDE, CLIENT);
  assert.equal(info.email, 'membre@test.ci');
  assert.equal(info.sub, 'google-sub-1');
  assert.equal(info.nom, 'Awa Koné');
});

test('jeton Google : refusé pour une autre application', () => {
  assert.throws(
    () => verifierJetonGoogleInfo({ ...JETON_VALIDE, aud: 'autre' }, CLIENT),
    /Connexion Google impossible/,
  );
});

test('jeton Google : refusé quand l’émetteur est inconnu', () => {
  assert.throws(
    () => verifierJetonGoogleInfo({ ...JETON_VALIDE, iss: 'https://evil.example' }, CLIENT),
    /Connexion Google impossible/,
  );
});

test('jeton Google : refusé quand il est expiré', () => {
  assert.throws(
    () =>
      verifierJetonGoogleInfo(
        { ...JETON_VALIDE, exp: Math.floor(Date.now() / 1000) - 10 },
        CLIENT,
      ),
    /expirée/,
  );
});

test('jeton Google : refusé quand l’e-mail n’est pas vérifié', () => {
  assert.throws(
    () => verifierJetonGoogleInfo({ ...JETON_VALIDE, email_verified: 'false' }, CLIENT),
    /non vérifiée/,
  );
});

test('jeton Google : refusé sans e-mail ni identifiant', () => {
  assert.throws(
    () => verifierJetonGoogleInfo({ ...JETON_VALIDE, email: '', sub: '' }, CLIENT),
    /Compte Google incomplet/,
  );
});

// ── Pur : nom complet et décision ────────────────────────
test('nom complet : deux mots au moins, comme à l’inscription', () => {
  assert.equal(nomCompletValide('Awa Koné'), true);
  assert.equal(nomCompletValide('Awa'), false);
  assert.equal(nomCompletValide('  '), false);
});

test('décision : sans membre existant, un compte séparé est créé', () => {
  assert.equal(
    deciderConnexionGoogle({ utilisateur: null, lie: false, choix: null }),
    'creer',
  );
});

test('décision : compte déjà lié, connexion directe', () => {
  assert.equal(
    deciderConnexionGoogle({ utilisateur: { id: 'u1' }, lie: true, choix: null }),
    'connecter',
  );
});

test('décision : e-mail existant sans lien, jamais de fusion silencieuse', () => {
  assert.equal(
    deciderConnexionGoogle({ utilisateur: { id: 'u1' }, lie: false, choix: null }),
    'fusion_requise',
  );
});

test('décision : e-mail existant, liaison seulement avec choix explicite', () => {
  assert.equal(
    deciderConnexionGoogle({ utilisateur: { id: 'u1' }, lie: false, choix: 'lier' }),
    'lier',
  );
});

// ── Câblage : route et migration dans server.js ──────────
const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

test('câblage : route POST /auth/google avec vérification tokeninfo', () => {
  assert.ok(serveur.includes("app.post('/auth/google'"), 'route présente');
  assert.ok(serveur.includes('oauth2.googleapis.com/tokeninfo'), 'tokeninfo');
  assert.ok(serveur.includes('verifierJetonGoogleInfo'), 'validation du jeton');
  assert.ok(serveur.includes('fusion_requise'), 'conflit sans fusion silencieuse');
  assert.ok(serveur.includes("code(409)"), '409 sur conflit');
  assert.ok(serveur.includes("code(422)"), '422 sur nom incomplet');
  assert.ok(serveur.includes('GOOGLE_CLIENT_IDS'), 'client par variable, jamais en dur');
});

test('câblage : le gestionnaire d’erreurs laisse passer le 502 Google', () => {
  assert.ok(
    serveur.includes('err.statusCode && err.statusCode >= 400 ? err.statusCode : 500'),
    '502 et 503 explicites passent, le reste devient 500',
  );
  assert.ok(!serveur.includes('err.statusCode < 500'), 'plus de conversion 502 en 500');
  assert.ok(
    serveur.includes("throw httpError(502, 'Vérification Google impossible pour le moment.')"),
    '502 prévu sur échec de vérification Google',
  );
});

test('câblage : colonne google_sub par migration de démarrage, schema.sql intact', () => {
  assert.ok(
    serveur.includes('ALTER TABLE utilisateurs ADD COLUMN IF NOT EXISTS google_sub text'),
    'migration google_sub',
  );
  assert.ok(
    serveur.includes('ux_utilisateurs_google_sub'),
    'un seul membre par compte Google',
  );
  const schema = fs.readFileSync(path.join(dossier, '..', 'schema.sql'), 'utf8');
  assert.ok(!schema.includes('google_sub'), 'schema.sql intact');
});

// ── Intégration, gardée par TEST_DATABASE_URL ────────────
const DATABASE_URL = process.env.TEST_DATABASE_URL;
const JWT_SECRET = process.env.TEST_JWT_SECRET || 'secret-test-connexion-google';

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant: <redacted>');
} else {
  const PORT = 3457;
  const BASE = `http://127.0.0.1:${PORT}`;
  let server;

  async function attendreSante(delaiMaxMs = 60000) {
    const debut = Date.now();
    for (;;) {
      try {
        const r = await fetch(`${BASE}/sante`);
        if (r.ok) return;
      } catch (_) {}
      if (Date.now() - debut > delaiMaxMs) throw new Error('Le serveur de test ne démarre pas.');
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  async function post(chemin, corps, env = {}) {
    const r = await fetch(`${BASE}${chemin}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(corps),
    });
    let data = null;
    try { data = await r.json(); } catch (_) {}
    return { statut: r.status, data };
  }

  test.before(async () => {
    server = fork(path.join(dossier, '..', 'server.js'), {
      env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
      silent: true,
    });
    await attendreSante();
  });

  test.after(async () => {
    if (server) server.kill('SIGTERM');
  });

  test('intégration : 503 sans GOOGLE_CLIENT_ID', async () => {
    const { statut, data } = await post('/auth/google', { id_token: 'jeton' });
    assert.equal(statut, 503);
    assert.match(data.erreur, /non configurée/);
  });

  test('intégration : 400 sans jeton', async () => {
    const { statut } = await post('/auth/google', {});
    assert.equal(statut, 400);
  });
}

test('audiences Google : liste web iOS Android et repli', () => {
  assert.deepEqual(audiencesGoogle('web, ios android', 'repli'), ['web','ios','android']);
  assert.deepEqual(audiencesGoogle('', 'repli'), ['repli']);
  assert.equal(verifierJetonGoogleInfo({...JETON_VALIDE, aud:'ios'}, ['web','ios','android']).sub, 'google-sub-1');
});
