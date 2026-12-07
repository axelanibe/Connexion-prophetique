import { validerMatch, validerResultatMatch, gagnantMatch } from './competitions.js';

/**
 * Matchs entre membres, format « Qui veut gagner des millions » adapté.
 * Défi et acceptation par le serveur, mêmes 10 questions pour les deux
 * joueurs, échelle de 10 niveaux, paliers sûrs 3 et 7. Pas d'argent,
 * points et classement seulement. Lecture seule : aucune écriture
 * en base sur les GET. Un match n'est jamais supprimé.
 */
export function registerCompetitionMatchRoutes(app, context) {
  const { z, q, tx, membreG, httpError, audit, idSchema } = context;

  const matchSchema = z.object({
    defie_id: z.string().uuid(),
    langue: z.enum(['fr', 'en']).default('fr'),
    indices: z.array(z.number().int().min(0).max(79)).length(10),
  });

  const resultatSchema = z.object({
    niveau: z.number().int().min(0).max(10),
    score: z.number().int().min(0).max(10),
  });

  /** Match visible par l'appelant seulement, avec les noms des deux joueurs. */
  async function matchPour(id, membreId) {
    const row = (await q(
      `SELECT m.*, d.nom_complet AS defiant_nom, d.matricule AS defiant_matricule,
         e.nom_complet AS defie_nom, e.matricule AS defie_matricule
       FROM competition_matchs m
       JOIN membres d ON d.id = m.defiant_id
       JOIN membres e ON e.id = m.defie_id
       WHERE m.id = $1`,
      [id],
    )).rows[0];
    if (!row) throw httpError(404, 'Match introuvable.');
    if (row.defiant_id !== membreId && row.defie_id !== membreId) {
      throw httpError(403, 'Ce match ne vous concerne pas.');
    }
    return row;
  }

  function exigerMembre(req) {
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis pour jouer.');
    return req.user.mid;
  }

  app.post('/matchs', { preHandler: membreG }, async (req, reply) => {
    const moi = exigerMembre(req);
    const b = matchSchema.parse(req.body ?? {});
    const valide = validerMatch(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    const { defie_id, langue, indices } = valide.valeur;
    if (defie_id === moi) throw httpError(400, 'On ne se défie pas soi-même.');
    const defie = (await q('SELECT id FROM membres WHERE id = $1', [defie_id])).rows[0];
    if (!defie) throw httpError(404, 'Membre défié introuvable.');
    const actif = (await q(
      `SELECT id FROM competition_matchs
       WHERE ((defiant_id = $1 AND defie_id = $2) OR (defiant_id = $2 AND defie_id = $1))
         AND statut IN ('en_attente','accepte','en_cours')`,
      [moi, defie_id],
    )).rows[0];
    if (actif) throw httpError(409, 'Un match est déjà en cours entre vous deux.');
    const row = await tx(async (c) => {
      const created = (await c.query(
        `INSERT INTO competition_matchs (defiant_id, defie_id, langue, questions)
         VALUES ($1,$2,$3,$4::jsonb)
         RETURNING id, defiant_id, defie_id, statut, langue, questions, cree_le`,
        [moi, defie_id, langue, JSON.stringify(indices)],
      )).rows[0];
      await audit(c, req, 'match.defie', 'competition_matchs', created.id, { defie_id });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.get('/matchs', { preHandler: membreG }, async (req) => {
    const moi = exigerMembre(req);
    return (await q(
      `SELECT m.*, o.nom_complet AS adversaire_nom, o.matricule AS adversaire_matricule,
         CASE WHEN m.defiant_id = $1 THEN 'defiant' ELSE 'defie' END AS mon_role
       FROM competition_matchs m
       JOIN membres o ON o.id = CASE WHEN m.defiant_id = $1 THEN m.defie_id ELSE m.defiant_id END
       WHERE m.defiant_id = $1 OR m.defie_id = $1
       ORDER BY m.cree_le DESC LIMIT 100`,
      [moi],
    )).rows;
  });

  app.get('/matchs/:id', { preHandler: membreG }, async (req) => {
    const moi = exigerMembre(req);
    const { id } = idSchema.parse(req.params);
    return matchPour(id, moi);
  });

  app.post('/matchs/:id/accepter', { preHandler: membreG }, async (req) => {
    const moi = exigerMembre(req);
    const { id } = idSchema.parse(req.params);
    return tx(async (c) => {
      const row = (await c.query(
        'SELECT * FROM competition_matchs WHERE id = $1 FOR UPDATE', [id],
      )).rows[0];
      if (!row) throw httpError(404, 'Match introuvable.');
      if (row.defie_id !== moi) throw httpError(403, 'Seul le membre défié accepte.');
      if (row.statut !== 'en_attente') throw httpError(409, 'Ce match n’attend plus de réponse.');
      const accepte = (await c.query(
        `UPDATE competition_matchs SET statut = 'accepte', accepte_le = now()
         WHERE id = $1 RETURNING *`,
        [id],
      )).rows[0];
      await audit(c, req, 'match.accepte', 'competition_matchs', id, {});
      return accepte;
    });
  });

  app.post('/matchs/:id/refuser', { preHandler: membreG }, async (req) => {
    const moi = exigerMembre(req);
    const { id } = idSchema.parse(req.params);
    return tx(async (c) => {
      const row = (await c.query(
        'SELECT * FROM competition_matchs WHERE id = $1 FOR UPDATE', [id],
      )).rows[0];
      if (!row) throw httpError(404, 'Match introuvable.');
      if (row.defie_id !== moi) throw httpError(403, 'Seul le membre défié refuse.');
      if (row.statut !== 'en_attente') throw httpError(409, 'Ce match n’attend plus de réponse.');
      const refuse = (await c.query(
        `UPDATE competition_matchs SET statut = 'refuse' WHERE id = $1 RETURNING *`,
        [id],
      )).rows[0];
      await audit(c, req, 'match.refuse', 'competition_matchs', id, {});
      return refuse;
    });
  });

  app.post('/matchs/:id/resultat', { preHandler: membreG }, async (req) => {
    const moi = exigerMembre(req);
    const { id } = idSchema.parse(req.params);
    const b = resultatSchema.parse(req.body ?? {});
    const valide = validerResultatMatch(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    return tx(async (c) => {
      const row = (await c.query(
        'SELECT * FROM competition_matchs WHERE id = $1 FOR UPDATE', [id],
      )).rows[0];
      if (!row) throw httpError(404, 'Match introuvable.');
      if (row.defiant_id !== moi && row.defie_id !== moi) {
        throw httpError(403, 'Ce match ne vous concerne pas.');
      }
      if (!['accepte', 'en_cours'].includes(row.statut)) {
        throw httpError(409, 'Ce match n’accepte plus de résultat.');
      }
      const jeSuisDefiant = row.defiant_id === moi;
      const dejaJoue = jeSuisDefiant
        ? row.niveau_defiant !== null
        : row.niveau_defie !== null;
      if (dejaJoue) throw httpError(409, 'Votre résultat est déjà enregistré.');
      const { niveau, score } = valide.valeur;
      const colonnes = jeSuisDefiant
        ? 'niveau_defiant = $2, score_defiant = $3, joue_defiant_le = now()'
        : 'niveau_defie = $2, score_defie = $3, joue_defie_le = now()';
      const maj = (await c.query(
        `UPDATE competition_matchs SET ${colonnes},
           statut = CASE WHEN statut = 'accepte' THEN 'en_cours' ELSE statut END
         WHERE id = $1 RETURNING *`,
        [id, niveau, score],
      )).rows[0];
      const lesDeux = maj.niveau_defiant !== null && maj.niveau_defie !== null;
      if (!lesDeux) {
        await audit(c, req, 'match.resultat', 'competition_matchs', id, { niveau, score });
        return maj;
      }
      const cote = gagnantMatch({
        niveauDefiant: maj.niveau_defiant,
        scoreDefiant: maj.score_defiant,
        niveauDefie: maj.niveau_defie,
        scoreDefie: maj.score_defie,
      });
      const gagnantId = cote === 'defiant'
        ? maj.defiant_id
        : cote === 'defie'
          ? maj.defie_id
          : null;
      const termine = (await c.query(
        `UPDATE competition_matchs
         SET statut = 'termine', gagnant_id = $2, termine_le = now()
         WHERE id = $1 RETURNING *`,
        [id, gagnantId],
      )).rows[0];
      await audit(c, req, 'match.termine', 'competition_matchs', id,
        { niveau, score, gagnant_id: gagnantId });
      return termine;
    });
  });
}
