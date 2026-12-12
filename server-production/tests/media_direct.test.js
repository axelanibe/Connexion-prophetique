// Tests direct automatique Média Chrétien, 11 déc. 2026.
// Aides pures seulement, sans base ni réseau. Preuves
// exigées avant tout état en direct, état inconnu honnête
// sans preuve, transition notifiée une seule fois.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LIEN_YOUTUBE_DEFAUT,
  LIEN_FACEBOOK_DEFAUT,
  lienYoutubeValide,
  urlLiveYoutube,
  handleYoutube,
  idVideoYoutube,
  analyserPageLiveYoutube,
  analyserReponseApiYoutube,
  estUrlVideoFacebook,
  urlIntegrationFacebook,
  analyserReponseFacebook,
  prochainDirectProgramme,
  rediffusionsConnues,
  transitionDirectANotifier,
  validerMessageDirect,
  formaterMessageDirect,
} from '../src/media_direct.js';

test('liens par défaut et validation de la chaîne YouTube', () => {
  assert.equal(LIEN_YOUTUBE_DEFAUT, 'https://youtube.com/@connexionprophetique');
  assert.equal(LIEN_FACEBOOK_DEFAUT, 'https://facebook.com/CILE2022');
  assert.equal(lienYoutubeValide(''), true);
  assert.equal(lienYoutubeValide(LIEN_YOUTUBE_DEFAUT), true);
  assert.equal(lienYoutubeValide('https://www.youtube.com/channel/UCabc123_-x'), true);
  assert.equal(lienYoutubeValide('https://www.youtube.com/watch?v=abc12345678'), false);
  assert.equal(lienYoutubeValide('http://youtube.com/@connexionprophetique'), false);
  assert.equal(lienYoutubeValide('https://exemple.com/@connexionprophetique'), false);
  assert.equal(urlLiveYoutube(LIEN_YOUTUBE_DEFAUT), 'https://www.youtube.com/@connexionprophetique/live');
  assert.equal(handleYoutube(LIEN_YOUTUBE_DEFAUT), '@connexionprophetique');
  assert.equal(idVideoYoutube('https://youtu.be/abc12345678'), 'abc12345678');
  assert.equal(idVideoYoutube('https://www.youtube.com/@connexionprophetique'), null);
});

const pageDirect = (extra = '') => `<!doctype html><html><head>
<link rel="canonical" href="https://www.youtube.com/watch?v=abc12345678">
<meta property="og:title" content="Culte du dimanche">
</head><body><script>var ytInitialData = {};</script>
<script>var r = {"videoDetails":{"isLiveContent":true,"isLive":true}};</script>
${extra}</body></html>`;

test('page publique YouTube : direct seulement sur preuves', () => {
  const direct = analyserPageLiveYoutube(pageDirect());
  assert.equal(direct.etat, 'en_direct');
  assert.equal(direct.video_id, 'abc12345678');
  assert.equal(direct.titre, 'Culte du dimanche');

  // Rediffusion, isLiveContent vrai mais isLive faux.
  const replay = pageDirect().replace('"isLive":true', '"isLive":false');
  assert.equal(analyserPageLiveYoutube(replay).etat, 'hors_direct');

  // Marqueur sans vidéo canonique, jamais un direct inventé.
  const sansVideo = '<html><body><script>var ytInitialData = {"isLive":true};</script>'
    + 'x'.repeat(300) + '</body></html>';
  assert.equal(analyserPageLiveYoutube(sansVideo).etat, 'hors_direct');

  // Page chaîne servie à la place du direct.
  const chaine = '<html><head><link rel="canonical" '
    + 'href="https://www.youtube.com/@connexionprophetique"></head><body>'
    + '<script>var ytInitialData = {};</script>' + 'x'.repeat(300) + '</body></html>';
  assert.equal(analyserPageLiveYoutube(chaine).etat, 'hors_direct');

  // Consentement ou page vide, état inconnu honnête.
  assert.equal(analyserPageLiveYoutube('').etat, 'inconnu');
  const consentement = '<html><body>Before you continue to YouTube'
    + 'x'.repeat(300) + '</body></html>';
  assert.equal(analyserPageLiveYoutube(consentement).etat, 'inconnu');
});

