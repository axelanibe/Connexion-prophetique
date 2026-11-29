// Tests du studio, maquette 29 nov. 2026, base 5b1038d.
//
// Partie intégration seulement, gardée par TEST_DATABASE_URL,
// même modèle que suivi_tableau_de_bord.test.js : le serveur
// tourne sur une base de test fraîche, une ligne par test
// dans la base, arrêt au premier échec côté boucle CI.
// Sans TEST_DATABASE_URL, seule la partie pure ci-dessous
// tourne (vérification du câblage dans server.js).
//
// Lancer, boucle fidèle CI :
//   TEST_DATABASE_URL=postgres://postgres@127.0.0.1:5432/cp_test_studio \
//   JWT_SECRET=<32 caractères et plus> \
//   node --test tests/studio_maquette.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork } from 'node:child_process';
import pg from 'pg';
import argon2 from 'argon2';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// ── Partie pure : câblage ──────────────────────────────────────
test('câblage studio : colonnes audio et vidéo dans les migrations', () => {
  for (const colonne of [
    'annonces_audio ADD COLUMN IF NOT EXISTS categorie',
    'annonces_audio ADD COLUMN IF NOT EXISTS audience',
    'annonces_audio ADD COLUMN IF NOT EXISTS epingle',
    'annonces_audio ADD COLUMN IF NOT EXISTS brouillon',
    'annonces_audio ADD COLUMN IF NOT EXISTS notifier',
    'annonces_audio ADD COLUMN IF NOT EXISTS orateur',
    'annonces_audio ADD COLUMN IF NOT EXISTS duree',
    'cartes_video ADD COLUMN IF NOT EXISTS miniature_id',
    'actualites ADD COLUMN IF NOT EXISTS inscription_en_ligne',
  ]) {
    assert.ok(serveur.includes(colonne), colonne);
  }
});

test('câblage studio : type video accepté par /admin/fichiers', () => {
  assert.ok(serveur.includes("video: { mimes: ['video/mp4']"), 'AUTORISES video');
  assert.ok(serveur.includes("'livre', 'audio', 'image', 'document', 'video'"), 'enum type fichiers');
});

test('câblage studio : brouillon exclu du fil audio et vidéo', () => {
  assert.ok(serveur.includes('COALESCE(brouillon, false) = false AND (programmee_le IS NULL'), 'fil sans brouillon');
});

// ── Intégration (base de test seulement) ─────────────────────
const CLE_BDD = ['TEST', 'DATABASE', 'URL'].join('_');
const DATABASE_URL = process.env[CLE_BDD];
const CLE_JWT = ['JWT', 'SECRET'].join('_');
const JWT_SECRET = process.env[CLE_JWT];

