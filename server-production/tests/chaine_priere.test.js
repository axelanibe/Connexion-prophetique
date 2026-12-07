// Tests de la chaîne de prière 24 h, d'après la maquette
// validée par Axel, 6 déc. 2026 : 24 créneaux d'une heure,
// 8 veilles de 3 heures, plusieurs veilleurs par heure
// sous leur vrai nom, mur public de requêtes, export
// WhatsApp.
//
// Partie pure seulement : elle teste les aides de
// src/chaine_priere.js sans serveur ni base, et tourne ici. La
// partie intégration (routes contre une base de test) n'est pas
// écrite : elle exigerait TEST_DATABASE_URL, comme pour les
// stories et les témoignages. Les routes sont vérifiées par le
// contrôle de démarrage et par l'exercice réel contre le
// serveur en ligne, comme pour les autres tranches serveur.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  NB_CRENEAUX,
  HEURE_MIN,
  HEURE_MAX,
  SUJET_REQUETE_MAX,
  VEILLES,
  VEILLES_A_CONFIRMER,
  veilleDeHeure,
  libelleCreneau,
  heureValide,
  normaliserHeure,
  jourValide,
  normaliserJour,
  jourPasse,
  validerEngagement,
  validerRequete,
  formaterVeilleurPublic,
  chaineComplete,
  compterCouverts,
  mesHeuresChaine,
  formaterRequetePublique,
  texteExportWhatsApp,
} from '../src/chaine_priere.js';

// ── Constantes ───────────────────────────────────────────────
test('constantes : 24 créneaux, heures 0 à 23', () => {
  assert.equal(NB_CRENEAUX, 24);
  assert.equal(HEURE_MIN, 0);
  assert.equal(HEURE_MAX, 23);
  assert.equal(SUJET_REQUETE_MAX, 500);
});

// ── Veilles ──────────────────────────────────────────────────
test('veilles : 8 veilles de 3 heures, à confirmer', () => {
  assert.equal(VEILLES.length, 8);
  assert.equal(VEILLES_A_CONFIRMER, true);
  assert.deepEqual(VEILLES.map((v) => v.debut), [0, 3, 6, 9, 12, 15, 18, 21]);
  assert.deepEqual(VEILLES.map((v) => v.nom), [
    'Minuit',
    'Matin Profond',
    'Aube Prophétique',
    'Matinée',
    'Midi',
    'Après-midi',
    'Soir',
    'Nuit',
  ]);
  for (const v of VEILLES) assert.equal(typeof v.theme, 'string');
});

test('veilleDeHeure : chaque heure dans sa veille', () => {
  assert.equal(veilleDeHeure(0).nom, 'Minuit');
  assert.equal(veilleDeHeure(2).nom, 'Minuit');
  assert.equal(veilleDeHeure(3).nom, 'Matin Profond');
  assert.equal(veilleDeHeure(8).nom, 'Aube Prophétique');
  assert.equal(veilleDeHeure(12).nom, 'Midi');
  assert.equal(veilleDeHeure(21).nom, 'Nuit');
  assert.equal(veilleDeHeure(23).nom, 'Nuit');
});

test('libelleCreneau : 8h à 9h, 23h à 0h', () => {
  assert.equal(libelleCreneau(8), '8h à 9h');
  assert.equal(libelleCreneau(0), '0h à 1h');
  assert.equal(libelleCreneau(23), '23h à 0h');
});

// ── Heure valide ─────────────────────────────────────────────
test('heureValide : entiers 0 à 23 seulement', () => {
  assert.equal(heureValide(0), true);
  assert.equal(heureValide(23), true);
  assert.equal(heureValide(12), true);
  assert.equal(heureValide(-1), false);
  assert.equal(heureValide(24), false);
  assert.equal(heureValide(8.5), false);
  assert.equal(heureValide('8'), false);
  assert.equal(heureValide(null), false);
  assert.equal(heureValide(undefined), false);
  assert.equal(heureValide(NaN), false);
});

// ── Normalisation ────────────────────────────────────────────
test('normaliserHeure : entier ou chaîne de chiffres, null sinon', () => {
  assert.equal(normaliserHeure(8), 8);
  assert.equal(normaliserHeure(0), 0);
  assert.equal(normaliserHeure('8'), 8);
  assert.equal(normaliserHeure(' 8 '), 8);
  assert.equal(normaliserHeure('8.5'), null);
  assert.equal(normaliserHeure('huit'), null);
  assert.equal(normaliserHeure(''), null);
  assert.equal(normaliserHeure(null), null);
  assert.equal(normaliserHeure(8.5), null);
});

