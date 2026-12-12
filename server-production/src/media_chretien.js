// Média Chrétien intégré, lot A, 11 déc. 2026.
// Département sous tutelle de CONNEXION PROPHÉTIQUE, marque MC.
// Ce module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base.
// Les rubriques réutilisent les tables existantes. Les
// enseignements portent Enseignements et Parole Vivante,
// les actualités portent Actualités, les témoignages et les
// cultes en direct gardent leurs tables et leurs routes.
// Aucun contenu n'est inventé ici.

/// Rubriques de Média Chrétien, liste fermée. Parole Vivante
/// est la rubrique phare, sans section séparée.
export const RUBRIQUES_MEDIA = [
  'parole_vivante',
  'enseignements',
  'actualites',
  'temoignages',
  'directs',
];

/// Statuts de publication, liste fermée. Brouillon reste dans
/// l'atelier, en_moderation attend le Bureau, publie est
/// visible à sa date, refuse ne paraît jamais.
export const STATUTS_PUBLICATION_MEDIA = [
  'brouillon',
  'en_moderation',
  'publie',
  'refuse',
];

export function rubriqueMediaValide(valeur) {
  return RUBRIQUES_MEDIA.includes(valeur);
}

export function statutPublicationMediaValide(valeur) {
  return STATUTS_PUBLICATION_MEDIA.includes(valeur);
}

/// Rubrique retenue. Une valeur hors liste retombe sur le
/// défaut de la table, jamais sur une rubrique inventée.
export function rubriqueMedia(valeur, defaut) {
  return rubriqueMediaValide(valeur) ? valeur : defaut;
}

/// Statut retenu. Sans statut explicite, l'ancien champ
/// brouillon ou publie décide, pour ne rien changer aux
/// publications existantes.
export function statutPublicationMedia({ statut_publication, brouillon, publie } = {}) {
  if (statutPublicationMediaValide(statut_publication)) {
    return statut_publication;
  }
  if (brouillon === true || publie === false) return 'brouillon';
  return 'publie';
}

/// Vrai quand le contenu peut paraître maintenant. Statut
/// publie, date programmée atteinte, ancien champ cohérent.
export function publicationMediaVisible(ligne = {}, maintenant = new Date()) {
  if (statutPublicationMedia(ligne) !== 'publie') return false;
  if (ligne.brouillon === true || ligne.publie === false) return false;
  if (ligne.programmee_le) {
    const date = new Date(ligne.programmee_le);
    if (Number.isNaN(date.getTime()) || date > maintenant) return false;
  }
  return true;
}

/// Champs de publication normalisés pour une écriture. Le
/// statut pilote les anciens champs, brouillon côté
/// actualités, publie côté enseignements, pour que les
/// anciennes lectures restent justes.
export function normaliserPublicationMedia(corps = {}, defautRubrique) {
  const statut = statutPublicationMedia(corps);
  return {
    rubrique: rubriqueMedia(corps.rubrique, defautRubrique),
    statut_publication: statut,
    brouillon: statut !== 'publie',
    publie: statut === 'publie',
  };
}

/// Lien de la page Facebook de la structure. Vide quand la
/// structure ne l'a pas renseigné. Sinon, une adresse https
/// de facebook.com seulement, jamais un autre domaine.
export function lienFacebookValide(valeur) {
  if (valeur == null || valeur === '') return true;
  if (typeof valeur !== 'string' || valeur.length > 300) return false;
  try {
    const url = new URL(valeur);
    return (
      url.protocol === 'https:' &&
      ['facebook.com', 'www.facebook.com', 'm.facebook.com'].includes(
        url.hostname.toLowerCase(),
      )
    );
  } catch {
    return false;
  }
}

/// Un élément du calendrier éditorial, forme commune aux
/// enseignements, actualités, témoignages et directs.
/// La date retenue est la programmation, sinon la
/// publication, sinon la création.
export function formaterElementCalendrierMedia(source, ligne = {}) {
  const date =
    ligne.programmee_le ??
    ligne.publiee_le ??
    ligne.publie_le ??
    ligne.date ??
    ligne.cree_le ??
    null;
  return {
    id: ligne.id ?? null,
    source,
    rubrique: rubriqueMedia(
      ligne.rubrique,
      source === 'actualites'
        ? 'actualites'
        : source === 'temoignages'
          ? 'temoignages'
          : source === 'directs'
            ? 'directs'
            : 'parole_vivante',
    ),
    titre: ligne.titre ?? '',
    texte: ligne.texte ?? ligne.description ?? '',
    statut_publication:
      source === 'temoignages'
        ? ligne.statut === 'approuve'
          ? 'publie'
          : ligne.statut === 'refuse'
            ? 'refuse'
            : 'en_moderation'
        : statutPublicationMedia(ligne),
    date: date instanceof Date ? date.toISOString() : date,
    programmee_le:
      ligne.programmee_le instanceof Date
        ? ligne.programmee_le.toISOString()
        : (ligne.programmee_le ?? null),
  };
}

/// Calendrier trié par date croissante, sans date en dernier.
export function trierCalendrierMedia(elements = []) {
  return [...elements].sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : null;
    const db = b.date ? new Date(b.date).getTime() : null;
    if (da == null && db == null) return String(a.titre).localeCompare(String(b.titre));
    if (da == null) return 1;
    if (db == null) return -1;
    return da - db;
  });
}
