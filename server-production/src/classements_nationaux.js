/**
 * Calcul des palmarès nationaux par discipline.
 * Chaque discipline conserve son propre classement et son propre barème.
 */

/**
 * Retient le meilleur résultat soumis de chaque participant pour une épreuve.
 * En cas d'égalité individuelle, la première soumission est affichée en premier.
 * Les rangs restent ex aequo lorsque le score est identique.
 */
export function calculerClassementQuiz(resultats = []) {
  if (!Array.isArray(resultats)) {
    throw new TypeError('Les résultats du quiz doivent être une liste.');
  }
  const meilleurs = new Map();
  for (const resultat of resultats) {
    if (!resultat?.membre_id
      || !Number.isInteger(resultat.score) || resultat.score < 0
      || !Number.isInteger(resultat.total) || resultat.total <= 0) continue;
    const precedent = meilleurs.get(resultat.membre_id);
    const date = resultat.soumise_le ? new Date(resultat.soumise_le).getTime() : Number.MAX_SAFE_INTEGER;
    const datePrecedente = precedent?.soumise_le
      ? new Date(precedent.soumise_le).getTime()
      : Number.MAX_SAFE_INTEGER;
    if (!precedent || resultat.score > precedent.score
      || (resultat.score === precedent.score && date < datePrecedente)) {
      meilleurs.set(resultat.membre_id, resultat);
    }
  }
  const tries = [...meilleurs.values()].sort((a, b) =>
    b.score - a.score
    || new Date(a.soumise_le ?? 8640000000000000) - new Date(b.soumise_le ?? 8640000000000000)
    || String(a.nom_complet ?? '').localeCompare(String(b.nom_complet ?? ''), 'fr'));
  let rang = 0;
  let scorePrecedent = null;
  return tries.map((ligne, index) => {
    if (ligne.score !== scorePrecedent) rang = index + 1;
    scorePrecedent = ligne.score;
    return {
      rang,
      membre_id: ligne.membre_id,
      nom_complet: ligne.nom_complet,
      score: ligne.score,
      total: ligne.total,
      soumise_le: ligne.soumise_le,
    };
  });
}