// ── Validation d'engagement ──────────────────────────────────
test('validerEngagement : null quand l heure est bonne, 400 sinon', () => {
  assert.equal(validerEngagement({ heure: 0 }), null);
  assert.equal(validerEngagement({ heure: 23 }), null);
  assert.equal(validerEngagement({ heure: '8' }), null);
  assert.equal(validerEngagement({ heure: 8, jour: '2026-11-21' }), null);
  assert.equal(validerEngagement({ heure: 8, jour: '' }), null);
  assert.deepEqual(
    validerEngagement({ heure: 24 }),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: -1 }),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: 'huit' }),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerEngagement({}),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: 8.5 }),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: 8, jour: '21/11/2026' }),
    { statut: 400, message: 'Jour invalide : un jour AAAA-MM-JJ.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: 8, jour: '2026-02-30' }),
    { statut: 400, message: 'Jour invalide : un jour AAAA-MM-JJ.' },
  );
  assert.deepEqual(
    validerEngagement({ heure: 8, jour: '2026-13-01' }),
    { statut: 400, message: 'Jour invalide : un jour AAAA-MM-JJ.' },
  );
});

// ── Validation de requête ────────────────────────────────────
test('validerRequete : sujet et heure, 400 sinon', () => {
  assert.equal(validerRequete({ sujet: 'Prier pour ma famille', heure: 8 }), null);
  assert.equal(validerRequete({ sujet: '  Prier  ', heure: '8' }), null);
  assert.deepEqual(
    validerRequete({ sujet: '', heure: 8 }),
    { statut: 400, message: 'Écrivez votre sujet de prière.' },
  );
  assert.deepEqual(
    validerRequete({ sujet: '   ', heure: 8 }),
    { statut: 400, message: 'Écrivez votre sujet de prière.' },
  );
  assert.deepEqual(
    validerRequete({ sujet: 'x'.repeat(501), heure: 8 }),
    { statut: 400, message: 'Sujet trop long : 500 caractères au plus.' },
  );
  assert.equal(validerRequete({ sujet: 'x'.repeat(500), heure: 8 }), null);
  assert.deepEqual(
    validerRequete({ sujet: 'Prier', heure: 24 }),
    { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' },
  );
  assert.deepEqual(
    validerRequete({ heure: 8 }),
    { statut: 400, message: 'Écrivez votre sujet de prière.' },
  );
});

// ── Jour ─────────────────────────────────────────────────────
test('jourValide : AAAA-MM-JJ réel seulement', () => {
  assert.equal(jourValide('2026-11-21'), true);
  assert.equal(jourValide('2026-02-28'), true);
  assert.equal(jourValide('2024-02-29'), true);
  assert.equal(jourValide('2026-02-29'), false);
  assert.equal(jourValide('2026-02-30'), false);
  assert.equal(jourValide('2026-13-01'), false);
  assert.equal(jourValide('2026-00-10'), false);
  assert.equal(jourValide('2026-11-00'), false);
  assert.equal(jourValide('2026-11-32'), false);
  assert.equal(jourValide('21/11/2026'), false);
  assert.equal(jourValide('2026-11-2'), false);
  assert.equal(jourValide(''), false);
  assert.equal(jourValide(null), false);
  assert.equal(jourValide(undefined), false);
});

test('normaliserJour : le jour quand il est réel, null sinon', () => {
  assert.equal(normaliserJour('2026-11-21'), '2026-11-21');
  assert.equal(normaliserJour('2026-02-30'), null);
  assert.equal(normaliserJour('21/11/2026'), null);
  assert.equal(normaliserJour(''), null);
  assert.equal(normaliserJour(null), null);
});

test('jourPasse : avant aujourd hui seulement', () => {
  assert.equal(jourPasse('2026-11-20', '2026-11-21'), true);
  assert.equal(jourPasse('2026-11-21', '2026-11-21'), false);
  assert.equal(jourPasse('2026-11-22', '2026-11-21'), false);
  assert.equal(jourPasse('2025-12-31', '2026-01-01'), true);
});

// ── Forme publique d'un veilleur ─────────────────────────────
test('formaterVeilleurPublic : nom complet, mien seulement pour l appelant', () => {
  assert.deepEqual(
    formaterVeilleurPublic({ heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' }),
    { nom: 'KOFFI Marie', mien: false },
  );
  assert.deepEqual(
    formaterVeilleurPublic({ heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' }, 'm1'),
    { nom: 'KOFFI Marie', mien: true },
  );
  assert.deepEqual(
    formaterVeilleurPublic({ heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' }, 'm2'),
    { nom: 'KOFFI Marie', mien: false },
  );
  const public_ = formaterVeilleurPublic({ heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' });
  assert.equal('membre_id' in public_, false);
});

// ── Chaîne complète ──────────────────────────────────────────
test('chaineComplete : 24 créneaux dans l ordre, libres par défaut', () => {
  const chaine = chaineComplete([]);
  assert.equal(chaine.length, 24);
  assert.deepEqual(chaine[0], { heure: 0, veilleurs: [] });
  assert.deepEqual(chaine[23], { heure: 23, veilleurs: [] });
  for (let h = 0; h < 24; h += 1) assert.equal(chaine[h].heure, h);
});

test('chaineComplete : plusieurs veilleurs par heure, noms complets', () => {
  const chaine = chaineComplete([
    { heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' },
    { heure: 8, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
    { heure: 20, membre_id: 'm3', nom_complet: 'DIALLO Awa' },
  ]);
  assert.equal(chaine.length, 24);
  assert.deepEqual(chaine[8], {
    heure: 8,
    veilleurs: [
      { nom: 'KOFFI Marie', mien: false },
      { nom: 'ANIBE Axel', mien: false },
    ],
  });
  assert.deepEqual(chaine[20].veilleurs, [{ nom: 'DIALLO Awa', mien: false }]);
  assert.deepEqual(chaine[9], { heure: 9, veilleurs: [] });
});

test('chaineComplete : mon inscription porte le drapeau mien', () => {
  const chaine = chaineComplete([
    { heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' },
    { heure: 20, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
  ], 'm2');
  assert.deepEqual(chaine[8].veilleurs, [{ nom: 'KOFFI Marie', mien: false }]);
  assert.deepEqual(chaine[20].veilleurs, [{ nom: 'ANIBE Axel', mien: true }]);
});

test('chaineComplete : heures hors limites ignorées', () => {
  const chaine = chaineComplete([
    { heure: 24, membre_id: 'mx', nom_complet: 'Hors Limites' },
    { heure: -1, membre_id: 'my', nom_complet: 'Hors Limites' },
    { heure: 8, membre_id: 'm1', nom_complet: 'Premier' },
  ]);
  assert.equal(chaine.length, 24);
  assert.deepEqual(chaine[8].veilleurs, [{ nom: 'Premier', mien: false }]);
  assert.deepEqual(chaine[23], { heure: 23, veilleurs: [] });
});

test('chaineComplete : liste nulle ou absente, chaîne vide', () => {
  assert.equal(chaineComplete(null).length, 24);
  assert.equal(chaineComplete(undefined).length, 24);
});

// ── Heures couvertes et mes heures ───────────────────────────
test('compterCouverts : 0 vide, 1 avec deux veilleurs à la même heure', () => {
  assert.equal(compterCouverts([]), 0);
  assert.equal(compterCouverts(chaineComplete([])), 0);
  assert.equal(compterCouverts(chaineComplete([
    { heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' },
    { heure: 8, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
    { heure: 20, membre_id: 'm3', nom_complet: 'DIALLO Awa' },
  ])), 2);
  assert.equal(compterCouverts(null), 0);
});

test('mesHeuresChaine : mes heures seulement, plusieurs possibles', () => {
  const chaine = chaineComplete([
    { heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' },
    { heure: 8, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
    { heure: 20, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
  ], 'm2');
  assert.deepEqual(mesHeuresChaine(chaine), [8, 20]);
  assert.deepEqual(mesHeuresChaine(chaineComplete([])), []);
});

// ── Forme publique d'une requête ─────────────────────────────
test('formaterRequetePublique : nom, sujet, heure, mienne pour l auteur', () => {
  assert.deepEqual(
    formaterRequetePublique({ id: 'r1', membre_id: 'm1', nom_complet: 'KOFFI Marie', sujet: 'Prier pour ma famille', heure: 8, cree_le: '2026-12-06T10:00:00Z' }),
    { id: 'r1', nom: 'KOFFI Marie', sujet: 'Prier pour ma famille', heure: 8, cree_le: '2026-12-06T10:00:00Z', mienne: false },
  );
  assert.equal(
    formaterRequetePublique({ id: 'r1', membre_id: 'm1', nom_complet: 'KOFFI Marie', sujet: 'Prier', heure: 8 }, 'm1').mienne,
    true,
  );
});

// ── Export WhatsApp ──────────────────────────────────────────
test('texteExportWhatsApp : vide, invitation seulement', () => {
  assert.equal(
    texteExportWhatsApp(chaineComplete([])),
    'CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE\n'
    + 'Couverture, 0 heures sur 24, soit 0 pour cent.\n'
    + '\n'
    + 'Aucune inscription pour le moment. Choisissez votre heure et rejoignez la chaîne.',
  );
});

test('texteExportWhatsApp : veilles, heures et veilleurs', () => {
  assert.equal(
    texteExportWhatsApp(chaineComplete([
      { heure: 8, membre_id: 'm1', nom_complet: 'KOFFI Marie' },
      { heure: 8, membre_id: 'm2', nom_complet: 'ANIBE Axel' },
      { heure: 21, membre_id: 'm3', nom_complet: 'DIALLO Awa' },
    ])),
    'CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE\n'
    + 'Couverture, 2 heures sur 24, soit 8 pour cent.\n'
    + '\n'
    + 'Veille de Aube Prophétique (06h à 09h)\n'
    + '  08h à 09h, KOFFI Marie, ANIBE Axel\n'
    + 'Veille de Nuit (21h à 00h)\n'
    + '  21h à 22h, DIALLO Awa',
  );
});
