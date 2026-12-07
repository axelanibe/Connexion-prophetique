import { validerQuestionQuiz, corrigerReponsesQuiz } from './quiz_competitions.js';

/** Routes extraites sans modifier les chemins HTTP ni les contrôles métier. */
export function registerCompetitionQuizRoutes(app, context) {
  const { z, q, tx, membreG, adminG, httpError, audit, exigerNomination, idSchema, saisonSchema, competitionSchema, contexteCompetition, exigerSaisonModifiable, verrouillerCompetitionModifiable, exigerPerimetre } = context;
  app.get('/competitions/:id/quiz/administration/questions', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    return (await q(
      `SELECT id, ordre, type, enonce, options, reponse_correcte, reponses_acceptees, points, penalite, publiee,
         EXISTS (SELECT 1 FROM competition_quiz_tentatives t WHERE t.competition_id = competition_quiz_questions.competition_id) AS verrouillee
       FROM competition_quiz_questions WHERE competition_id = $1 ORDER BY ordre, cree_le`,
      [id],
    )).rows;
  });

  // Quiz biblique : la correction et le barème restent côté serveur.
  app.get('/competitions/:id/quiz/questions', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    if (!['ouverte', 'en_cours'].includes(competition.statut)) throw httpError(409, 'Le quiz n’est pas accessible actuellement.');
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis pour participer.');
    const inscrit = (await q(
      "SELECT id FROM competition_inscriptions WHERE competition_id = $1 AND membre_id = $2 AND statut = 'inscrit'",
      [id, req.user.mid],
    )).rows[0];
    if (!inscrit) throw httpError(403, 'Inscrivez-vous à la compétition pour accéder aux questions.');
    const rows = (await q(
      `SELECT id, ordre, type, enonce, options, points
       FROM competition_quiz_questions
       WHERE competition_id = $1 AND publiee = true
       ORDER BY ordre, cree_le`,
      [id],
    )).rows;
    return { duree_minutes: competition.quiz_duree_minutes ?? 20, questions: rows };
  });

  app.post('/competitions/:id/quiz/questions', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'Le questionnaire est verrouillé dès la première tentative.');
    }
    const b = z.object({
      type: z.enum(['qcm', 'vrai_faux', 'reponse_courte']),
      enonce: z.string().trim().min(3).max(2000),
      points: z.number().int().min(1).max(100).default(1),
      penalite: z.number().int().min(0).max(100).default(0),
      options: z.array(z.object({ id: z.string().trim().min(1).max(40), texte: z.string().trim().min(1).max(500) })).min(2).max(8).optional(),
      reponse_correcte: z.union([z.string(), z.boolean()]).optional(),
      reponses_acceptees: z.array(z.string().trim().min(1).max(300)).max(20).optional(),
      ordre: z.number().int().min(1).max(500).default(1),
    }).parse(req.body ?? {});
    const valide = validerQuestionQuiz(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const created = (await c.query(
        `INSERT INTO competition_quiz_questions
          (competition_id, ordre, type, enonce, options, reponse_correcte, reponses_acceptees, points, penalite, cree_par)
         VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7::jsonb,$8,$9,$10)
         RETURNING id, competition_id, ordre, type, enonce, options, points, penalite, publiee`,
        [id, b.ordre, valide.valeur.type, valide.valeur.enonce,
          JSON.stringify(valide.valeur.options ?? []),
          JSON.stringify(valide.valeur.reponse_correcte ?? null),
          JSON.stringify(valide.valeur.reponses_acceptees ?? []),
          valide.valeur.points, valide.valeur.penalite, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.quiz.question.creee', 'competition_quiz_questions', created.id, { competition_id: id, type: created.type });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.patch('/competitions/:id/quiz/questions/:questionId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { questionId } = z.object({ questionId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'Le questionnaire est verrouillé dès la première tentative.');
    }
    const b = z.object({
      type: z.enum(['qcm', 'vrai_faux', 'reponse_courte']),
      enonce: z.string().trim().min(3).max(2000),
      points: z.number().int().min(1).max(100).default(1),
      penalite: z.number().int().min(0).max(100).default(0),
      options: z.array(z.object({ id: z.string().trim().min(1).max(40), texte: z.string().trim().min(1).max(500) })).min(2).max(8).optional(),
      reponse_correcte: z.union([z.string(), z.boolean()]).optional(),
      reponses_acceptees: z.array(z.string().trim().min(1).max(300)).max(20).optional(),
      ordre: z.number().int().min(1).max(500),
    }).parse(req.body ?? {});
    const valide = validerQuestionQuiz(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const updated = (await c.query(
        `UPDATE competition_quiz_questions
         SET ordre = $3, type = $4, enonce = $5, options = $6::jsonb,
             reponse_correcte = $7::jsonb, reponses_acceptees = $8::jsonb,
             points = $9, penalite = $10, modifie_le = now()
         WHERE id = $1 AND competition_id = $2
         RETURNING id, ordre, type, enonce, options, points, penalite, publiee`,
        [questionId, id, b.ordre, valide.valeur.type, valide.valeur.enonce,
          JSON.stringify(valide.valeur.options ?? []),
          JSON.stringify(valide.valeur.reponse_correcte ?? null),
          JSON.stringify(valide.valeur.reponses_acceptees ?? []),
          valide.valeur.points, valide.valeur.penalite],
      )).rows[0];
      if (!updated) throw httpError(404, 'Question introuvable.');
      await audit(c, req, 'competition.quiz.question.modifiee', 'competition_quiz_questions', questionId, { competition_id: id });
      return updated;
    });
  });

  app.delete('/competitions/:id/quiz/questions/:questionId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { questionId } = z.object({ questionId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'Le questionnaire est verrouillé dès la première tentative.');
    }
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const deleted = (await c.query(
        'DELETE FROM competition_quiz_questions WHERE id = $1 AND competition_id = $2 RETURNING id',
        [questionId, id],
      )).rows[0];
      if (!deleted) throw httpError(404, 'Question introuvable.');
      await audit(c, req, 'competition.quiz.question.supprimee', 'competition_quiz_questions', questionId, { competition_id: id });
      return { id: questionId, supprimee: true };
    });
  });

  app.patch('/competitions/:id/quiz/questions/:questionId/publication', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { questionId } = z.object({ questionId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'La publication des questions est verrouillée dès la première tentative.');
    }
    const b = z.object({ publiee: z.boolean() }).parse(req.body ?? {});
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_quiz_questions SET publiee = $3, modifie_le = now()
         WHERE id = $1 AND competition_id = $2
         RETURNING id, ordre, type, enonce, options, points, penalite, publiee`,
        [questionId, id, b.publiee],
      )).rows[0];
      if (!row) throw httpError(404, 'Question introuvable.');
      await audit(c, req, 'competition.quiz.question.publication', 'competition_quiz_questions', questionId, { publiee: b.publiee });
      return row;
    });
  });

  app.patch('/competitions/:id/quiz/configuration', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'La durée est verrouillée dès la première tentative.');
    }
    const b = z.object({ duree_minutes: z.number().int().min(1).max(180) }).parse(req.body ?? {});
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const updated = (await c.query(
        'UPDATE competitions SET quiz_duree_minutes = $2, modifie_le = now() WHERE id = $1 RETURNING id, quiz_duree_minutes',
        [id, b.duree_minutes],
      )).rows[0];
      await audit(c, req, 'competition.quiz.configuration', 'competitions', id, { duree_minutes: b.duree_minutes });
      return updated;
    });
    return row;
  });

  app.post('/competitions/:id/quiz/demarrer', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis pour participer.');
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique' || !['ouverte', 'en_cours'].includes(competition.statut)) throw httpError(409, 'Cette compétition n’accepte pas de nouvelle tentative.');
    const inscrit = (await q(
      "SELECT id FROM competition_inscriptions WHERE competition_id = $1 AND membre_id = $2 AND statut = 'inscrit'",
      [id, req.user.mid],
    )).rows[0];
    if (!inscrit) throw httpError(403, 'Inscrivez-vous à la compétition avant de commencer.');
    const nbQuestions = Number((await q(
      'SELECT count(*)::int AS total FROM competition_quiz_questions WHERE competition_id = $1 AND publiee = true',
      [id],
    )).rows[0]?.total ?? 0);
    if (!nbQuestions) throw httpError(409, 'Le quiz n’est pas encore prêt.');
    const tentative = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const active = (await c.query(
        `SELECT id, commence_le, expire_le FROM competition_quiz_tentatives
         WHERE competition_id = $1 AND membre_id = $2 AND soumise_le IS NULL
         ORDER BY commence_le DESC LIMIT 1 FOR UPDATE`,
        [id, req.user.mid],
      )).rows[0];
      if (active && new Date(active.expire_le) > new Date()) return active;
      if (active) await c.query(
        "UPDATE competition_quiz_tentatives SET soumise_le = expire_le, statut = 'expiree' WHERE id = $1",
        [active.id],
      );
      return (await c.query(
        `INSERT INTO competition_quiz_tentatives (competition_id, membre_id, expire_le)
         VALUES ($1,$2, now() + ($3::text || ' minutes')::interval)
         RETURNING id, commence_le, expire_le`,
        [id, req.user.mid, competition.quiz_duree_minutes ?? 20],
      )).rows[0];
    });
    return reply.code(201).send({ tentative_id: tentative.id, commence_le: tentative.commence_le, expire_le: tentative.expire_le });
  });

  app.post('/competitions/:id/quiz/tentatives/:tentativeId/soumettre', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { tentativeId } = z.object({ tentativeId: z.string().uuid() }).parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    const b = z.object({ reponses: z.record(z.string(), z.union([z.string(), z.boolean()])) }).parse(req.body ?? {});
    const resultatFinal = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const tentative = (await c.query(
        `SELECT id, membre_id, commence_le, expire_le, soumise_le, statut
         FROM competition_quiz_tentatives
         WHERE id = $1 AND competition_id = $2 AND membre_id = $3 FOR UPDATE`,
        [tentativeId, id, req.user.mid],
      )).rows[0];
      if (!tentative) throw httpError(404, 'Tentative introuvable.');
      if (tentative.soumise_le || tentative.statut !== 'en_cours') throw httpError(409, 'Cette tentative a déjà été soumise ou expirée.');
      const questions = (await c.query(
        `SELECT id, type, points, penalite, reponse_correcte, reponses_acceptees
         FROM competition_quiz_questions
         WHERE competition_id = $1 AND publiee = true ORDER BY ordre, cree_le`,
        [id],
      )).rows.map((question) => ({
        ...question,
        reponse_correcte: question.reponse_correcte,
        reponses_acceptees: question.reponses_acceptees ?? [],
      }));
      if (new Date(tentative.expire_le) <= new Date()) {
        await c.query("UPDATE competition_quiz_tentatives SET statut = 'expiree', soumise_le = now() WHERE id = $1", [tentativeId]);
        await audit(c, req, 'competition.quiz.tentative.expiree', 'competition_quiz_tentatives', tentativeId, { competition_id: id });
        return { expiree: true };
      }
      const reponsesFiltrees = Object.fromEntries(Object.entries(b.reponses).filter(([key]) => questions.some((question) => question.id === key)));
      const resultat = corrigerReponsesQuiz({ questions, reponses: reponsesFiltrees, penaliteErreur: true });
      await c.query(
        `UPDATE competition_quiz_tentatives
         SET soumise_le = now(), statut = 'soumise', score = $2, total = $3, details = $4::jsonb, reponses = $5::jsonb
         WHERE id = $1`,
        [tentativeId, resultat.score, resultat.total, JSON.stringify(resultat.details), JSON.stringify(reponsesFiltrees)],
      );
      await audit(c, req, 'competition.quiz.tentative.soumise', 'competition_quiz_tentatives', tentativeId, { competition_id: id, score: resultat.score, total: resultat.total });
      return { tentative_id: tentativeId, score: resultat.score, total: resultat.total, details: resultat.details };
    });
    if (resultatFinal.expiree) throw httpError(409, 'Le temps imparti est écoulé.');
    return resultatFinal;
  });

  app.get('/competitions/:id/quiz/mes-tentatives', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
    return (await q(
      `SELECT t.id, t.commence_le, t.expire_le, t.soumise_le, t.statut,
          COALESCE(c.score_corrige, t.score) AS score, t.total, t.details,
          c.statut AS statut_contestation, c.motif_decision
       FROM competition_quiz_tentatives t
       LEFT JOIN competition_quiz_contestations c ON c.tentative_id = t.id
       WHERE t.competition_id = $1 AND t.membre_id = $2
       ORDER BY t.commence_le DESC LIMIT 20`,
      [id, req.user.mid],
    )).rows;
  });

  // Classement en direct du quiz : les 5 meilleurs scores, un par
  // membre, score corrigé quand une contestation a été acceptée.
  // Lecture seule, visible par tout membre de la compétition.
  app.get('/competitions/:id/quiz/classement', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    return (await q(
      `SELECT nom_complet, score, total, soumise_le FROM (
         SELECT DISTINCT ON (t.membre_id) m.nom_complet,
           COALESCE(c.score_corrige, t.score) AS score, t.total, t.soumise_le
         FROM competition_quiz_tentatives t
         JOIN membres m ON m.id = t.membre_id
         LEFT JOIN competition_quiz_contestations c ON c.tentative_id = t.id
         WHERE t.competition_id = $1 AND t.statut = 'soumise' AND t.score IS NOT NULL
         ORDER BY t.membre_id, COALESCE(c.score_corrige, t.score) DESC, t.soumise_le ASC
       ) meilleurs
       ORDER BY score DESC, soumise_le ASC LIMIT 5`,
      [id],
    )).rows;
  });

  // Historique privé des résultats : les réponses soumises sont visibles
  // uniquement par les gestionnaires habilités de cette compétition.
  app.get('/competitions/:id/quiz/administration/tentatives', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    await exigerPerimetre(req, 'competitions.modifier', competition);
    return (await q(
      `SELECT t.id, t.membre_id, m.nom_complet, t.commence_le, t.expire_le,
          t.soumise_le, t.statut, COALESCE(c.score_corrige, t.score) AS score,
          t.total, t.details, t.reponses, t.score AS score_initial,
          c.id AS contestation_id, c.motif AS motif_contestation,
          c.statut AS statut_contestation, c.motif_decision, c.score_corrige
       FROM competition_quiz_tentatives t
       JOIN membres m ON m.id = t.membre_id
       LEFT JOIN competition_quiz_contestations c ON c.tentative_id = t.id
       WHERE t.competition_id = $1
       ORDER BY t.commence_le DESC LIMIT 500`,
      [id],
    )).rows;
  });

  // Le participant peut demander une vérification motivée de son résultat.
  app.post('/competitions/:id/quiz/tentatives/:tentativeId/contester', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const { tentativeId } = z.object({ tentativeId: z.string().uuid() }).parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    const b = z.object({ motif: z.string().trim().min(5).max(2000) }).parse(req.body ?? {});
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const tentative = (await c.query(
        `SELECT id, statut FROM competition_quiz_tentatives
         WHERE id = $1 AND competition_id = $2 AND membre_id = $3 FOR UPDATE`,
        [tentativeId, id, req.user.mid],
      )).rows[0];
      if (!tentative) throw httpError(404, 'Tentative introuvable.');
      if (tentative.statut !== 'soumise') throw httpError(409, 'Seul un résultat soumis peut être contesté.');
      const contestation = (await c.query(
        `INSERT INTO competition_quiz_contestations (competition_id, tentative_id, membre_id, motif)
         VALUES ($1,$2,$3,$4)
         ON CONFLICT (tentative_id) DO NOTHING
         RETURNING id, tentative_id, motif, statut, cree_le`,
        [id, tentativeId, req.user.mid, b.motif],
      )).rows[0];
      if (!contestation) throw httpError(409, 'Une contestation existe déjà pour cette tentative.');
      await audit(c, req, 'competition.quiz.resultat.conteste', 'competition_quiz_tentatives', tentativeId, {
        contestation_id: contestation.id, motif: b.motif,
      });
      return contestation;
    });
    return reply.code(201).send(row);
  });

  // Décision nationale : l'acceptation d'une contestation impose un score
  // corrigé explicite ; ce score corrigé remplace le score initial au palmarès.
  app.post('/admin/competitions/:id/quiz/contestations/:contestationId/decision', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { contestationId } = z.object({ contestationId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'quiz_biblique') throw httpError(409, 'Cette compétition ne propose pas de quiz biblique.');
    const b = z.object({
      decision: z.enum(['acceptee', 'refusee']),
      motif_decision: z.string().trim().min(5).max(2000),
      score_corrige: z.number().int().min(-10000).max(10000).optional(),
    }).parse(req.body ?? {});
    if (b.decision === 'acceptee' && b.score_corrige == null) {
      throw httpError(400, 'Un score corrigé est obligatoire pour accepter la contestation.');
    }
    if (b.decision === 'refusee' && b.score_corrige != null) {
      throw httpError(400, 'Un score corrigé ne peut accompagner un refus.');
    }
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const contestation = (await c.query(
        `SELECT c.id, t.total FROM competition_quiz_contestations c
         JOIN competition_quiz_tentatives t ON t.id = c.tentative_id
         WHERE c.id = $1 AND c.competition_id = $2 FOR UPDATE OF c`,
        [contestationId, id],
      )).rows[0];
      if (!contestation) throw httpError(404, 'Contestation introuvable.');
      if (b.decision === 'acceptee' && b.score_corrige > contestation.total) {
        throw httpError(400, 'Le score corrigé ne peut pas dépasser le total des points.');
      }
      const updated = (await c.query(
        `UPDATE competition_quiz_contestations
         SET statut = $3, motif_decision = $4, score_corrige = $5,
             decide_par = $6, decide_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut = 'en_attente'
         RETURNING id, tentative_id, statut, motif_decision, score_corrige, decide_le`,
        [contestationId, id, b.decision, b.motif_decision,
          b.decision === 'acceptee' ? b.score_corrige : null, req.user.sub],
      )).rows[0];
      if (!updated) throw httpError(409, 'Cette contestation a déjà été traitée.');
      await audit(c, req, 'competition.quiz.contestation.' + b.decision, 'competition_quiz_contestations', contestationId, {
        tentative_id: updated.tentative_id, score_corrige: updated.score_corrige,
        motif_decision: b.motif_decision,
      });
      return updated;
    });
  });




  // Football : équipes, effectifs, calendrier et résultats homologués.
}
