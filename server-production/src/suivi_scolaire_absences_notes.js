// Absences scolaires et notes par devoir et interrogation,
// 28 nov. 2026 : la fonction n'existait nulle part, elle suit
// le modèle des moyennes par matière, mêmes gardes, même
// notification à l'enfant et au parent.
//
// Ce module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base, comme
// src/demandes_aide.js. Les routes vivent dans server.js.

/// Types d'une note : devoir ou interrogation.
export const TYPES_NOTE_DEVOIR = ['devoir', 'interrogation'];

export const LONGUEUR_MAX_MOTIF_ABSENCE = 500;
export const LONGUEUR_MAX_MATIERE_NOTE = 100;

/// Refus d'enregistrement d'une absence, null quand tout est
/// bon. La date ne se met pas dans le futur, le motif tient en
/// 500 caractères.
export function validerAbsenceScolaire({ date_absence, motif, justifiee }) {
  if (date_absence === undefined || date_absence === null) {
    return { statut: 400, message: 'La date de l’absence est obligatoire.' };
  }
  const date = date_absence instanceof Date ? date_absence : new Date(date_absence);
  if (Number.isNaN(date.getTime())) {
    return { statut: 400, message: 'Date d’absence invalide.' };
  }
  if (date.toISOString().slice(0, 10) > new Date().toISOString().slice(0, 10)) {
    return { statut: 400, message: 'La date de l’absence ne se met pas dans le futur.' };
  }
  if (motif !== undefined && motif !== null && String(motif).length > LONGUEUR_MAX_MOTIF_ABSENCE) {
    return { statut: 400, message: 'Motif trop long.' };
  }
  if (justifiee !== undefined && justifiee !== null && typeof justifiee !== 'boolean') {
    return { statut: 400, message: 'Justification invalide.' };
  }
  return null;
}

/// Refus d'enregistrement d'une note, null quand tout est bon.
/// La note est sur 20, le coefficient entre 0,5 et 10, la date
/// ne se met pas dans le futur.
export function validerNoteDevoir({ matiere, type, note, date_note, coefficient }) {
  if (typeof matiere !== 'string' || matiere.trim() === '') {
    return { statut: 400, message: 'La matière est obligatoire.' };
  }
  if (matiere.trim().length > LONGUEUR_MAX_MATIERE_NOTE) {
    return { statut: 400, message: 'Matière trop longue.' };
  }
  if (!TYPES_NOTE_DEVOIR.includes(type)) {
    return { statut: 400, message: 'Type de note invalide.' };
  }
  if (typeof note !== 'number' || Number.isNaN(note) || note < 0 || note > 20) {
    return { statut: 400, message: 'La note est de 0 à 20.' };
  }
  if (date_note === undefined || date_note === null) {
    return { statut: 400, message: 'La date de la note est obligatoire.' };
  }
  const date = date_note instanceof Date ? date_note : new Date(date_note);
  if (Number.isNaN(date.getTime())) {
    return { statut: 400, message: 'Date de note invalide.' };
  }
  if (date.toISOString().slice(0, 10) > new Date().toISOString().slice(0, 10)) {
    return { statut: 400, message: 'La date de la note ne se met pas dans le futur.' };
  }
  if (coefficient !== undefined && coefficient !== null && (typeof coefficient !== 'number' || Number.isNaN(coefficient) || coefficient < 0.5 || coefficient > 10)) {
    return { statut: 400, message: 'Le coefficient est entre 0,5 et 10.' };
  }
  return null;
}

/// Forme renvoyée : l'absence, sans rien d'autre.
export function formaterAbsenceScolaire(ligne) {
  return {
    id: ligne.id,
    suivi_id: ligne.suivi_id,
    date_absence: ligne.date_absence instanceof Date
      ? ligne.date_absence.toISOString().slice(0, 10)
      : ligne.date_absence ?? null,
    motif: ligne.motif ?? null,
    justifiee: ligne.justifiee === true,
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : String(ligne.cree_le ?? ''),
  };
}

/// Forme renvoyée : la note, sans rien d'autre.
export function formaterNoteDevoir(ligne) {
  return {
    id: ligne.id,
    suivi_id: ligne.suivi_id,
    matiere: ligne.matiere,
    type: ligne.type,
    note: ligne.note == null ? null : Number(ligne.note),
    date_note: ligne.date_note instanceof Date
      ? ligne.date_note.toISOString().slice(0, 10)
      : ligne.date_note ?? null,
    coefficient: ligne.coefficient == null ? null : Number(ligne.coefficient),
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : String(ligne.cree_le ?? ''),
    modifie_le: ligne.modifie_le instanceof Date ? ligne.modifie_le.toISOString() : String(ligne.modifie_le ?? ''),
  };
}
