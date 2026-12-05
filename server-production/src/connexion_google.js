// Connexion Google, 5 déc. 2026 : vérification du jeton
// d'identité Google et décision sans fusion automatique.
//
// Le serveur ne fait jamais confiance au jeton tel que
// l'application le présente : il le fait vérifier par Google
// (tokeninfo), puis applique la règle décidée par Axel :
// un compte Google dont l'e-mail correspond à un membre
// existant ne fusionne jamais silencieusement. Le serveur
// répond 409 fusion_requise, et c'est le membre qui choisit,
// lier avec son mot de passe existant, ou créer un compte
// séparé avec un autre e-mail. Un compte Google sans membre
// existant crée un compte séparé, jamais rattaché à un autre.
//
// Aucune dépendance nouvelle : tokeninfo est appelé par le
// fetch natif de Node 20, la validation est pure ici pour
// être testée sans base ni réseau.

/// Émetteurs acceptés pour un jeton d'identité Google.
export const EMETTEURS_JETON_GOOGLE = [
  'https://accounts.google.com',
  'accounts.google.com',
];

/// Valide la réponse tokeninfo de Google pour le client
/// attendu. Renvoie { sub, email, nom }. Lève une erreur
/// avec un message clair dans tous les autres cas.
export function verifierJetonGoogleInfo(info, clientIdAttendu) {
  if (!info || typeof info !== 'object') {
    throw new Error('Jeton Google invalide.');
  }
  if (info.aud !== clientIdAttendu) {
    throw new Error('Jeton Google émis pour une autre application.');
  }
  if (!EMETTEURS_JETON_GOOGLE.includes(info.iss)) {
    throw new Error('Jeton Google émis par un émetteur inconnu.');
  }
  if (typeof info.exp !== 'number' && typeof info.exp !== 'string') {
    throw new Error('Jeton Google sans expiration.');
  }
  if (Number(info.exp) * 1000 <= Date.now()) {
    throw new Error('Jeton Google expiré.');
  }
  if (info.email_verified !== 'true' && info.email_verified !== true) {
    throw new Error('Adresse e-mail Google non vérifiée.');
  }
  const email = String(info.email ?? '').trim().toLowerCase();
  const sub = String(info.sub ?? '').trim();
  if (!email.includes('@') || sub === '') {
    throw new Error('Jeton Google sans e-mail ni identifiant.');
  }
  return { sub, email, nom: String(info.name ?? '').trim() };
}

/// Vrai quand le nom complet a au moins deux mots, même
/// règle que l'inscription : prénom et nom.
export function nomCompletValide(nom) {
  return String(nom ?? '').trim().split(/\s+/).filter(Boolean).length >= 2;
}

/// Décision de POST /auth/google une fois le jeton vérifié.
/// utilisateur : ligne utilisateurs trouvée par e-mail, ou
/// null. lie : vrai quand ce compte porte déjà ce sub Google.
/// choix : 'lier' quand le membre a confirmé la liaison avec
/// son mot de passe existant, sinon null.
/// Renvoie 'connecter', 'fusion_requise', 'lier' ou 'creer'.
export function deciderConnexionGoogle({ utilisateur, lie, choix }) {
  if (utilisateur == null) return 'creer';
  if (lie) return 'connecter';
  if (choix === 'lier') return 'lier';
  return 'fusion_requise';
}
