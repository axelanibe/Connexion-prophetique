// Vérification publique d'une carte de membre par QR, 6 déc. 2026 :
// GET /verify/<matricule>, page blanche aux couleurs CP, lecture seule,
// sans connexion. Le QR de la carte de membre et du badge de camp encode
// cette adresse. La page ne montre que le nom, le matricule,
// l'établissement et la photo du membre, jamais de donnée sensible,
// téléphone, e-mail, date de naissance, groupe sanguin.
// État réel de la carte : active (paiement carte confirmé), en attente
// (paiement carte en attente), non créée (aucun paiement carte).
// Même forme que la vérification des attestations
// (src/generer_attestation_pdf.js, pageVerificationAttestationHtml).

export const REGEX_MATRICULE = /^CP-[A-Z]{2}-\d{4,}$/;

// Matricule normalisé, ou null si le format est invalide : un matricule
// mal formé donne la page « Carte non trouvée », jamais une erreur.
export function normaliserMatricule(valeur) {
  const m = String(valeur ?? '').trim().toUpperCase();
  return REGEX_MATRICULE.test(m) ? m : null;
}

// État de la carte pour la page : l'absence du membre prime, puis le
// paiement confirmé, puis le paiement en attente.
export function etatCarte(membre, confirme, enAttente) {
  if (!membre) return 'introuvable';
  if (confirme) return 'active';
  if (enAttente) return 'en_attente';
  return 'non_creee';
}

// Photo exploitable : même contrôle que la carte PDF
// (src/generer_carte_pdf.js), une valeur mal formée est ignorée.
export function photoCarteValide(photo) {
  return typeof photo === 'string' && /^data:image\/(png|jpeg|jpg);base64,/.test(photo) ? photo : null;
}

// Initiales du membre, pour le carré sans photo, comme sur la carte.
export function initiales(nomComplet) {
  const mots = String(nomComplet ?? '').trim().split(/\s+/).filter(Boolean);
  return (mots.slice(0, 2).map((m) => m[0]).join('') || '?').toUpperCase();
}

export function echapperHtmlVerify(valeur) {
  return String(valeur ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LIBELLES_VERIFICATION_CARTE = {
  active: { titre: 'Carte active et vérifiée', couleur: '#1b7f3b' },
  en_attente: { titre: 'Création en attente', couleur: '#b45309' },
  non_creee: { titre: 'Carte non créée', couleur: '#555555' },
  introuvable: { titre: 'Carte non trouvée', couleur: '#555555' },
};

// Page lisible sur téléphone : c'est ce que voit une personne qui scanne le QR.
// entree : { etat, membre } ; membre : { nom_complet, matricule,
// etablissement?, photo_donnees? }. Aucun autre champ n'est lu, donc
// aucune donnée sensible ne peut fuiter sur cette page.
export function pageVerificationCarteHtml({ etat, membre }) {
  const { titre, couleur } = LIBELLES_VERIFICATION_CARTE[etat] ?? LIBELLES_VERIFICATION_CARTE.introuvable;
  const nom = String(membre?.nom_complet ?? '').trim().toUpperCase();
  const photo = photoCarteValide(membre?.photo_donnees);
  const etablissement = String(membre?.etablissement ?? '').trim();
  const portrait = membre
    ? photo
      ? `<img src="${echapperHtmlVerify(photo)}" alt="Photo du membre" style="width:96px;height:96px;object-fit:cover;border-radius:12px;border:2px solid #D4A72C;">`
      : `<div style="width:96px;height:96px;border-radius:12px;background:#0B1F3A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:700;">${echapperHtmlVerify(initiales(nom))}</div>`
    : '';
  const detail = membre
    ? `<div style="text-align:center;margin:0 0 16px;">${portrait}</div>
      <dl>
        <dt>Nom</dt><dd>${echapperHtmlVerify(nom)}</dd>
        <dt>Matricule</dt><dd>${echapperHtmlVerify(membre.matricule)}</dd>
        ${etablissement ? `<dt>Établissement</dt><dd>${echapperHtmlVerify(etablissement)}</dd>` : ''}
      </dl>`
    : '';
  const note = etat === 'introuvable'
    ? '<p>Vérifiez le matricule scanné, puis réessayez.</p>'
    : etat === 'en_attente'
      ? '<p>La carte sera vérifiable une fois validée par la structure.</p>'
      : etat === 'non_creee'
        ? '<p>Ce membre n’a pas encore de carte de membre.</p>'
        : '';
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vérification de carte - Connexion Prophétique</title>
<style>
  body { font-family: system-ui, sans-serif; background: #F5F6FA; color: #0B1F3A; margin: 0; padding: 24px; }
  main { max-width: 480px; margin: 0 auto; background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.08); border-top: 4px solid #D4A72C; }
  header { text-align: center; margin: 0 0 16px; }
  header .nom { font-size: 15px; font-weight: 700; letter-spacing: 1px; color: #0B1F3A; }
  header .sous-titre { font-size: 11px; letter-spacing: 3px; color: #D4A72C; font-weight: 700; margin-top: 4px; }
  h1 { font-size: 20px; text-align: center; color: ${couleur}; margin: 0 0 16px; }
  dl { display: grid; grid-template-columns: max-content 1fr; gap: 8px 16px; margin: 0; }
  dt { font-weight: 600; color: #555; }
  dd { margin: 0; word-break: break-word; }
  p { color: #555; }
  footer { margin-top: 20px; font-size: 13px; color: #666; text-align: center; }
</style></head>
<body><main>
  <header><div class="nom">CONNEXION PROPHÉTIQUE</div><div class="sous-titre">CARTE DE MEMBRE</div></header>
  <h1>${echapperHtmlVerify(titre)}</h1>
  ${detail}
  ${note}
  <footer>Connexion Prophétique — vérification officielle d’une carte de membre.<br>Cette page ne montre que le nom, le matricule, l’établissement et la photo du membre.</footer>
</main></body></html>`;
}
