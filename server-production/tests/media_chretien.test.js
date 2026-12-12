// Tests Média Chrétien, lot A, 11 déc. 2026. Aides pures
// seulement, sans base. Rubriques fermées, statuts de
// publication, visibilité programmée, lien Facebook de la
// structure, calendrier éditorial commun.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RUBRIQUES_MEDIA,
  STATUTS_PUBLICATION_MEDIA,
  rubriqueMedia,
  statutPublicationMedia,
  publicationMediaVisible,
  normaliserPublicationMedia,
  lienFacebookValide,
  formaterElementCalendrierMedia,
  trierCalendrierMedia,
} from '../src/media_chretien.js';

test('rubriques : Parole Vivante phare, liste fermée', () => {
  assert.deepEqual(RUBRIQUES_MEDIA, [
    'parole_vivante',
    'enseignements',
    'actualites',
    'temoignages',
    'directs',
  ]);
  assert.equal(rubriqueMedia('directs', 'actualites'), 'directs');
  assert.equal(rubriqueMedia('inconnue', 'actualites'), 'actualites');
});

test('statuts : brouillon, modération Bureau, publié, refusé', () => {
  assert.deepEqual(STATUTS_PUBLICATION_MEDIA, [
    'brouillon',
    'en_moderation',
    'publie',
    'refuse',
  ]);
  assert.equal(statutPublicationMedia({ brouillon: true }), 'brouillon');
  assert.equal(statutPublicationMedia({ publie: false }), 'brouillon');
  assert.equal(statutPublicationMedia({}), 'publie');
  assert.equal(
    statutPublicationMedia({ statut_publication: 'en_moderation' }),
    'en_moderation',
  );
});

test('visibilité : seul publié à date paraît', () => {
  const maintenant = new Date('2026-12-11T12:00:00Z');
  assert.equal(publicationMediaVisible({}, maintenant), true);
  assert.equal(
    publicationMediaVisible({ statut_publication: 'brouillon' }, maintenant),
    false,
  );
  assert.equal(
    publicationMediaVisible({ statut_publication: 'en_moderation' }, maintenant),
    false,
  );
  assert.equal(
    publicationMediaVisible({ statut_publication: 'refuse' }, maintenant),
    false,
  );
  assert.equal(
    publicationMediaVisible(
      { statut_publication: 'publie', programmee_le: '2026-12-12T12:00:00Z' },
      maintenant,
    ),
    false,
  );
  assert.equal(
    publicationMediaVisible(
      { statut_publication: 'publie', programmee_le: '2026-12-10T12:00:00Z' },
      maintenant,
    ),
    true,
  );
});

test('normalisation : le statut pilote les anciens champs', () => {
  assert.deepEqual(
    normaliserPublicationMedia(
      { rubrique: 'enseignements', statut_publication: 'en_moderation' },
      'parole_vivante',
    ),
    {
      rubrique: 'enseignements',
      statut_publication: 'en_moderation',
      brouillon: true,
      publie: false,
    },
  );
  assert.equal(
    normaliserPublicationMedia({ statut_publication: 'publie' }, 'actualites')
      .brouillon,
    false,
  );
});

test('lien Facebook : vide ou facebook.com en https seulement', () => {
  assert.equal(lienFacebookValide(''), true);
  assert.equal(lienFacebookValide('https://www.facebook.com/exemple'), true);
  assert.equal(lienFacebookValide('http://www.facebook.com/exemple'), false);
  assert.equal(lienFacebookValide('https://exemple.com/page'), false);
  assert.equal(lienFacebookValide('pas une adresse'), false);
});

test('calendrier : forme commune et tri par date', () => {
  const elements = trierCalendrierMedia([
    formaterElementCalendrierMedia('actualites', {
      id: '2',
      titre: 'Plus tard',
      programmee_le: '2026-12-20T10:00:00Z',
      statut_publication: 'publie',
    }),
    formaterElementCalendrierMedia('temoignages', {
      id: '1',
      texte: 'Témoignage en attente',
      statut: 'en_attente',
      cree_le: '2026-12-11T10:00:00Z',
    }),
    formaterElementCalendrierMedia('directs', {
      id: '3',
      titre: 'Direct',
      date: '2026-12-13',
    }),
  ]);
  assert.deepEqual(
    elements.map((e) => e.id),
    ['1', '3', '2'],
  );
  assert.equal(elements[0].rubrique, 'temoignages');
  assert.equal(elements[0].statut_publication, 'en_moderation');
  assert.equal(elements[1].rubrique, 'directs');
});
