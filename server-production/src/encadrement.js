// Encadrement spirituel, 9 déc. 2026 : la structure affecte
// un responsable à un membre, le membre voit son responsable,
// le responsable voit ses jeunes et note ses échanges, le
// membre sans responsable peut demander un responsable. Ce
// module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base, comme
// src/parrainages.js. Les routes vivent dans server.js.
//
// Un membre n'a qu'un seul responsable actif, l'unicité
// partielle en base protège deux affectations en même temps.
// N'importe quel membre peut être désigné responsable par la
// structure, comme un parrain : aucun rôle nouveau n'est
// inventé. La demande est une ligne à part, effacée à
// l'affectation. Le dernier contact et la note vivent sur
// l'affectation, notés par le responsable ou la structure,
// jamais déduits d'une lecture.

/// Statuts d'une affectation, dans l'ordre de sa vie.
export const STATUTS_ENCADREMENT = ['actif', 'clos'];

/// Vrai quand la valeur est un UUID.
export function uuidValide(valeur) {
  return typeof valeur === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(valeur);
}

/// Refus d'affectation, null quand tout est bon. Les deux
/// membres sont obligatoires, distincts, et désignés par leur
/// identifiant, jamais par un nom saisi, pour ne jamais créer
/// un membre par erreur.
export function validerAffectation({ jeune_id, responsable_id }) {
  if (!uuidValide(jeune_id)) return { statut: 400, message: 'Le membre à encadrer est obligatoire.' };
  if (!uuidValide(responsable_id)) return { statut: 400, message: 'Le responsable est obligatoire.' };
  if (jeune_id === responsable_id) return { statut: 400, message: 'Le jeune et le responsable doivent être deux membres différents.' };
  return null;
}

/// Refus de notation d'un échange, null quand tout est bon.
/// La note est un texte court, 1 000 caractères au plus.
export function validerContact({ note }) {
  if (note != null && typeof note !== 'string') return { statut: 400, message: 'La note est invalide.' };
  if (typeof note === 'string' && note.length > 1000) return { statut: 400, message: 'La note dépasse 1 000 caractères.' };
  return null;
}

/// Forme publique d'une affectation : identifiants, noms
/// affichés tels que la carte les porte, dates et statut.
export function formaterAffectation(ligne) {
  return {
    id: ligne.id,
    jeune_id: ligne.jeune_id,
    jeune_nom: ligne.jeune_nom ?? '',
    responsable_id: ligne.responsable_id,
    responsable_nom: ligne.responsable_nom ?? '',
    statut: ligne.statut,
    date_debut: ligne.date_debut instanceof Date ? ligne.date_debut.toISOString().slice(0, 10) : String(ligne.date_debut ?? '').slice(0, 10),
    dernier_contact_le: ligne.dernier_contact_le == null
      ? null
      : (ligne.dernier_contact_le instanceof Date ? ligne.dernier_contact_le.toISOString().slice(0, 10) : String(ligne.dernier_contact_le).slice(0, 10)),
    note: ligne.note ?? '',
  };
}

/// Forme publique d'un membre dans la liste de la structure :
/// identité, responsable affecté ou rien, demande en cours,
/// dernier contact et note de l'affectation active.
export function formaterMembreEncadrement(ligne) {
  return {
    id: ligne.id,
    nom_complet: ligne.nom_complet ?? '',
    matricule: ligne.matricule ?? '',
    etablissement: ligne.etablissement ?? '',
    affectation_id: ligne.affectation_id ?? null,
    responsable_id: ligne.responsable_id ?? null,
    responsable_nom: ligne.responsable_nom ?? '',
    demande_le: ligne.demande_le == null
      ? null
      : (ligne.demande_le instanceof Date ? ligne.demande_le.toISOString() : String(ligne.demande_le)),
    dernier_contact_le: ligne.dernier_contact_le == null
      ? null
      : (ligne.dernier_contact_le instanceof Date ? ligne.dernier_contact_le.toISOString().slice(0, 10) : String(ligne.dernier_contact_le).slice(0, 10)),
    note: ligne.note ?? '',
  };
}
