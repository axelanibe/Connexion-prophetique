/**
 * Règles pures du tournoi de football.
 * Seuls les matchs validés alimentent le classement.
 */
export function validerEquipeFootball(input = {}) {
  const nom = typeof input.nom === 'string' ? input.nom.trim() : '';
  const code = typeof input.code === 'string' ? input.code.trim().toUpperCase() : '';
  if (nom.length < 2 || nom.length > 80) return { ok: false, erreur: 'Le nom de l’équipe doit contenir entre 2 et 80 caractères.' };
  if (code && !/^[A-Z0-9_-]{2,12}$/.test(code)) return { ok: false, erreur: 'Le code doit contenir 2 à 12 caractères alphanumériques.' };
  return { ok: true, valeur: { nom, code: code || null } };
}

export function validerCompositionFootball(input = {}) {
  const membreId = input.membre_id;
  const numero = input.numero;
  const poste = typeof input.poste === 'string' ? input.poste.trim() : '';
  if (typeof membreId !== 'string' || !membreId.trim()) return { ok: false, erreur: 'Identifiant du membre invalide.' };
  if (!Number.isInteger(numero) || numero < 1 || numero > 99) return { ok: false, erreur: 'Le numéro doit être compris entre 1 et 99.' };
  if (poste.length > 40) return { ok: false, erreur: 'Le poste ne peut dépasser 40 caractères.' };
  return { ok: true, valeur: { membre_id: membreId, numero, poste: poste || null } };
}

export function validerRencontreFootball(input = {}) {
  const domicile = input.equipe_domicile_id;
  const exterieur = input.equipe_exterieur_id;
  if (typeof domicile !== 'string' || typeof exterieur !== 'string' || !domicile || !exterieur || domicile === exterieur) {
    return { ok: false, erreur: 'Une rencontre doit opposer deux équipes différentes.' };
  }
  const journee = input.journee ?? 1;
  if (!Number.isInteger(journee) || journee < 1 || journee > 100) return { ok: false, erreur: 'La journée doit être comprise entre 1 et 100.' };
  if (input.date_prevue != null && (typeof input.date_prevue !== 'string' || Number.isNaN(Date.parse(input.date_prevue)))) {
    return { ok: false, erreur: 'La date prévue est invalide.' };
  }
  return { ok: true, valeur: { equipe_domicile_id: domicile, equipe_exterieur_id: exterieur, journee, date_prevue: input.date_prevue ?? null, lieu: typeof input.lieu === 'string' ? input.lieu.trim().slice(0, 160) : null } };
}

/**
 * Classement calculé exclusivement à partir des rencontres validées.
 * Barème standard : victoire 3 points, nul 1 point, défaite 0.
 */
export function calculerClassementFootball(equipes = [], matchs = []) {
  if (!Array.isArray(equipes) || !Array.isArray(matchs)) throw new TypeError('Les équipes et les matchs doivent être des listes.');
  const classement = new Map();
  for (const equipe of equipes) {
    if (!equipe?.id || classement.has(equipe.id)) continue;
    classement.set(equipe.id, { equipe_id: equipe.id, nom: equipe.nom, joues: 0, gagnes: 0, nuls: 0, perdus: 0, buts_pour: 0, buts_contre: 0, difference_buts: 0, points: 0 });
  }
  for (const match of matchs) {
    if (match?.statut !== 'valide') continue;
    const domicile = classement.get(match.equipe_domicile_id);
    const exterieur = classement.get(match.equipe_exterieur_id);
    const a = match.score_domicile;
    const b = match.score_exterieur;
    if (!domicile || !exterieur || !Number.isInteger(a) || a < 0 || !Number.isInteger(b) || b < 0) continue;
    domicile.joues++; exterieur.joues++;
    domicile.buts_pour += a; domicile.buts_contre += b;
    exterieur.buts_pour += b; exterieur.buts_contre += a;
    if (a > b) { domicile.gagnes++; domicile.points += 3; exterieur.perdus++; }
    else if (a < b) { exterieur.gagnes++; exterieur.points += 3; domicile.perdus++; }
    else { domicile.nuls++; exterieur.nuls++; domicile.points++; exterieur.points++; }
  }
  const lignes = [...classement.values()].map((ligne) => ({ ...ligne, difference_buts: ligne.buts_pour - ligne.buts_contre }));
  lignes.sort((a, b) => b.points - a.points || b.difference_buts - a.difference_buts || b.buts_pour - a.buts_pour || a.nom.localeCompare(b.nom, 'fr'));
  return lignes.map((ligne, index) => ({ rang: index + 1, ...ligne }));
}
