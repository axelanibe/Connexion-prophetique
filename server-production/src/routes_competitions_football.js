import { validerEquipeFootball, validerCompositionFootball, validerRencontreFootball, calculerClassementFootball } from './football_competitions.js';
import { validerScoreMatch } from './competitions.js';

/** Routes extraites sans modifier les chemins HTTP ni les contrôles métier. */
export function registerCompetitionFootballRoutes(app, context) {
  const { z, q, tx, membreG, adminG, httpError, audit, exigerNomination, idSchema, saisonSchema, competitionSchema, contexteCompetition, exigerSaisonModifiable, verrouillerCompetitionModifiable, exigerPerimetre } = context;
  app.get('/competitions/:id/football/equipes', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    return (await q(
      `SELECT e.id, e.nom, e.code, e.cree_le,
         count(j.id)::int AS nombre_joueurs
       FROM competition_football_equipes e
       LEFT JOIN competition_football_joueurs j ON j.equipe_id = e.id AND j.actif
       WHERE e.competition_id = $1
       GROUP BY e.id ORDER BY e.nom`,
      [id],
    )).rows;
  });

  app.post('/competitions/:id/football/equipes', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({ nom: z.string().trim().min(2).max(80), code: z.string().trim().max(12).optional() }).parse(req.body ?? {});
    const valide = validerEquipeFootball(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const created = (await c.query(
        'INSERT INTO competition_football_equipes (competition_id, nom, code, cree_par) VALUES ($1,$2,$3,$4) RETURNING id, competition_id, nom, code, cree_le',
        [id, valide.valeur.nom, valide.valeur.code, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.football.equipe.creee', 'competition_football_equipes', created.id, {});
      return created;
    });
    return reply.code(201).send(row);
  });

  app.patch('/competitions/:id/football/equipes/:equipeId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { equipeId } = z.object({ equipeId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      nom: z.string().trim().min(2).max(80),
      code: z.string().trim().max(12).nullable().optional(),
    }).parse(req.body ?? {});
    const valide = validerEquipeFootball(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_equipes
         SET nom = $3, code = $4
         WHERE id = $1 AND competition_id = $2
         RETURNING id, competition_id, nom, code, cree_le`,
        [equipeId, id, valide.valeur.nom, valide.valeur.code],
      )).rows[0];
      if (!row) throw httpError(404, 'Équipe introuvable dans cette compétition.');
      await audit(c, req, 'competition.football.equipe.modifiee', 'competition_football_equipes', equipeId, {
        nom: row.nom, code: row.code,
      });
      return row;
    });
  });

  // Une seule lecture pour retrouver l'équipe du membre et son effectif.
  // L'identité vient exclusivement du JWT; aucun identifiant membre n'est accepté du client.
  app.get('/competitions/:id/football/mon-equipe', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    return (await q(
      `SELECT e.id, e.nom, e.code,
         COALESCE(
           json_agg(json_build_object(
             'id', j.id, 'membre_id', j.membre_id, 'nom_complet', m.nom_complet,
             'numero', j.numero, 'poste', j.poste, 'ajoute_le', j.ajoute_le
           ) ORDER BY j.numero, m.nom_complet) FILTER (WHERE j.id IS NOT NULL),
           '[]'::json
         ) AS joueurs
       FROM competition_football_equipes e
       JOIN competition_football_joueurs moi
         ON moi.equipe_id = e.id AND moi.competition_id = e.competition_id
        AND moi.membre_id = $2 AND moi.actif
       LEFT JOIN competition_football_joueurs j
         ON j.equipe_id = e.id AND j.competition_id = e.competition_id AND j.actif
       LEFT JOIN membres m ON m.id = j.membre_id
       WHERE e.competition_id = $1
       GROUP BY e.id, e.nom, e.code
       ORDER BY e.nom
       LIMIT 1`,
      [id, req.user.mid],
    )).rows[0] ?? null;
  });

  app.get('/competitions/:id/football/equipes/:equipeId/joueurs', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { equipeId } = z.object({ equipeId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    return (await q(
      `SELECT j.id, j.membre_id, m.nom_complet, j.numero, j.poste, j.ajoute_le
       FROM competition_football_joueurs j JOIN membres m ON m.id = j.membre_id
       WHERE j.competition_id = $1 AND j.equipe_id = $2 AND j.actif
       ORDER BY j.numero, m.nom_complet`,
      [id, equipeId],
    )).rows;
  });

  app.post('/competitions/:id/football/equipes/:equipeId/joueurs', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const { equipeId } = z.object({ equipeId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({ membre_id: z.string().uuid(), numero: z.number().int().min(1).max(99), poste: z.string().max(40).optional() }).parse(req.body ?? {});
    const valide = validerCompositionFootball(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    const equipe = (await q('SELECT id FROM competition_football_equipes WHERE id = $1 AND competition_id = $2', [equipeId, id])).rows[0];
    if (!equipe) throw httpError(404, 'Équipe introuvable dans cette compétition.');
    if (!(await q('SELECT id FROM membres WHERE id = $1', [b.membre_id])).rows[0]) throw httpError(404, 'Membre introuvable.');
    if ((await q('SELECT id FROM competition_football_joueurs WHERE competition_id = $1 AND membre_id = $2 AND actif', [id, b.membre_id])).rows[0]) {
      throw httpError(409, 'Ce membre est déjà inscrit dans une équipe de cette compétition.');
    }
    if ((await q('SELECT id FROM competition_football_joueurs WHERE equipe_id = $1 AND numero = $2 AND actif', [equipeId, b.numero])).rows[0]) {
      throw httpError(409, 'Ce numéro de maillot est déjà utilisé dans cette équipe.');
    }
    let row;
    try {
      row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const created = (await c.query(
        'INSERT INTO competition_football_joueurs (competition_id, equipe_id, membre_id, numero, poste, ajoute_par) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, competition_id, equipe_id, membre_id, numero, poste, actif',
        [id, equipeId, b.membre_id, b.numero, valide.valeur.poste, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.football.joueur.ajoute', 'competition_football_joueurs', created.id, { competition_id: id, equipe_id: equipeId });
      return created;
      });
    } catch (error) {
      if (error?.code === '23505' && error?.constraint === 'ux_competition_football_numero_actif') {
        throw httpError(409, 'Ce numéro de maillot est déjà utilisé dans cette équipe.');
      }
      if (error?.code === '23505' && error?.constraint === 'ux_competition_football_joueur_actif') {
        throw httpError(409, 'Ce membre est déjà inscrit dans une équipe de cette compétition.');
      }
      throw error;
    }
    return reply.code(201).send(row);
  });

  app.patch('/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { equipeId, joueurId } = z.object({
      equipeId: z.string().uuid(), joueurId: z.string().uuid(),
    }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      numero: z.number().int().min(1).max(99),
      poste: z.string().trim().max(40).optional().nullable(),
    }).parse(req.body ?? {});
    try {
      return await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const joueur = (await c.query(
        `SELECT id, membre_id FROM competition_football_joueurs
         WHERE id = $1 AND competition_id = $2 AND equipe_id = $3 AND actif = true
         FOR UPDATE`,
        [joueurId, id, equipeId],
      )).rows[0];
      if (!joueur) throw httpError(404, 'Joueur actif introuvable dans cet effectif.');
      const historique = (await c.query(
        `SELECT 1 FROM competition_football_feuilles_match WHERE competition_id = $1 AND joueur_id = $2
         UNION ALL
         SELECT 1 FROM competition_football_evenements WHERE competition_id = $1
           AND (joueur_id = $2 OR joueur_remplace_id = $2)
         LIMIT 1`,
        [id, joueurId],
      )).rows[0];
      if (historique) throw httpError(409, 'Le numéro et le poste sont verrouillés dès la première apparition du joueur afin de préserver les statistiques historiques.');
      const valide = validerCompositionFootball({
        membre_id: joueur.membre_id, numero: b.numero, poste: b.poste ?? '',
      });
      if (!valide.ok) throw httpError(400, valide.erreur);
      const doublon = (await c.query(
        `SELECT id FROM competition_football_joueurs
         WHERE equipe_id = $1 AND numero = $2 AND actif = true AND id <> $3 LIMIT 1`,
        [equipeId, b.numero, joueurId],
      )).rows[0];
      if (doublon) throw httpError(409, 'Ce numéro de maillot est déjà utilisé dans cette équipe.');
      const row = (await c.query(
        `UPDATE competition_football_joueurs SET numero = $3, poste = $4
         WHERE id = $1 AND competition_id = $2
         RETURNING id, equipe_id, numero, poste, actif`,
        [joueurId, id, valide.valeur.numero, valide.valeur.poste],
      )).rows[0];
      if (!row) throw httpError(404, 'Joueur introuvable dans cette compétition.');
      await audit(c, req, 'competition.football.joueur.modifie', 'competition_football_joueurs', joueurId, {
        numero: row.numero, poste: row.poste,
      });
      return row;
      });
    } catch (error) {
      if (error?.code === '23505' && error?.constraint === 'ux_competition_football_numero_actif') {
        throw httpError(409, 'Ce numéro de maillot est déjà utilisé dans cette équipe.');
      }
      throw error;
    }
  });

  // Retrait logique : l'historique des feuilles et statistiques reste conservé.
  app.delete('/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { equipeId, joueurId } = z.object({
      equipeId: z.string().uuid(), joueurId: z.string().uuid(),
    }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const joueur = (await c.query(
        `SELECT id FROM competition_football_joueurs
         WHERE id = $1 AND competition_id = $2 AND equipe_id = $3 AND actif = true
         FOR UPDATE`,
        [joueurId, id, equipeId],
      )).rows[0];
      if (!joueur) throw httpError(404, 'Joueur actif introuvable dans cet effectif.');
      const feuilleEnAttente = (await c.query(
        `SELECT 1 FROM competition_football_feuilles_match f
         JOIN competition_football_matchs m ON m.id = f.match_id AND m.competition_id = f.competition_id
         WHERE f.competition_id = $1 AND f.joueur_id = $2 AND m.statut = 'planifie'
         LIMIT 1`,
        [id, joueurId],
      )).rows[0];
      if (feuilleEnAttente) throw httpError(409, 'Retirez d’abord ce joueur des feuilles de match encore planifiées.');
      await c.query(
        'UPDATE competition_football_joueurs SET actif = false WHERE id = $1 AND competition_id = $2',
        [joueurId, id],
      );
      await audit(c, req, 'competition.football.joueur.retiré', 'competition_football_joueurs', joueurId, {
        competition_id: id, equipe_id: equipeId,
      });
      return { id: joueurId, actif: false };
    });
  });

  app.get('/competitions/:id/football/matchs', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    return (await q(
      `SELECT m.id, m.equipe_domicile_id, m.equipe_exterieur_id, m.journee, m.date_prevue, m.lieu, m.statut,
         m.score_domicile, m.score_exterieur, m.motif_contestation, d.nom AS equipe_domicile,
         e.nom AS equipe_exterieur, m.soumis_le, m.valide_le
       FROM competition_football_matchs m
       JOIN competition_football_equipes d ON d.id = m.equipe_domicile_id
       JOIN competition_football_equipes e ON e.id = m.equipe_exterieur_id
       WHERE m.competition_id = $1 ORDER BY m.journee, m.date_prevue NULLS LAST, m.cree_le`,
      [id],
    )).rows;
  });

  app.get('/competitions/:id/football/matchs/:matchId/feuille', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    const match = (await q(
      `SELECT id, equipe_domicile_id, equipe_exterieur_id, statut
       FROM competition_football_matchs WHERE id = $1 AND competition_id = $2`,
      [matchId, id],
    )).rows[0];
    if (!match) throw httpError(404, 'Rencontre introuvable.');
    const lignes = (await q(
      `SELECT f.equipe_id, f.joueur_id, f.statut, j.numero, j.poste,
         m.nom_complet
       FROM competition_football_feuilles_match f
       JOIN competition_football_joueurs j ON j.id = f.joueur_id
       JOIN membres m ON m.id = j.membre_id
       WHERE f.match_id = $1 AND f.competition_id = $2
       ORDER BY f.equipe_id, f.statut, j.numero, m.nom_complet`,
      [matchId, id],
    )).rows;
    return {
      match_id: match.id,
      statut_match: match.statut,
      equipes: [
        { equipe_id: match.equipe_domicile_id, cote: 'domicile',
          joueurs: lignes.filter((j) => j.equipe_id === match.equipe_domicile_id) },
        { equipe_id: match.equipe_exterieur_id, cote: 'exterieur',
          joueurs: lignes.filter((j) => j.equipe_id === match.equipe_exterieur_id) },
      ],
    };
  });

  app.put('/competitions/:id/football/matchs/:matchId/equipes/:equipeId/feuille', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId, equipeId } = z.object({
      matchId: z.string().uuid(), equipeId: z.string().uuid(),
    }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      joueurs: z.array(z.object({
        joueur_id: z.string().uuid(),
        statut: z.enum(['titulaire', 'remplacant']),
      })).max(60),
    }).parse(req.body ?? {});
    const ids = b.joueurs.map((j) => j.joueur_id);
    if (new Set(ids).size !== ids.length) throw httpError(400, 'Un joueur ne peut apparaître qu’une seule fois sur la feuille.');

    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const match = (await c.query(
        `SELECT id, statut FROM competition_football_matchs
         WHERE id = $1 AND competition_id = $2
           AND $3::uuid IN (equipe_domicile_id, equipe_exterieur_id)
         FOR UPDATE`,
        [matchId, id, equipeId],
      )).rows[0];
      if (!match) throw httpError(404, 'Rencontre ou équipe introuvable.');
      if (match.statut !== 'planifie') throw httpError(409, 'La feuille est verrouillée après la soumission du résultat.');
      const joueurs = ids.length ? (await c.query(
        `SELECT id FROM competition_football_joueurs
         WHERE competition_id = $1 AND equipe_id = $2 AND actif = true
           AND id = ANY($3::uuid[])`,
        [id, equipeId, ids],
      )).rows : [];
      if (joueurs.length !== ids.length) {
        throw httpError(400, 'Chaque joueur doit être actif et appartenir à cette équipe.');
      }
      await c.query(
        'DELETE FROM competition_football_feuilles_match WHERE match_id = $1 AND equipe_id = $2',
        [matchId, equipeId],
      );
      for (const joueur of b.joueurs) {
        await c.query(
          `INSERT INTO competition_football_feuilles_match
           (match_id, competition_id, equipe_id, joueur_id, statut, cree_par)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [matchId, id, equipeId, joueur.joueur_id, joueur.statut, req.user.sub],
        );
      }
      await audit(c, req, 'competition.football.feuille.modifiee', 'competition_football_matchs', matchId, {
        equipe_id: equipeId, joueurs: b.joueurs.length,
      });
      return { match_id: matchId, equipe_id: equipeId, joueurs: b.joueurs };
    });
  });

  app.post('/competitions/:id/football/matchs', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      equipe_domicile_id: z.string().uuid(),
      equipe_exterieur_id: z.string().uuid(),
      journee: z.number().int().min(1).max(100).default(1),
      date_prevue: z.string().datetime().optional().nullable(),
      lieu: z.string().max(160).optional(),
    }).parse(req.body ?? {});
    const valide = validerRencontreFootball(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    const equipes = (await q(
      'SELECT id FROM competition_football_equipes WHERE competition_id = $1 AND id = ANY($2::uuid[])',
      [id, [b.equipe_domicile_id, b.equipe_exterieur_id]],
    )).rows;
    if (equipes.length !== 2) throw httpError(400, 'Les deux équipes doivent appartenir à cette compétition.');
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const created = (await c.query(
        `INSERT INTO competition_football_matchs (competition_id, equipe_domicile_id, equipe_exterieur_id, journee, date_prevue, lieu, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         RETURNING id, competition_id, equipe_domicile_id, equipe_exterieur_id, journee, date_prevue, lieu, statut`,
        [id, b.equipe_domicile_id, b.equipe_exterieur_id, b.journee, b.date_prevue ?? null, valide.valeur.lieu, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.football.match.cree', 'competition_football_matchs', created.id, { journee: b.journee });
      return created;
    });
    return reply.code(201).send(row);
  });

  // Une programmation peut être corrigée tant que la rencontre n'a pas soumis de score.
  app.patch('/competitions/:id/football/matchs/:matchId', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      journee: z.number().int().min(1).max(100),
      date_prevue: z.string().datetime().nullable(),
      lieu: z.string().trim().max(160),
    }).parse(req.body ?? {});
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_matchs
         SET journee = $3, date_prevue = $4, lieu = $5, modifie_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut = 'planifie'
         RETURNING id, journee, date_prevue, lieu, statut`,
        [matchId, id, b.journee, b.date_prevue, b.lieu],
      )).rows[0];
      if (!row) throw httpError(409, 'Seule une rencontre planifiée sans résultat soumis peut être modifiée.');
      await audit(c, req, 'competition.football.match.programmation.modifiee', 'competition_football_matchs', matchId, {
        journee: row.journee, date_prevue: row.date_prevue, lieu: row.lieu,
      });
      return row;
    });
  });

  app.get('/competitions/:id/football/matchs/:matchId/evenements', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    const match = (await q(
      'SELECT id FROM competition_football_matchs WHERE id = $1 AND competition_id = $2',
      [matchId, id],
    )).rows[0];
    if (!match) throw httpError(404, 'Rencontre introuvable.');
    return (await q(
      `SELECT ev.id, ev.type, ev.minute, ev.equipe_id, e.nom AS equipe,
          ev.joueur_id, m1.nom_complet AS joueur,
          ev.joueur_remplace_id, m2.nom_complet AS joueur_remplace,
          ev.detail, ev.cree_le
       FROM competition_football_evenements ev
       JOIN competition_football_equipes e ON e.id = ev.equipe_id
       JOIN competition_football_joueurs j1 ON j1.id = ev.joueur_id
       JOIN membres m1 ON m1.id = j1.membre_id
       LEFT JOIN competition_football_joueurs j2 ON j2.id = ev.joueur_remplace_id
       LEFT JOIN membres m2 ON m2.id = j2.membre_id
       WHERE ev.match_id = $1 AND ev.competition_id = $2
       ORDER BY ev.minute NULLS LAST, ev.cree_le, ev.id`,
      [matchId, id],
    )).rows;
  });

  app.post('/competitions/:id/football/matchs/:matchId/evenements', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({
      equipe_id: z.string().uuid(),
      type: z.enum(['but','carton_jaune','carton_rouge','remplacement']),
      minute: z.number().int().min(0).max(180).nullable().optional(),
      joueur_id: z.string().uuid(),
      joueur_remplace_id: z.string().uuid().nullable().optional(),
      detail: z.string().trim().max(500).nullable().optional(),
    }).superRefine((value, ctx) => {
      if (value.type === 'remplacement' && !value.joueur_remplace_id) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Le joueur remplacé est obligatoire.', path: ['joueur_remplace_id'] });
      }
      if (value.type !== 'remplacement' && value.joueur_remplace_id) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Le joueur remplacé ne concerne que les remplacements.', path: ['joueur_remplace_id'] });
      }
      if (value.joueur_id === value.joueur_remplace_id) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Les deux joueurs doivent être différents.', path: ['joueur_remplace_id'] });
      }
    }).parse(req.body ?? {});
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const match = (await c.query(
        `SELECT id FROM competition_football_matchs
         WHERE id = $1 AND competition_id = $2 AND statut = 'planifie'
           AND $3::uuid IN (equipe_domicile_id, equipe_exterieur_id)
         FOR UPDATE`,
        [matchId, id, b.equipe_id],
      )).rows[0];
      if (!match) throw httpError(409, 'Rencontre non disponible ou équipe non participante.');
      const joueursIds = [b.joueur_id, ...(b.joueur_remplace_id ? [b.joueur_remplace_id] : [])];
      const inscrits = (await c.query(
        `SELECT joueur_id FROM competition_football_feuilles_match
         WHERE match_id = $1 AND competition_id = $2 AND equipe_id = $3
           AND joueur_id = ANY($4::uuid[])`,
        [matchId, id, b.equipe_id, joueursIds],
      )).rows;
      if (inscrits.length !== joueursIds.length) {
        throw httpError(400, 'Les joueurs de cet événement doivent figurer sur la feuille de match de cette équipe.');
      }
      const inserted = (await c.query(
        `INSERT INTO competition_football_evenements
         (match_id, competition_id, equipe_id, type, minute, joueur_id, joueur_remplace_id, detail, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         RETURNING id, type, minute, equipe_id, joueur_id, joueur_remplace_id, detail, cree_le`,
        [matchId, id, b.equipe_id, b.type, b.minute ?? null, b.joueur_id,
          b.joueur_remplace_id ?? null, b.detail || null, req.user.sub],
      )).rows[0];
      await audit(c, req, 'competition.football.evenement.ajoute', 'competition_football_matchs', matchId, {
        evenement_id: inserted.id, type: inserted.type, equipe_id: b.equipe_id,
      });
      return inserted;
    });
    return reply.code(201).send(row);
  });

  app.patch('/competitions/:id/football/matchs/:matchId/score', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    const b = z.object({ score_domicile: z.number().int().min(0).max(99), score_exterieur: z.number().int().min(0).max(99) }).parse(req.body ?? {});
    const valide = validerScoreMatch(b);
    if (!valide.ok) throw httpError(400, valide.erreur);
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_matchs
         SET score_domicile = $3, score_exterieur = $4, statut = 'soumis', motif_contestation = NULL,
             soumis_par = $5, soumis_le = now(), modifie_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut IN ('planifie','conteste')
         RETURNING id, score_domicile, score_exterieur, statut, soumis_le`,
        [matchId, id, valide.valeur.score_domicile, valide.valeur.score_exterieur, req.user.sub],
      )).rows[0];
      if (!row) throw httpError(409, 'Rencontre introuvable ou déjà soumise/validée.');
      await audit(c, req, 'competition.football.score.soumis', 'competition_football_matchs', matchId, { score_domicile: row.score_domicile, score_exterieur: row.score_exterieur });
      return row;
    });
  });

  // Les rencontres amicales sont confirmées par leur gestionnaire,
  // sans passer par la validation administrative réservée aux compétitions officielles.
  app.post('/competitions/:id/football/matchs/:matchId/confirmer-amical', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football' || competition.mode_football !== 'recreatif') {
      throw httpError(409, 'Cette confirmation est réservée aux rencontres de football récréatif.');
    }
    await exigerPerimetre(req, 'competitions.football.gerer', competition);
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_matchs
         SET statut = 'valide', valide_par = $3, valide_le = now(), modifie_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut = 'soumis'
         RETURNING id, score_domicile, score_exterieur, statut, valide_le`,
        [matchId, id, req.user.sub],
      )).rows[0];
      if (!row) throw httpError(409, 'La rencontre amicale doit avoir un score soumis avant confirmation.');
      await audit(c, req, 'competition.football.score.amical.confirme', 'competition_football_matchs', matchId, {
        score_domicile: row.score_domicile, score_exterieur: row.score_exterieur,
      });
      return row;
    });
  });

  app.post('/admin/competitions/:id/football/matchs/:matchId/valider', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    if (competition.mode_football === 'recreatif') throw httpError(409, 'Les rencontres récréatives sont confirmées par leur gestionnaire, sans homologation administrative.');
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_matchs
         SET statut = 'valide', valide_par = $3, valide_le = now(), modifie_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut = 'soumis'
         RETURNING id, score_domicile, score_exterieur, statut, valide_le`,
        [matchId, id, req.user.sub],
      )).rows[0];
      if (!row) throw httpError(409, 'La rencontre doit avoir un score soumis avant validation.');
      await audit(c, req, 'competition.football.score.valide', 'competition_football_matchs', matchId, { score_domicile: row.score_domicile, score_exterieur: row.score_exterieur });
      return row;
    });
  });

  app.post('/admin/competitions/:id/football/matchs/:matchId/contester', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { matchId } = z.object({ matchId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    if (competition.mode_football === 'recreatif') throw httpError(409, 'La contestation administrative est réservée aux compétitions officielles.');
    const b = z.object({ motif: z.string().trim().min(5).max(1000) }).parse(req.body ?? {});
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const row = (await c.query(
        `UPDATE competition_football_matchs
         SET statut = 'conteste', motif_contestation = $3,
             valide_par = NULL, valide_le = NULL, modifie_le = now()
         WHERE id = $1 AND competition_id = $2 AND statut = 'soumis'
         RETURNING id, statut, motif_contestation`,
        [matchId, id, b.motif],
      )).rows[0];
      if (!row) throw httpError(409, 'Seul un score soumis peut être contesté.');
      await audit(c, req, 'competition.football.score.conteste', 'competition_football_matchs', matchId, { motif: b.motif });
      return row;
    });
  });

  // Statistiques individuelles calculées uniquement sur les rencontres à score validé.
  app.get('/competitions/:id/football/joueurs/:joueurId/statistiques', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const { joueurId } = z.object({ joueurId: z.string().uuid() }).parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    const joueur = (await q(
      `SELECT j.id, j.equipe_id, e.nom AS equipe, m.nom_complet AS joueur
       FROM competition_football_joueurs j
       JOIN competition_football_equipes e ON e.id = j.equipe_id AND e.competition_id = j.competition_id
       JOIN membres m ON m.id = j.membre_id
       WHERE j.id = $1 AND j.competition_id = $2`,
      [joueurId, id],
    )).rows[0];
    if (!joueur) throw httpError(404, 'Joueur introuvable dans cette compétition.');
    const stats = (await q(
      `SELECT
         count(DISTINCT f.match_id)::int AS feuilles_validees,
         count(DISTINCT ev.id) FILTER (WHERE ev.type = 'but' AND ev.joueur_id = $2)::int AS buts,
         count(DISTINCT ev.id) FILTER (WHERE ev.type = 'carton_jaune' AND ev.joueur_id = $2)::int AS cartons_jaunes,
         count(DISTINCT ev.id) FILTER (WHERE ev.type = 'carton_rouge' AND ev.joueur_id = $2)::int AS cartons_rouges,
         count(DISTINCT ev.id) FILTER (WHERE ev.type = 'remplacement' AND ev.joueur_id = $2)::int AS entrees,
         count(DISTINCT ev.id) FILTER (WHERE ev.type = 'remplacement' AND ev.joueur_remplace_id = $2)::int AS sorties
       FROM competition_football_matchs mf
       LEFT JOIN competition_football_feuilles_match f
         ON f.match_id = mf.id AND f.competition_id = mf.competition_id AND f.joueur_id = $2
       LEFT JOIN competition_football_evenements ev
         ON ev.match_id = mf.id AND ev.competition_id = mf.competition_id
         AND (ev.joueur_id = $2 OR ev.joueur_remplace_id = $2)
       WHERE mf.competition_id = $1 AND mf.statut = 'valide'`,
      [id, joueurId],
    )).rows[0];
    return { joueur: joueur.joueur, equipe: joueur.equipe, statistiques: stats };
  });

  app.get('/competitions/:id/football/classement', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    if (competition.discipline !== 'football') throw httpError(409, 'Cette compétition ne concerne pas le football.');
    const equipes = (await q('SELECT id, nom FROM competition_football_equipes WHERE competition_id = $1', [id])).rows;
    const matchs = (await q(
      `SELECT equipe_domicile_id, equipe_exterieur_id, score_domicile, score_exterieur, statut
       FROM competition_football_matchs WHERE competition_id = $1 AND statut = 'valide'`,
      [id],
    )).rows;
    return calculerClassementFootball(equipes, matchs);
  });

  // Palmarès national : classements indépendants par discipline et par épreuve.
  // Aucune addition ou pondération entre quiz biblique et football n'est appliquée.
  // Seules les compétitions terminées, homologuées et explicitement retenues comptent.
}
