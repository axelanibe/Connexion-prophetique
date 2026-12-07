// Groupe sanguin du membre, 6 déc. 2026 : liste fermée des 8
// groupes, ou vide pour effacer. Donnée de santé, jamais
// exposée sur une page publique, jamais dans les logs, jamais
// dans un QR.
export const GROUPES_SANGUINS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

/// Normalise un groupe sanguin saisi : valeur de la liste
/// fermée, chaîne vide pour effacer, null quand la valeur
/// n'est dans aucun des deux cas.
export function normaliserGroupeSanguin(valeur) {
  if (valeur === null || valeur === undefined) return null;
  const v = String(valeur).trim().toUpperCase();
  if (v === '') return '';
  return GROUPES_SANGUINS.includes(v) ? v : null;
}
