/**
 * Contexte commun aux routes Jeux & Compétitions.
 *
 * Centralise la lecture du contexte d'une compétition, les garde-fous
 * d'archivage et le contrôle du périmètre administratif. Les règles sont
 * partagées par les routes du noyau, du quiz et du football.
 */
export function creerAidesRoutesCompetition({ q, httpError, exigerNomination }) {
  async function contexteCompetition(id) {
    const row = (await q(
      `SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id,
         c.discipline, c.quiz_duree_minutes, c.mode_football, c.statut, c.statut_homologation,
         s.statut AS saison_statut
       FROM competitions c
       JOIN competition_saisons s ON s.id = c.saison_id
       WHERE c.id = $1`,
      [id],
    )).rows[0];
    if (!row) throw httpError(404, 'Compétition introuvable.');
    return row;
  }

  function exigerSaisonModifiable(competition) {
    if (competition.saison_statut === 'archivee') {
      throw httpError(409, 'Cette saison est archivée : les épreuves sont en consultation seule.');
    }
  }

  // À appeler dans la transaction de toute écriture métier : le verrou partagé
  // avec l'archivage empêche une mutation de passer après la clôture.
  async function verrouillerCompetitionModifiable(db, competitionId) {
    const contexte = (await db.query(
      `SELECT s.statut AS saison_statut, c.statut AS competition_statut
       FROM competition_saisons s
       JOIN competitions c ON c.saison_id = s.id
       WHERE c.id = $1
       FOR UPDATE OF s, c`,
      [competitionId],
    )).rows[0];
    if (!contexte) throw httpError(404, 'Compétition introuvable.');
    if (contexte.saison_statut === 'archivee') {
      throw httpError(409, 'Cette saison est archivée : les épreuves sont en consultation seule.');
    }
    return contexte;
  }

  async function exigerPerimetre(req, permission, contexte) {
    if (contexte.delegation_id) {
      if (req.user.role === 'admin_general') return;
      if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
      const droit = (await q(
        `SELECT 1 FROM competition_delegation_responsables r
         JOIN competition_delegation_membres m ON m.delegation_id = r.delegation_id AND m.membre_id = r.membre_id AND m.termine_le IS NULL
         WHERE r.delegation_id = $1 AND r.membre_id = $2 AND r.permission = 'gerer_competitions' AND r.actif LIMIT 1`,
        [contexte.delegation_id, req.user.mid],
      )).rows[0];
      if (!droit) throw httpError(403, 'Cette nomination ne permet pas cette action dans la délégation.');
      return;
    }
    await exigerNomination(req, permission, {
      evenementId: contexte.evenement_id ?? undefined,
      etablissementId: contexte.etablissement_id ?? undefined,
      obligatoire: true,
    });
  }

  return {
    contexteCompetition,
    exigerSaisonModifiable,
    verrouillerCompetitionModifiable,
    exigerPerimetre,
  };
}