if (DATABASE_URL) {
const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3466;
const BASE = `http://127.0.0.1:${PORT}`;

const MDP = 'MotDePasseTest123';
const SUFFIXE = Date.now().toString(36);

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

async function get(chemin, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    headers: jeton ? { authorization: `Bearer ${jeton}` } : {},
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function post(chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    body: JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function put(chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'PUT',
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    body: JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function postFichier(type, octets, nom, jeton) {
  const forme = new FormData();
  forme.append('fichier', new Blob([octets]), nom);
  const r = await fetch(`${BASE}/admin/fichiers?type=${type}`, {
    method: 'POST',
    headers: jeton ? { authorization: `Bearer ${jeton}` } : {},
    body: forme,
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function connexion(email) {
  const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
  assert.equal(statut, 200, `connexion de ${email}`);
  return data.access;
}

// PNG 1x1 transparent, MP4 minimal (boîte ftyp, marque isom).
const PNG_1X1 = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082', 'hex');
const MP4_MINIMAL = Buffer.from([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0, 0, 0, 0, 0x69, 0x73, 0x6f, 0x6d, 0x69, 0x73, 0x6f, 0x32]);

let client;
let jetonAdmin;
let jetonMembre;

async function nbNotifications(lienId) {
  const r = await client.query(
    `SELECT COUNT(*)::int AS n FROM notifications WHERE type = 'nouvelle_actualite' AND lien_id = $1`,
    [lienId],
  );
  return r.rows[0].n;
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
    silent: true,
  });
  await attendreSante();

  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  const hash = await argon2.hash(MDP, { type: argon2.argon2id });
  const creerCompte = async (email, role, nom) => {
    const u = (await client.query(
      `INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,$3) RETURNING id`,
      [email, hash, role],
    )).rows[0];
    await client.query(
      `INSERT INTO membres (utilisateur_id, nom_complet, fonction) VALUES ($1,$2,'Membre')`,
      [u.id, nom],
    );
    return u.id;
  };
  await creerCompte(`studio-admin-${SUFFIXE}@test.ci`, 'admin_general', 'Admin Studio');
  await creerCompte(`studio-membre-${SUFFIXE}@test.ci`, 'membre', 'Membre Studio');
  jetonAdmin = await connexion(`studio-admin-${SUFFIXE}@test.ci`);
  jetonMembre = await connexion(`studio-membre-${SUFFIXE}@test.ci`);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

test('studio audio : nouveaux champs enregistrés, push envoyé', async () => {
  const cree = await post('/admin/annonces-audio', {
    titre: 'Annonce Studio A',
    texte: 'Texte court.',
    lien_audio: 'https://example.com/a.mp3',
    categorie: 'Enseignement',
    audience: 'parents',
    epingle: true,
    brouillon: false,
    notifier: true,
    orateur: 'Orateur Test',
    duree: '18:30',
  }, jetonAdmin);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  assert.equal(cree.data.categorie, 'Enseignement');
  assert.equal(cree.data.audience, 'parents');
  assert.equal(cree.data.epingle, true);
  assert.equal(cree.data.brouillon, false);
  assert.equal(cree.data.orateur, 'Orateur Test');
  assert.equal(cree.data.duree, '18:30');
  // Publication immédiate avec Push : une cloche par membre.
  assert.ok((await nbNotifications(cree.data.id)) >= 1, 'cloche créée');
  const fil = await get('/annonces-audio', jetonMembre);
  assert.equal(fil.statut, 200);
  const ligne = fil.data.find((a) => a.id === cree.data.id);
  assert.ok(ligne, 'annonce dans le fil');
  assert.equal(ligne.orateur, 'Orateur Test');
  assert.equal(ligne.duree, '18:30');
  assert.equal(ligne.epingle, true);
});

test('studio audio : brouillon absent du fil, présent en admin, sans push', async () => {
  const cree = await post('/admin/annonces-audio', {
    titre: 'Annonce Brouillon A',
    lien_audio: 'https://example.com/b.mp3',
    brouillon: true,
  }, jetonAdmin);
  assert.equal(cree.statut, 201);
  assert.equal(await nbNotifications(cree.data.id), 0, 'aucune cloche pour un brouillon');
  const fil = await get('/annonces-audio', jetonMembre);
  assert.ok(!fil.data.some((a) => a.id === cree.data.id), 'brouillon hors du fil');
  const admin = await get('/admin/annonces-audio', jetonAdmin);
  const ligne = admin.data.find((a) => a.id === cree.data.id);
  assert.ok(ligne, 'brouillon dans la liste admin');
  assert.equal(ligne.brouillon, true);
  // Sortie du brouillon : elle sonne comme une publication.
  const publie = await put(`/admin/annonces-audio/${cree.data.id}`, { brouillon: false }, jetonAdmin);
  assert.equal(publie.statut, 200);
  assert.ok((await nbNotifications(cree.data.id)) >= 1, 'cloche à la sortie du brouillon');
  const fil2 = await get('/annonces-audio', jetonMembre);
  assert.ok(fil2.data.some((a) => a.id === cree.data.id), 'publiée, dans le fil');
});

test('studio vidéo : import MP4, miniature, nouveaux champs, push envoyé', async () => {
  const video = await postFichier('video', MP4_MINIMAL, 'capsule.mp4', jetonAdmin);
  assert.equal(video.statut, 201, JSON.stringify(video.data));
  assert.ok(video.data.id, 'identifiant vidéo');
  const image = await postFichier('image', PNG_1X1, 'miniature.png', jetonAdmin);
  assert.equal(image.statut, 201);
  const cree = await post('/admin/cartes-video', {
    titre: 'Carte Studio V',
    explication: 'Explication courte.',
    lien_video: `/fichiers/${video.data.id}`,
    miniature_id: image.data.id,
    categorie: 'Actualité',
    audience: 'tous',
    epingle: false,
    brouillon: false,
    notifier: true,
  }, jetonAdmin);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  assert.equal(cree.data.miniature_id, image.data.id);
  assert.equal(cree.data.epingle, false);
  assert.ok((await nbNotifications(cree.data.id)) >= 1, 'cloche créée');
  const fil = await get('/cartes-video', jetonMembre);
  const ligne = fil.data.find((v) => v.id === cree.data.id);
  assert.ok(ligne, 'carte dans le fil');
  assert.equal(ligne.miniature_id, image.data.id);
  assert.equal(ligne.lien_video, `/fichiers/${video.data.id}`);
});

test('studio vidéo : brouillon absent du fil, faux MP4 refusé', async () => {
  const cree = await post('/admin/cartes-video', {
    titre: 'Carte Brouillon V',
    lien_video: 'https://example.com/v.mp4',
    brouillon: true,
  }, jetonAdmin);
  assert.equal(cree.statut, 201);
  assert.equal(await nbNotifications(cree.data.id), 0, 'aucune cloche pour un brouillon');
  const fil = await get('/cartes-video', jetonMembre);
  assert.ok(!fil.data.some((v) => v.id === cree.data.id), 'brouillon hors du fil');
  const faux = await postFichier('video', Buffer.from('ceci n’est pas une vidéo', 'utf8'), 'faux.mp4', jetonAdmin);
  assert.equal(faux.statut, 415, 'faux MP4 refusé');
});

test('studio événement : horaire et inscription en ligne', async () => {
  const cree = await post('/admin/actualites', {
    titre: 'Événement Studio E',
    texte: 'Rendez-vous.',
    categorie: 'Actualité',
    audience: 'tous',
    date_evenement: '2027-08-22T09:30:00.000Z',
    lieu_evenement: 'Bonoua',
    inscription_en_ligne: true,
  }, jetonAdmin);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  assert.equal(cree.data.inscription_en_ligne, true);
  const admin = await get('/admin/actualites', jetonAdmin);
  const ligne = admin.data.find((a) => a.id === cree.data.id);
  assert.ok(ligne, 'événement dans la liste admin');
  assert.equal(ligne.inscription_en_ligne, true);
  assert.ok(String(ligne.date_evenement).includes('09:30'), 'horaire conservé');
});
}
