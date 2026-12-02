/**
 * Moteur de correction des quiz compétitifs.
 * Les réponses attendues et le calcul des points restent exclusivement serveur.
 */
export const TYPES_QUESTION_QUIZ = Object.freeze(['qcm', 'vrai_faux', 'reponse_courte']);

export function normaliserReponseQuiz(valeur) {
  if (typeof valeur !== 'string') return '';
  return valeur.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr').trim().replace(/\s+/g, ' ');
}

export function validerQuestionQuiz(input = {}) {
  const type = input.type;
  const enonce = typeof input.enonce === 'string' ? input.enonce.trim() : '';
  const points = input.points ?? 1;
  const penalite = input.penalite ?? 0;
  if (!TYPES_QUESTION_QUIZ.includes(type)) return { ok: false, erreur: 'Type de question invalide.' };
  if (enonce.length < 3 || enonce.length > 2000) return { ok: false, erreur: 'L’énoncé doit contenir entre 3 et 2 000 caractères.' };
  if (!Number.isInteger(points) || points < 1 || points > 100) return { ok: false, erreur: 'Les points doivent être un entier de 1 à 100.' };
  if (!Number.isInteger(penalite) || penalite < 0 || penalite > 100) return { ok: false, erreur: 'La pénalité doit être un entier de 0 à 100.' };

  if (type === 'qcm') {
    if (!Array.isArray(input.options) || input.options.length < 2 || input.options.length > 8) return { ok: false, erreur: 'Un QCM doit proposer de 2 à 8 options.' };
    const ids = input.options.map((option) => option?.id);
    if (ids.some((id) => typeof id !== 'string' || !id.trim()) || new Set(ids).size !== ids.length) return { ok: false, erreur: 'Chaque option doit avoir un identifiant unique.' };
    if (input.options.some((option) => typeof option?.texte !== 'string' || !option.texte.trim())) return { ok: false, erreur: 'Chaque option doit avoir un texte.' };
    if (!ids.includes(input.reponse_correcte)) return { ok: false, erreur: 'La bonne réponse doit correspondre à une option.' };
  } else if (type === 'vrai_faux') {
    if (typeof input.reponse_correcte !== 'boolean') return { ok: false, erreur: 'La bonne réponse doit être vrai ou faux.' };
  } else {
    const accepte = Array.isArray(input.reponses_acceptees) ? input.reponses_acceptees : [];
    if (!accepte.some((reponse) => normaliserReponseQuiz(reponse).length > 0)) return { ok: false, erreur: 'Au moins une réponse acceptée est nécessaire.' };
  }

  return {
    ok: true,
    valeur: {
      type, enonce, points, penalite,
      ...(type === 'qcm' ? { options: input.options.map((option) => ({ id: option.id.trim(), texte: option.texte.trim() })), reponse_correcte: input.reponse_correcte } : {}),
      ...(type === 'vrai_faux' ? { reponse_correcte: input.reponse_correcte } : {}),
      ...(type === 'reponse_courte' ? { reponses_acceptees: [...new Set(input.reponses_acceptees.map(normaliserReponseQuiz).filter(Boolean))] } : {}),
    },
  };
}

/** Corrige une tentative à partir du référentiel serveur. Aucun score client n'est lu. */
export function corrigerReponsesQuiz({ questions = [], reponses = {}, penaliteErreur = true } = {}) {
  if (!Array.isArray(questions)) throw new TypeError('La liste des questions est invalide.');
  if (!reponses || typeof reponses !== 'object' || Array.isArray(reponses)) throw new TypeError('Les réponses soumises sont invalides.');
  let score = 0;
  let total = 0;
  const details = questions.map((question) => {
    const points = Number.isInteger(question.points) && question.points > 0 ? question.points : 1;
    const penalite = Number.isInteger(question.penalite) && question.penalite > 0 ? question.penalite : 0;
    total += points;
    const soumise = reponses[question.id];
    let correcte = false;
    if (question.type === 'qcm') correcte = typeof soumise === 'string' && soumise === question.reponse_correcte;
    else if (question.type === 'vrai_faux') correcte = typeof soumise === 'boolean' && soumise === question.reponse_correcte;
    else if (question.type === 'reponse_courte') correcte = typeof soumise === 'string' && (question.reponses_acceptees ?? []).map(normaliserReponseQuiz).includes(normaliserReponseQuiz(soumise));
    const obtenu = correcte ? points : (penaliteErreur ? -penalite : 0);
    score += obtenu;
    return { question_id: question.id, correcte, points_obtenus: obtenu, points_max: points };
  });
  return { score, total, details };
}
