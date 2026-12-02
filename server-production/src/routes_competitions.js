/**
 * Routes API initiales de Jeux & Compétitions.
 * Les permissions et périmètres sont évalués par les nominations serveur.
 * L'homologation nationale reste réservée à l'administrateur général.
 */
export function registerCompetitionRoutes(app, { z, q, tx, membreG, adminG, httpError, audit, exigerNomination }) {
  const idSchema = z.object({ id: z.string().uuid() });
  const saisonSchema = z.object({
    nom: z.string().trim().min(3).max(120),
    date_debut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    date_fin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  });
  const competitionSchema = z.object({
    saison_id: z.string().uuid(),
    titre: z.string().trim().min(3).max(160),
    description: z.string().max(10000).optional(),
    discipline: z.enum(['quiz_biblique', 'football', 'autre']),
    statut: z.enum(['brouillon', 'ouverte']).default('brouillon'),
    portee: z.enum(['structure', 'etablissement', 'activite']).default('structure'),
    etablissement_id: z.string().uuid().optional().nullable(),
    evenement_id: z.string().uuid().optional().nullable(),
    date_debut: z.string().datetime().optional().nullable(),
    date_fin: z.string().datetime().optional().nullable(),
  });

  async function contexteCompetition(id) {
    const row = (await q(
      'SELECT id, portee, etablissement_id, evenement_id, statut, statut_homologation FROM competitions WHERE id = $1',
      [id],
    )).rows[0];
    if (!row) throw httpError(404, 'Compétition introuvable.');
    return row;
  }

  async function exigerPerimetre(req, permission, contexte) {
    await exigerNomination(req, permission, {
      evenementId: contexte.evenement_id ?? undefined,
      etablissementId: contexte.etablissement_id ?? undefined,
      obligatoire: true,
    });
  }

  app.get('/competitions/saisons', { preHandler: membreG }, async () => (
    (await q('SELECT id, nom, date_debut::text, date_fin::text, statut FROM competition_saisons ORDER BY date_debut DESC')).rows
  ));

  app.post('/competitions/saisons', { preHandler: adminG }, async (req, reply) => {
    const b = saisonSchema.parse(req.body ?? {});
    if (b.date_fin < b.date_debut) throw httpError(400, 'La date de fin doit être postérieure ou égale au début.');
    const row = await tx(async (c) => {
      const created = (await c.query(
        'INSERT INTO competition_saisons (nom, date_debut, date_fin, cree_par) VALUES ($1,$2,$3,$4) RETURNING id, nom, date_debut::text, date_fin::text, statut',
        [b.nom, b.date_debut, b.date_fin, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.saison.creee', 'competition_saisons', created.id, {});
      return created;
    });
    return reply.code(201).send(row);
  });

  app.get('/competitions', { preHandler: membreG }, async (req) => {
    const filtre = z.object({
      saison_id: z.string().uuid().optional(),
      discipline: z.enum(['quiz_biblique', 'football', 'autre']).optional(),
      statut: z.enum(['ouverte', 'en_cours', 'terminee']).optional(),
    }).parse(req.query ?? {});
    const params = [];
    const where = ["c.statut IN ('ouverte','en_cours','terminee')"];
    if (filtre.saison_id) { params.push(filtre.saison_id); where.push(`c.saison_id = $${params.length}`); }
    if (filtre.discipline) { params.push(filtre.discipline); where.push(`c.discipline = $${params.length}`); }
    if (filtre.statut) { params.push(filtre.statut); where.push(`c.statut = $${params.length}`); }
    return (await q(
      `SELECT c.id, c.saison_id, s.nom AS saison, c.titre, c.description, c.discipline, c.portee, c.etablissement_id, c.evenement_id, c.statut, c.statut_homologation, c.date_debut, c.date_fin
       FROM competitions c JOIN competition_saisons s ON s.id = c.saison_id
       WHERE ${where.join(' AND ')} ORDER BY c.date_debut NULLS LAST, c.cree_le DESC LIMIT 200`,
      params,
    )).rows;
  });

  app.get('/competitions/:id', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q(
      `SELECT c.*, s.nom AS saison FROM competitions c
       JOIN competition_saisons s ON s.id = c.saison_id WHERE c.id = $1`,
      [id],
    )).rows[0];
    if (!row || !['ouverte', 'en_cours', 'terminee'].includes(row.statut)) throw httpError(404, 'Compétition introuvable.');
    return row;
  });

  app.patch('/competitions/saisons/:id/statut', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({ statut: z.enum(['ouverte', 'cloturee', 'archivee']) }).parse(req.body ?? {});
    return tx(async (c) => {
      const row = (await c.query(
        'UPDATE competition_saisons SET statut = $2, modifie_le = now() WHERE id = $1 RETURNING id, nom, statut',
        [id, b.statut],
      )).rows[0];
      if (!row) throw httpError(404, 'Saison introuvable.');
      await audit(c, req, 'competition.saison.statut.modifie', 'competition_saisons', id, { statut: b.statut });
      return row;
    });
  });

  app.post('/competitions', { preHandler: membreG }, async (req, reply) => {
    const b = competitionSchema.parse(req.body ?? {});
    if (b.portee === 'structure' && (b.etablissement_id || b.evenement_id)) throw httpError(400, 'Une compétition de structure ne doit pas cibler un établissement ou une activité.');
    if (b.portee === 'etablissement' && (!b.etablissement_id || b.evenement_id)) throw httpError(400, 'Une compétition d’établissement doit cibler uniquement un établissement.');
    if (b.portee === 'activite' && (!b.evenement_id || b.etablissement_id)) throw httpError(400, 'Une compétition d’activité doit cibler uniquement une activité.');
    if (b.date_debut && b.date_fin && b.date_fin < b.date_debut) throw httpError(400, 'La fin doit être postérieure au début.');
    const saison = (await q('SELECT id FROM competition_saisons WHERE id = $1 AND statut IN (\'brouillon\',\'ouverte\')', [b.saison_id])).rows[0];
    if (!saison) throw httpError(404, 'Saison introuvable ou clôturée.');
    if (b.evenement_id) {
      const ev = (await q('SELECT id, etablissement_id FROM evenements WHERE id = $1', [b.evenement_id])).rows[0];
      if (!ev) throw httpError(404, 'Activité introuvable.');
      await exigerPerimetre(req, 'competitions.creer', { evenement_id: ev.id, etablissement_id: ev.etablissement_id });
    } else {
      if (b.etablissement_id && !(await q('SELECT id FROM etablissements WHERE id = $1', [b.etablissement_id])).rows[0]) throw httpError(404, 'Établissement introuvable.');
      await exigerPerimetre(req, 'competitions.creer', { etablissement_id: b.etablissement_id ?? null });
    }
    const row = await tx(async (c) => {
      const created = (await c.query(
        `INSERT INTO competitions (saison_id, titre, description, discipline, portee, etablissement_id, evenement_id, date_debut, date_fin, statut, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         RETURNING id, saison_id, titre, description, discipline, portee, etablissement_id, evenement_id, statut, statut_homologation`,
        [b.saison_id, b.titre, b.description ?? '', b.discipline, b.portee, b.etablissement_id ?? null, b.evenement_id ?? null, b.date_debut ?? null, b.date_fin ?? null, b.statut, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.creee', 'competitions', created.id, { discipline: b.discipline, portee: b.portee });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.post('/competitions/:id/inscriptions', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis pour participer.');
    const competition = await contexteCompetition(id);
    if (competition.statut !== 'ouverte') throw httpError(409, 'Les inscriptions ne sont pas ouvertes.');
    const row = await tx(async (c) => {
      const result = (await c.query(
        `INSERT INTO competition_inscriptions (competition_id, membre_id)
         VALUES ($1,$2) ON CONFLICT (competition_id, membre_id)
         DO UPDATE SET statut = CASE WHEN competition_inscriptions.statut = 'retire' THEN 'inscrit' ELSE competition_inscriptions.statut END
         RETURNING id, competition_id, membre_id, statut, inscrit_le`,
        [id, req.user.mid],
      )).rows[0];
      await audit(c, req, 'competition.inscription', 'competition_inscriptions', result.id, { competition_id: id });
      return result;
    });
    return reply.code(201).send(row);
  });

  app.get('/competitions/:id/inscriptions', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    await exigerPerimetre(req, 'competitions.lire', competition);
    return (await q(
      `SELECT i.id, i.membre_id, m.nom_complet, m.matricule, i.statut, i.inscrit_le
       FROM competition_inscriptions i JOIN membres m ON m.id = i.membre_id
       WHERE i.competition_id = $1 ORDER BY i.inscrit_le ASC`,
      [id],
    )).rows;
  });

  app.post('/competitions/:id/soumettre-homologation', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if (competition.statut !== 'terminee') throw httpError(409, 'La compétition doit être terminée avant de demander son homologation.');
    if (competition.statut_homologation === 'homologuee') throw httpError(409, 'Cette compétition est déjà homologuée.');
    return tx(async (c) => {
      const updated = (await c.query(
        `UPDATE competitions SET statut_homologation = 'en_attente', compte_classement_national = false, modifie_le = now()
         WHERE id = $1 RETURNING id, statut, statut_homologation, compte_classement_national`,
        [id],
      )).rows[0];
      await c.query(
        `INSERT INTO competition_homologations (competition_id, decision, motif, decide_par)
         VALUES ($1, 'soumise', NULL, $2)`,
        [id, req.user.sub],
      );
      await audit(c, req, 'competition.homologation.soumise', 'competitions', id, {});
      return updated;
    });
  });

  app.patch('/competitions/:id/statut', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({ statut: z.enum(['ouverte', 'en_cours', 'terminee', 'annulee']) }).parse(req.body ?? {});
    const competition = await contexteCompetition(id);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if (b.statut === 'terminee' && competition.statut_homologation === 'homologuee') {
      // Une homologation existante est conservée, mais le classement n'est activé qu'après validation nationale.
    }
    const row = await tx(async (c) => {
      const updated = (await c.query('UPDATE competitions SET statut = $2, compte_classement_national = false, modifie_le = now() WHERE id = $1 RETURNING id, statut, statut_homologation, compte_classement_national', [id, b.statut])).rows[0];
      await audit(c, req, 'competition.statut.modifie', 'competitions', id, { statut: b.statut });
      return updated;
    });
    return row;
  });

  app.post('/admin/competitions/:id/homologation', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({ decision: z.enum(['homologuee', 'refusee']), motif: z.string().max(2000).optional() }).parse(req.body ?? {});
    const competition = await contexteCompetition(id);
    if (b.decision === 'homologuee' && competition.statut !== 'terminee') throw httpError(409, 'Seule une compétition terminée peut être homologuée.');
    return tx(async (c) => {
      const updated = (await c.query(
        `UPDATE competitions SET statut_homologation = $2,
           compte_classement_national = ($2 = 'homologuee' AND statut = 'terminee'),
           modifie_le = now() WHERE id = $1
         RETURNING id, statut, statut_homologation, compte_classement_national`,
        [id, b.decision],
      )).rows[0];
      await c.query(
        'INSERT INTO competition_homologations (competition_id, decision, motif, decide_par) VALUES ($1,$2,$3,$4)',
        [id, b.decision, b.motif ?? null, req.user.sub],
      );
      await audit(c, req, 'competition.homologation.' + b.decision, 'competitions', id, { motif: b.motif ?? null });
      return updated;
    });
  });
}