test('API officielle YouTube : seul liveBroadcastContent live compte', () => {
  const direct = analyserReponseApiYoutube({
    items: [{
      id: { videoId: 'abc12345678' },
      snippet: { title: 'Direct', liveBroadcastContent: 'live' },
    }],
  });
  assert.equal(direct.etat, 'en_direct');
  const upcoming = analyserReponseApiYoutube({
    items: [{
      id: { videoId: 'abc12345678' },
      snippet: { title: 'Bientôt', liveBroadcastContent: 'upcoming' },
    }],
  });
  assert.equal(upcoming.etat, 'hors_direct');
  assert.equal(analyserReponseApiYoutube({}).etat, 'hors_direct');
});

test('Facebook : vidéo réelle intégrable, page seule non', () => {
  assert.equal(estUrlVideoFacebook(LIEN_FACEBOOK_DEFAUT), false);
  assert.equal(urlIntegrationFacebook(LIEN_FACEBOOK_DEFAUT), null);
  const video = 'https://www.facebook.com/CILE2022/videos/1234567890/';
  assert.equal(estUrlVideoFacebook(video), true);
  assert.match(urlIntegrationFacebook(video), /plugins\/video\.php\?href=/);
  assert.equal(estUrlVideoFacebook('https://exemple.com/videos/1'), false);

  const direct = analyserReponseFacebook({
    data: [{ id: '9', status: 'LIVE', title: 'Direct', permalink_url: '/CILE2022/videos/9/' }],
  });
  assert.equal(direct.etat, 'en_direct');
  assert.equal(direct.url_direct, 'https://www.facebook.com/CILE2022/videos/9/');
  assert.equal(analyserReponseFacebook({ data: [{ status: 'VOD' }] }).etat, 'hors_direct');
});

test('prochain direct et rediffusions depuis cultes_direct', () => {
  const maintenant = new Date('2026-12-11T12:00:00Z');
  const cultes = [
    { id: '1', statut: 'à venir', date: '2026-12-20', url_replay: '' },
    { id: '2', statut: 'à venir', date: '2026-12-13', url_replay: '' },
    { id: '3', statut: 'à venir', date: '2026-12-01', url_replay: '' },
    { id: '4', statut: 'terminé', date: '2026-12-06', url_replay: 'https://youtube.com/watch?v=abc12345678' },
    { id: '5', statut: 'terminé', date: '2026-11-29', url_replay: '' },
  ];
  assert.equal(prochainDirectProgramme(cultes, maintenant).id, '2');
  assert.deepEqual(rediffusionsConnues(cultes).map((c) => c.id), ['4']);
});

test('transition notifiée une seule fois par direct', () => {
  const actuel = { etat: 'en_direct', video_id: 'abc12345678', url_direct: 'https://youtube.com/watch?v=abc12345678' };
  assert.equal(transitionDirectANotifier(null, actuel), true);
  assert.equal(transitionDirectANotifier({ etat: 'hors_direct', reference: '' }, actuel), true);
  assert.equal(transitionDirectANotifier({ etat: 'en_direct', reference: 'abc12345678' }, actuel), false);
  assert.equal(transitionDirectANotifier({ etat: 'en_direct', reference: 'autre123456' }, actuel), true);
  assert.equal(transitionDirectANotifier(null, { etat: 'inconnu' }), false);
});

test('chat du direct : validation et masquage', () => {
  assert.equal(validerMessageDirect({ texte: 'Amen' }), null);
  assert.equal(validerMessageDirect({ texte: '  ' }).statut, 400);
  assert.equal(validerMessageDirect({ texte: 'x'.repeat(501) }).statut, 400);
  const ligne = { id: 'm1', auteur_nom: 'Marie', texte: 'Amen', masque: true, cree_le: '2026-12-11T12:00:00Z' };
  assert.equal(formaterMessageDirect(ligne).texte, '');
  assert.equal(formaterMessageDirect(ligne, { moderation: true }).texte, 'Amen');
});
