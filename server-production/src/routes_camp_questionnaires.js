/**
 * Questionnaires du camp et de la retraite, ajoutés par la structure.
 * Choix parmi les questionnaires réels : quiz d'un personnage de la
 * banque, ou quiz d'une compétition. Le membre les voit proposés
 * dans Suggéré pendant le camp ou la retraite. Lecture seule pour
 * les membres, écriture pour l'administration seulement.
 */
export function registerCampQuestionnaireRoutes(app, context) {
  const { z, q, tx, membreG, httpError, audit, exigerNomination } = context;
  const idSchema = z.object({ id: z.string().uuid() });
  const evenementSchema = z.object({ evenementId: z.string().uuid() });
  const questionnaireSchema = z.object({
    type: z.enum(['personnage', 'competition']),
    reference: z.string().trim().min(1).max(120),
  });

  async function evenementExistant(id) {
    const row = (await q(
      "SELECT id, type, nom FROM evenements WHERE id = $1 AND type IN ('camp','retraite')",
      [id],
    )).rows[0];
    if (!row) throw httpError(404, 'Camp ou retraite introuvable.');
    return row;
  }

  app.get('/evenements/:evenementId/questionnaires', { preHandler: membreG }, async (req) => {
    const { evenementId } = evenementSchema.parse(req.params);
    await evenementExistant(evenementId);
    return (await q(
      `SELECT id, evenement_id, type, reference, cree_le
       FROM camp_questionnaires WHERE evenement_id = $1 ORDER BY cree_le`,
      [evenementId],
    )).rows;
  });

  app.post('/evenements/:evenementId/questionnaires', { preHandler: membreG }, async (req, reply) => {
    const { evenementId } = evenementSchema.parse(req.params);
    await evenementExistant(evenementId);
    await exigerNomination(req, 'competitions.creer', { evenementId, obligatoire: true });
    const b = questionnaireSchema.parse(req.body ?? {});
    if (b.type === 'competition') {
      const competition = (await q(
        'SELECT id, discipline, statut FROM competitions WHERE id = $1',
        [b.reference],
      )).rows[0];
      if (!competition) throw httpError(404, 'Compétition introuvable.');
      if (competition.discipline !== 'quiz_biblique') {
        throw httpError(409, 'Seul un quiz biblique se propose au camp.');
      }
      if (!['ouverte', 'en_cours', 'terminee'].includes(competition.statut)) {
        throw httpError(409, 'Cette compétition n’est pas visible par les membres.');
      }
    }
    const row = await tx(async (c) => {
      const insere = (await c.query(
        `INSERT INTO camp_questionnaires (evenement_id, type, reference, cree_par)
         VALUES ($1,$2,$3,$4)
         ON CONFLICT (evenement_id, type, reference) DO NOTHING
         RETURNING id, evenement_id, type, reference, cree_le`,
        [evenementId, b.type, b.reference, req.user.sub],
      )).rows[0];
      if (insere) {
        await audit(c, req, 'camp.questionnaire.ajoute', 'camp_questionnaires', insere.id, { evenement_id: evenementId, type: b.type });
        return insere;
      }
      return (await c.query(
        `SELECT id, evenement_id, type, reference, cree_le
         FROM camp_questionnaires WHERE evenement_id = $1 AND type = $2 AND reference = $3`,
        [evenementId, b.type, b.reference],
      )).rows[0];
    });
    return reply.code(201).send(row);
  });

  app.delete('/evenements/:evenementId/questionnaires/:id', { preHandler: membreG }, async (req) => {
    const { evenementId } = evenementSchema.parse(req.params);
    const { id } = idSchema.parse(req.params);
    await evenementExistant(evenementId);
    await exigerNomination(req, 'competitions.creer', { evenementId, obligatoire: true });
    const supprime = await tx(async (c) => {
      const row = (await c.query(
        'DELETE FROM camp_questionnaires WHERE id = $1 AND evenement_id = $2 RETURNING id',
        [id, evenementId],
      )).rows[0];
      if (!row) throw httpError(404, 'Questionnaire introuvable pour ce camp.');
      await audit(c, req, 'camp.questionnaire.retire', 'camp_questionnaires', id, { evenement_id: evenementId });
      return row;
    });
    return supprime;
  });
}
