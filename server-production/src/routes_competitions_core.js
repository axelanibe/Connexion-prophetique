import { niveauDelegationParentValide } from './competitions.js';
import { calculerClassementFootball } from './football_competitions.js';
import { calculerClassementQuiz } from './classements_nationaux.js';

/** Routes extraites sans modifier les chemins HTTP ni les contrôles métier. */
export function registerCompetitionCoreRoutes(app, context) {
  const { z, q, tx, membreG, adminG, httpError, audit, exigerNomination, idSchema, saisonSchema, competitionSchema, contexteCompetition, exigerSaisonModifiable, verrouillerCompetitionModifiable, exigerPerimetre } = context;
  app.get('/competitions/saisons', { preHandler: membreG }, async () => (
    (await q('SELECT id, nom, date_debut::text, date_fin::text, statut, phase FROM competition_saisons ORDER BY date_debut DESC')).rows
  ));

  app.post('/competitions/saisons', { preHandler: adminG }, async (req, reply) => {
    const b = saisonSchema.parse(req.body ?? {});
    if (b.date_fin < b.date_debut) throw httpError(400, 'La date de fin doit être postérieure ou égale au début.');
    const row = await tx(async (c) => {
      const created = (await c.query(
        'INSERT INTO competition_saisons (nom, date_debut, date_fin, cree_par) VALUES ($1,$2,$3,$4) RETURNING id, nom, date_debut::text, date_fin::text, statut, phase',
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
      delegation_id: z.string().uuid().optional(),
      evenement_id: z.string().uuid().optional(),
    }).parse(req.query ?? {});
    // Les filtres gardent leurs indices $1, $2… ; le membre appelant,
    // pour « je suis inscrit », est le dernier paramètre.
    const params = [];
    const where = ["c.statut IN ('ouverte','en_cours','terminee')"];
    if (filtre.saison_id) { params.push(filtre.saison_id); where.push(`c.saison_id = $${params.length}`); }
    if (filtre.discipline) { params.push(filtre.discipline); where.push(`c.discipline = $${params.length}`); }
    if (filtre.statut) { params.push(filtre.statut); where.push(`c.statut = $${params.length}`); }
    if (filtre.delegation_id) { params.push(filtre.delegation_id); where.push(`c.delegation_id = $${params.length}`); }
    if (filtre.evenement_id) { params.push(filtre.evenement_id); where.push(`c.evenement_id = $${params.length}`); }
    const membreParam = params.length + 1;
    params.push(req.user.mid ?? null);
    return (await q(
      `SELECT c.id, c.saison_id, s.nom AS saison, s.statut AS saison_statut, c.titre, c.description, c.discipline, c.mode_football, c.portee, c.etablissement_id, c.evenement_id, e.nom AS evenement_nom, c.delegation_id, d.nom AS delegation, c.statut, c.statut_homologation, c.compte_classement_national, c.date_debut, c.date_fin,
         (SELECT count(*)::int FROM competition_inscriptions i WHERE i.competition_id = c.id AND i.statut = 'inscrit') AS participants,
         EXISTS (SELECT 1 FROM competition_inscriptions i WHERE i.competition_id = c.id AND i.membre_id = $${membreParam} AND i.statut = 'inscrit') AS je_suis_inscrit
       FROM competitions c JOIN competition_saisons s ON s.id = c.saison_id
       LEFT JOIN competition_delegations d ON d.id = c.delegation_id
       LEFT JOIN evenements e ON e.id = c.evenement_id
       WHERE ${where.join(' AND ')} ORDER BY c.date_debut NULLS LAST, c.cree_le DESC LIMIT 200`,
      params,
    )).rows;
  });

  app.get('/competitions/:id', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q(
      `SELECT c.*, s.nom AS saison, s.statut AS saison_statut FROM competitions c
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
      const saison = (await c.query(
        'SELECT id, nom, statut FROM competition_saisons WHERE id = $1 FOR UPDATE',
        [id],
      )).rows[0];
      if (!saison) throw httpError(404, 'Saison introuvable.');
      if (saison.statut === 'archivee' && b.statut !== 'archivee') {
        throw httpError(409, 'Une saison archivée est en consultation seule et ne peut pas être réouverte.');
      }

      if (b.statut === 'archivee' && saison.statut !== 'archivee') {
        const bilan = (await c.query(
          `SELECT
             count(*) FILTER (WHERE statut NOT IN ('terminee', 'annulee'))::int AS competitions_non_terminees,
             count(*) FILTER (WHERE statut_homologation = 'en_attente')::int AS homologations_en_attente,
             (SELECT count(*)::int FROM competition_quiz_tentatives t
              JOIN competitions c ON c.id = t.competition_id
              WHERE c.saison_id = $1 AND c.statut <> 'annulee' AND t.statut = 'en_cours') AS tentatives_quiz_actives,
             (SELECT count(*)::int FROM competition_quiz_contestations cc
              JOIN competitions c ON c.id = cc.competition_id
              WHERE c.saison_id = $1 AND c.statut <> 'annulee' AND cc.statut = 'en_attente') AS contestations_quiz_en_attente,
             (SELECT count(*)::int FROM competition_football_matchs m
              JOIN competitions c ON c.id = m.competition_id
              WHERE c.saison_id = $1 AND c.statut <> 'annulee' AND m.statut <> 'valide') AS matchs_football_non_resolus
           FROM competitions WHERE saison_id = $1`,
          [id],
        )).rows[0] ?? {};
        if (Number(bilan.competitions_non_terminees ?? 0) > 0) {
          throw httpError(409, 'Impossible d’archiver : certaines compétitions ne sont pas terminées ou annulées.');
        }
        if (Number(bilan.homologations_en_attente ?? 0) > 0) {
          throw httpError(409, 'Impossible d’archiver : des homologations sont encore en attente.');
        }
        if (Number(bilan.tentatives_quiz_actives ?? 0) > 0) {
          throw httpError(409, 'Impossible d’archiver : des tentatives de quiz sont encore en cours.');
        }
        if (Number(bilan.contestations_quiz_en_attente ?? 0) > 0) {
          throw httpError(409, 'Impossible d’archiver : des contestations de quiz attendent une décision.');
        }
        if (Number(bilan.matchs_football_non_resolus ?? 0) > 0) {
          throw httpError(409, 'Impossible d’archiver : des rencontres de football ne sont pas encore validées.');
        }
      }

      const row = (await c.query(
        'UPDATE competition_saisons SET statut = $2, modifie_le = now() WHERE id = $1 RETURNING id, nom, statut',
        [id, b.statut],
      )).rows[0];
      if (!row) throw httpError(404, 'Saison introuvable.');
      await audit(c, req, 'competition.saison.statut.modifie', 'competition_saisons', id, { statut: b.statut });
      return row;
    });
  });

  // La phase annuelle est pilotée par l'administration générale.
  // Elle ne change ni les résultats homologués ni les critères de qualification.
  app.patch('/competitions/saisons/:id/phase', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({
      phase: z.enum([
        'preparation',
        'competitions_delegations',
        'qualifications_nationales',
        'finales_camp_national',
      ]),
    }).parse(req.body ?? {});
    return tx(async (c) => {
      const saison = (await c.query(
        'SELECT id, nom, statut, phase FROM competition_saisons WHERE id = $1 FOR UPDATE',
        [id],
      )).rows[0];
      if (!saison) throw httpError(404, 'Saison introuvable.');
      if (saison.statut === 'archivee') {
        throw httpError(409, 'Cette saison est archivée : son cycle annuel est en consultation seule.');
      }
      const row = (await c.query(
        'UPDATE competition_saisons SET phase = $2, modifie_le = now() WHERE id = $1 RETURNING id, nom, statut, phase',
        [id, b.phase],
      )).rows[0];
      if (!row) throw httpError(404, 'Saison introuvable.');
      await audit(c, req, 'competition.saison.phase.modifiee', 'competition_saisons', id, { phase: b.phase });
      return row;
    });
  });

  app.post('/competitions', { preHandler: membreG }, async (req, reply) => {
    const b = competitionSchema.parse(req.body ?? {});
    if (b.discipline !== 'football' && b.mode_football != null) throw httpError(400, 'Le mode football ne peut être défini que pour la discipline football.');
    const modeFootball = b.discipline === 'football' ? (b.mode_football ?? 'competitif') : null;
    if (b.portee === 'structure' && (b.etablissement_id || b.evenement_id)) throw httpError(400, 'Une compétition de structure ne doit pas cibler un établissement ou une activité.');
    if (b.portee === 'etablissement' && (!b.etablissement_id || b.evenement_id)) throw httpError(400, 'Une compétition d’établissement doit cibler uniquement un établissement.');
    if (b.portee === 'activite' && (!b.evenement_id || b.etablissement_id)) throw httpError(400, 'Une compétition d’activité doit cibler uniquement une activité.');
    if (b.date_debut && b.date_fin && b.date_fin < b.date_debut) throw httpError(400, 'La fin doit être postérieure au début.');
    const saison = (await q('SELECT id FROM competition_saisons WHERE id = $1 AND statut IN (\'brouillon\',\'ouverte\')', [b.saison_id])).rows[0];
    if (!saison) throw httpError(404, 'Saison introuvable ou clôturée.');
    if (b.evenement_id) {
      const ev = (await q('SELECT id, etablissement_id, est_kairos FROM evenements WHERE id = $1', [b.evenement_id])).rows[0];
      if (!ev) throw httpError(404, 'Activité introuvable.');
      if (ev.est_kairos && b.discipline === 'football' && modeFootball === 'recreatif') {
        throw httpError(400, 'Une finale de football du Camp National doit être une compétition officielle, pas un match récréatif.');
      }
      await exigerPerimetre(req, 'competitions.creer', { evenement_id: ev.id, etablissement_id: ev.etablissement_id });
    } else {
      if (b.etablissement_id && !(await q('SELECT id FROM etablissements WHERE id = $1', [b.etablissement_id])).rows[0]) throw httpError(404, 'Établissement introuvable.');
      await exigerPerimetre(req, 'competitions.creer', { etablissement_id: b.etablissement_id ?? null });
    }
    const row = await tx(async (c) => {
      // Sérialise la création avec l’archivage de la saison : les deux opérations
      // verrouillent la même ligne avant de vérifier ou modifier son état.
      const saisonVerrouillee = (await c.query(
        "SELECT id, statut FROM competition_saisons WHERE id = $1 FOR UPDATE",
        [b.saison_id],
      )).rows[0];
      if (!saisonVerrouillee || !['brouillon', 'ouverte'].includes(saisonVerrouillee.statut)) {
        throw httpError(409, 'La saison vient d’être clôturée ou archivée. Aucune compétition ne peut y être créée.');
      }
      const created = (await c.query(
        `INSERT INTO competitions (saison_id, titre, description, discipline, mode_football, portee, etablissement_id, evenement_id, date_debut, date_fin, statut, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
         RETURNING id, saison_id, titre, description, discipline, mode_football, portee, etablissement_id, evenement_id, statut, statut_homologation`,
        [b.saison_id, b.titre, b.description ?? '', b.discipline, modeFootball, b.portee, b.etablissement_id ?? null, b.evenement_id ?? null, b.date_debut ?? null, b.date_fin ?? null, b.statut, req.user.sub],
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
    exigerSaisonModifiable(competition);
    if (competition.statut !== 'ouverte') throw httpError(409, 'Les inscriptions ne sont pas ouvertes.');
    const row = await tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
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
    exigerSaisonModifiable(competition);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if (competition.discipline === 'football' && competition.mode_football === 'recreatif') throw httpError(409, 'Une rencontre de football récréatif ne peut pas être homologuée comme compétition nationale.');
    if (competition.statut !== 'terminee') throw httpError(409, 'La compétition doit être terminée avant de demander son homologation.');
    if (competition.statut_homologation === 'homologuee') throw httpError(409, 'Cette compétition est déjà homologuée.');
    if (competition.statut_homologation === 'en_attente') throw httpError(409, 'Une demande d’homologation est déjà en cours.');
    if (competition.discipline === 'quiz_biblique') {
      const etat = (await q(
        `SELECT count(*) FILTER (WHERE statut = 'soumise' AND score IS NOT NULL)::int AS resultats,
           count(*) FILTER (WHERE statut = 'en_cours')::int AS tentatives_actives
         FROM competition_quiz_tentatives WHERE competition_id = $1`,
        [id],
      )).rows[0];
      if (!etat || etat.resultats < 1) throw httpError(409, 'Aucun résultat de quiz soumis ne peut être homologué.');
      if (etat.tentatives_actives > 0) throw httpError(409, 'Attendez la fin de toutes les tentatives actives avant l’homologation.');
    }
    if (competition.discipline === 'football') {
      const etat = (await q(
        `SELECT count(*)::int AS total,
           count(*) FILTER (WHERE statut <> 'valide')::int AS non_homologues
         FROM competition_football_matchs WHERE competition_id = $1`,
        [id],
      )).rows[0];
      if (!etat || etat.total < 1) throw httpError(409, 'Ajoutez au moins une rencontre avant de demander l’homologation.');
      if (etat.non_homologues > 0) throw httpError(409, 'Toutes les rencontres doivent avoir un score validé avant l’homologation.');
    }
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      const updated = (await c.query(
        `UPDATE competitions SET statut_homologation = 'en_attente', compte_classement_national = false, modifie_le = now()
         WHERE id = $1 AND statut = 'terminee'
           AND statut_homologation NOT IN ('en_attente', 'homologuee')
         RETURNING id, statut, statut_homologation, compte_classement_national`,
        [id],
      )).rows[0];
      if (!updated) throw httpError(409, 'Cette demande d’homologation a déjà été soumise ou ne peut plus être soumise.');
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
    exigerSaisonModifiable(competition);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if (['en_attente', 'homologuee'].includes(competition.statut_homologation)) {
      throw httpError(409, 'Le statut est verrouillé pendant ou après l’homologation nationale. Faites d’abord statuer l’administration générale.');
    }
    const row = await tx(async (c) => {
      const verrou = await verrouillerCompetitionModifiable(c, id);
      if (['terminee', 'annulee'].includes(verrou.competition_statut)
        && b.statut !== verrou.competition_statut) {
        throw httpError(409, 'Une compétition terminée ou annulée est définitive : son statut ne peut plus être réouvert ou modifié.');
      }
      const updated = (await c.query(
        'UPDATE competitions SET statut = $2, compte_classement_national = false, modifie_le = now() WHERE id = $1 AND statut = $3 RETURNING id, statut, statut_homologation, compte_classement_national',
        [id, b.statut, verrou.competition_statut],
      )).rows[0];
      if (!updated) throw httpError(409, 'Le statut de la compétition a changé. Rechargez la fiche avant de réessayer.');
      await audit(c, req, 'competition.statut.modifie', 'competitions', id, { statut: b.statut });
      return updated;
    });
    return row;
  });

  app.delete('/competitions/:id', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    await exigerPerimetre(req, 'competitions.modifier', competition);
    if (competition.statut !== 'brouillon') throw httpError(409, 'Seule une compétition en brouillon peut être supprimée.');
    if (['en_attente', 'homologuee'].includes(competition.statut_homologation)) {
      throw httpError(409, 'Le statut est verrouillé pendant ou après l’homologation nationale. Faites d’abord statuer l’administration générale.');
    }
    if ((await q('SELECT 1 FROM competition_quiz_tentatives WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'La compétition ne peut pas être supprimée : des tentatives de quiz existent.');
    }
    if ((await q('SELECT 1 FROM competition_football_matchs WHERE competition_id = $1 LIMIT 1', [id])).rows[0]) {
      throw httpError(409, 'La compétition ne peut pas être supprimée : des rencontres de football existent.');
    }
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      await c.query('DELETE FROM competition_football_feuilles_match WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_football_evenements WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_football_matchs WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_football_joueurs WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_football_equipes WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_quiz_questions WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_quiz_contestations WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_quiz_tentatives WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_inscriptions WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_homologations WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_journal WHERE competition_id = $1', [id]);
      await c.query('DELETE FROM competition_qualifications WHERE competition_id = $1', [id]);
      const deleted = (await c.query(
        'DELETE FROM competitions WHERE id = $1 AND statut = $2 RETURNING id',
        [id, 'brouillon'],
      )).rows[0];
      if (!deleted) throw httpError(409, 'La compétition a changé. Rechargez la liste avant de réessayer.');
      await audit(c, req, 'competition.supprimee', 'competitions', id, { statut: 'brouillon' });
      return { id, supprimee: true };
    });
  });





  // Palmarès national par discipline : seules les compétitions terminées,
  // homologuées et activées pour le classement national sont retenues.
  // Le quiz et le football sont servis, chacun avec son propre classement.
  app.get('/classements-nationaux', { preHandler: membreG }, async (req) => {
    const filtre = z.object({
      saison_id: z.string().uuid().optional(),
      discipline: z.enum(['quiz_biblique', 'football']).optional(),
      delegation_id: z.string().uuid().optional(),
      evenement_id: z.string().uuid().optional(),
    }).parse(req.query ?? {});
    if (filtre.evenement_id) {
      const evenement = (await q(
        'SELECT id, est_kairos FROM evenements WHERE id = $1',
        [filtre.evenement_id],
      )).rows[0];
      if (!evenement || !evenement.est_kairos) {
        throw httpError(404, 'Camp National introuvable.');
      }
    }
    const params = [];
    const where = [
      "c.statut = 'terminee'",
      "c.statut_homologation = 'homologuee'",
      'c.compte_classement_national = true',
    ];
    if (filtre.saison_id) {
      params.push(filtre.saison_id);
      where.push(`c.saison_id = $${params.length}`);
    }
    if (filtre.discipline) {
      params.push(filtre.discipline);
      where.push(`c.discipline = $${params.length}`);
    }
    if (filtre.delegation_id) {
      params.push(filtre.delegation_id);
      where.push(`c.delegation_id = $${params.length}`);
    }
    if (filtre.evenement_id) {
      params.push(filtre.evenement_id);
      where.push(`c.evenement_id = $${params.length}`);
    }
    const competitions = (await q(
      `SELECT c.id, c.titre, c.discipline, c.saison_id, s.nom AS saison,
          d.nom AS delegation, c.date_debut, c.date_fin
       FROM competitions c
       JOIN competition_saisons s ON s.id = c.saison_id
       LEFT JOIN competition_delegations d ON d.id = c.delegation_id
       WHERE ${where.join(' AND ')}
       ORDER BY s.date_debut DESC, c.date_fin DESC NULLS LAST, c.titre ASC
       LIMIT 200`,
      params,
    )).rows;

    const classements = { quiz_biblique: [], football: [] };
    const quizIds = competitions
      .filter((c) => c.discipline === 'quiz_biblique')
      .map((c) => c.id);
    const footballIds = competitions
      .filter((c) => c.discipline === 'football')
      .map((c) => c.id);
    const parCompetition = (rows) => {
      const groupes = new Map();
      for (const row of rows) {
        if (!groupes.has(row.competition_id)) groupes.set(row.competition_id, []);
        groupes.get(row.competition_id).push(row);
      }
      return groupes;
    };

    const quizParCompetition = new Map();
    if (quizIds.length) {
      const resultats = (await q(
        `WITH meilleures_tentatives AS (
           SELECT DISTINCT ON (t.competition_id, t.membre_id)
             t.competition_id, t.membre_id, m.nom_complet,
             COALESCE(cc.score_corrige, t.score) AS score, t.total, t.soumise_le
           FROM competition_quiz_tentatives t
           LEFT JOIN competition_quiz_contestations cc
             ON cc.tentative_id = t.id AND cc.statut = 'acceptee'
           JOIN membres m ON m.id = t.membre_id
           JOIN competition_inscriptions i
             ON i.competition_id = t.competition_id AND i.membre_id = t.membre_id
            AND i.statut IN ('inscrit','confirme')
           WHERE t.competition_id = ANY($1::uuid[])
             AND t.statut = 'soumise'
             AND t.score IS NOT NULL AND t.total > 0
           ORDER BY t.competition_id, t.membre_id, COALESCE(cc.score_corrige, t.score) DESC, t.soumise_le ASC
         )
         SELECT competition_id, membre_id, nom_complet, score, total, soumise_le
         FROM meilleures_tentatives
         ORDER BY competition_id, score DESC, soumise_le ASC, nom_complet ASC`,
        [quizIds],
      )).rows;
      for (const [competitionId, lignes] of parCompetition(resultats)) {
        quizParCompetition.set(competitionId, calculerClassementQuiz(lignes));
      }
    }

    const footballParCompetition = new Map();
    if (footballIds.length) {
      const equipes = (await q(
        'SELECT competition_id, id, nom FROM competition_football_equipes WHERE competition_id = ANY($1::uuid[])',
        [footballIds],
      )).rows;
      const rencontres = (await q(
        `SELECT competition_id, equipe_domicile_id, equipe_exterieur_id, score_domicile, score_exterieur, statut
         FROM competition_football_matchs WHERE competition_id = ANY($1::uuid[]) AND statut = 'valide'`,
        [footballIds],
      )).rows;
      const equipesParCompetition = parCompetition(equipes);
      const rencontresParCompetition = parCompetition(rencontres);
      for (const competitionId of footballIds) {
        footballParCompetition.set(
          competitionId,
          calculerClassementFootball(
            equipesParCompetition.get(competitionId) ?? [],
            rencontresParCompetition.get(competitionId) ?? [],
          ),
        );
      }
    }

    for (const competition of competitions) {
      if (competition.discipline !== 'quiz_biblique' && competition.discipline !== 'football') continue;
      const classement = competition.discipline === 'football'
        ? footballParCompetition.get(competition.id) ?? []
        : quizParCompetition.get(competition.id) ?? [];
      classements[competition.discipline].push({
        competition_id: competition.id,
        titre: competition.titre,
        saison_id: competition.saison_id,
        saison: competition.saison,
        delegation: competition.delegation,
        date_debut: competition.date_debut,
        date_fin: competition.date_fin,
        classement,
      });
    }
    return {
      saison_id: filtre.saison_id ?? null,
      discipline: filtre.discipline ?? null,
      delegation_id: filtre.delegation_id ?? null,
      evenement_id: filtre.evenement_id ?? null,
      classements,
    };
  });

  // Décisions de qualification : décision humaine explicite, sans seuil ni quota implicite.
  app.get('/competitions/saisons/:id/qualifications', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const saison = (await q('SELECT id FROM competition_saisons WHERE id = $1', [id])).rows[0];
    if (!saison) throw httpError(404, 'Saison introuvable.');
    return (await q(
      `SELECT q.id, q.saison_id, q.competition_id, c.titre AS competition,
         q.discipline, q.cible_type, q.membre_id, m.nom_complet AS membre,
         q.equipe_id, e.nom AS equipe,
         q.decision, q.motif, q.decide_par, q.decide_le
       FROM competition_qualifications q
       JOIN competitions c ON c.id = q.competition_id
       LEFT JOIN membres m ON m.id = q.membre_id
       LEFT JOIN competition_football_equipes e
         ON e.id = q.equipe_id AND e.competition_id = q.competition_id
       WHERE q.saison_id = $1
       ORDER BY q.decide_le DESC, q.id DESC`,
      [id],
    )).rows;
  });

  app.post('/competitions/saisons/:id/qualifications', { preHandler: adminG }, async (req, reply) => {
    const { id: saisonId } = idSchema.parse(req.params);
    const b = z.object({
      competition_id: z.string().uuid(),
      cible_type: z.enum(['membre', 'equipe']),
      membre_id: z.string().uuid().optional(),
      equipe_id: z.string().uuid().optional(),
      decision: z.enum(['qualifie', 'non_qualifie', 'reserve']),
      motif: z.string().trim().min(5).max(2000),
    }).parse(req.body ?? {});
    if (b.cible_type === 'membre' && (!b.membre_id || b.equipe_id)) {
      throw httpError(400, 'Une qualification individuelle exige un membre et aucun identifiant d’équipe.');
    }
    if (b.cible_type === 'equipe' && (!b.equipe_id || b.membre_id)) {
      throw httpError(400, 'Une qualification de football exige une équipe et aucun identifiant de membre.');
    }

    const competition = (await q(
      `SELECT c.id, c.saison_id, c.discipline, c.mode_football, c.statut,
         c.statut_homologation, c.compte_classement_national,
         s.statut AS saison_statut
       FROM competitions c
       JOIN competition_saisons s ON s.id = c.saison_id
       WHERE c.id = $1 AND c.saison_id = $2`,
      [b.competition_id, saisonId],
    )).rows[0];
    if (!competition) throw httpError(404, 'Compétition introuvable dans cette saison.');
    if (competition.saison_statut === 'archivee') {
      throw httpError(409, 'Cette saison est archivée : aucune décision de qualification ne peut être ajoutée.');
    }
    if (
      competition.statut !== 'terminee'
      || competition.statut_homologation !== 'homologuee'
      || !competition.compte_classement_national
    ) {
      throw httpError(409, 'La décision doit s’appuyer sur une compétition terminée et homologuée au classement national.');
    }
    if (!['quiz_biblique', 'football'].includes(competition.discipline)) {
      throw httpError(409, 'Cette discipline ne possède pas de classement national dans ce registre.');
    }
    if (
      (competition.discipline === 'quiz_biblique' && b.cible_type !== 'membre')
      || (competition.discipline === 'football' && b.cible_type !== 'equipe')
    ) {
      throw httpError(400, 'Le type de candidat ne correspond pas à la discipline de la compétition.');
    }
    if (competition.discipline === 'football' && competition.mode_football !== 'competitif') {
      throw httpError(409, 'Une rencontre ou compétition de football récréatif ne peut produire une qualification nationale.');
    }

    if (b.cible_type === 'membre') {
      const participation = (await q(
        `SELECT id FROM competition_quiz_tentatives
         WHERE competition_id = $1 AND membre_id = $2
           AND statut IN ('soumise', 'expiree') AND score IS NOT NULL
         LIMIT 1`,
        [b.competition_id, b.membre_id],
      )).rows[0];
      if (!participation) throw httpError(409, 'Ce membre ne possède aucun résultat de quiz enregistré dans cette compétition.');
    } else {
      const equipe = (await q(
        'SELECT id FROM competition_football_equipes WHERE competition_id = $1 AND id = $2',
        [b.competition_id, b.equipe_id],
      )).rows[0];
      if (!equipe) throw httpError(404, 'Équipe introuvable dans cette compétition.');
      const participation = (await q(
        `SELECT id FROM competition_football_matchs
         WHERE competition_id = $1 AND statut = 'valide'
           AND (equipe_domicile_id = $2 OR equipe_exterieur_id = $2)
         LIMIT 1`,
        [b.competition_id, b.equipe_id],
      )).rows[0];
      if (!participation) throw httpError(409, 'Cette équipe ne possède aucune rencontre validée dans cette compétition.');
    }

    const row = await tx(async (db) => {
      // Verrouille la saison et la compétition dans la même transaction
      // que l'écriture : une archive ou une déshomologation concurrente
      // ne peut pas passer entre le contrôle initial et l'insertion.
      const contexteVerrouille = (await db.query(
        `SELECT s.statut AS saison_statut, c.statut, c.statut_homologation,
           c.compte_classement_national, c.discipline, c.mode_football
         FROM competition_saisons s
         JOIN competitions c ON c.saison_id = s.id
         WHERE s.id = $1 AND c.id = $2
         FOR UPDATE OF s, c`,
        [saisonId, b.competition_id],
      )).rows[0];
      if (!contexteVerrouille) throw httpError(404, 'Compétition introuvable dans cette saison.');
      if (contexteVerrouille.saison_statut === 'archivee') {
        throw httpError(409, 'Cette saison est archivée : aucune décision de qualification ne peut être ajoutée.');
      }
      if (
        contexteVerrouille.statut !== 'terminee'
        || contexteVerrouille.statut_homologation !== 'homologuee'
        || !contexteVerrouille.compte_classement_national
        || contexteVerrouille.discipline !== competition.discipline
        || (contexteVerrouille.discipline === 'football' && contexteVerrouille.mode_football !== 'competitif')
      ) {
        throw httpError(409, 'La compétition a changé d’état : vérifiez à nouveau son homologation avant la décision.');
      }
      const created = (await db.query(
        `INSERT INTO competition_qualifications
         (saison_id, competition_id, discipline, cible_type, membre_id, equipe_id, decision, motif, decide_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         RETURNING id, saison_id, competition_id, discipline, cible_type,
           membre_id, equipe_id, decision, motif, decide_par, decide_le`,
        [
          saisonId, b.competition_id, competition.discipline, b.cible_type,
          b.membre_id ?? null, b.equipe_id ?? null, b.decision, b.motif, req.user.sub,
        ],
      )).rows[0];
      await audit(db, req, 'competition.qualification.' + b.decision, 'competition_qualifications', created.id, {
        saison_id: saisonId,
        competition_id: b.competition_id,
        discipline: competition.discipline,
        cible_type: b.cible_type,
        membre_id: b.membre_id ?? null,
        equipe_id: b.equipe_id ?? null,
        motif: b.motif,
      });
      return created;
    });
    return reply.code(201).send(row);
  });
  // Synthèse administrative des épreuves rattachées au Camp National.
  // Les inscriptions, paiements, badges et présences restent gérés par le module Événements.
  app.get('/competitions/evenements/:id/synthese', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const evenement = (await q(
      'SELECT id, nom, est_kairos FROM evenements WHERE id = $1',
      [id],
    )).rows[0];
    if (!evenement || !evenement.est_kairos) throw httpError(404, 'Camp National introuvable.');
    await exigerNomination(req, 'competitions.lire', { evenementId: id, obligatoire: true });
    const epreuves = (await q(
      `SELECT c.id, c.saison_id, s.statut AS saison_statut,
         c.titre, c.discipline, c.mode_football, c.statut, c.statut_homologation,
         c.date_debut, c.date_fin,
         (SELECT count(*)::int FROM competition_inscriptions i
           WHERE i.competition_id = c.id AND i.statut = 'inscrit') AS participants_competition,
         (SELECT count(*)::int FROM competition_quiz_tentatives t
           WHERE t.competition_id = c.id AND t.statut = 'soumise' AND t.score IS NOT NULL) AS resultats_quiz_soumis,
         (SELECT count(*)::int FROM competition_quiz_tentatives t
           WHERE t.competition_id = c.id AND t.statut = 'en_cours') AS tentatives_quiz_en_cours,
         (SELECT count(*)::int FROM competition_quiz_contestations cc
           WHERE cc.competition_id = c.id AND cc.statut = 'en_attente') AS contestations_quiz_en_attente,
         (SELECT count(*)::int FROM competition_football_matchs m
           WHERE m.competition_id = c.id AND m.statut = 'valide') AS rencontres_validees,
         (SELECT count(*)::int FROM competition_football_matchs m
           WHERE m.competition_id = c.id AND m.statut <> 'valide') AS rencontres_non_resolues,
         (SELECT count(*)::int FROM competition_qualifications q
           WHERE q.competition_id = c.id) AS decisions_qualification
       FROM competitions c
       JOIN competition_saisons s ON s.id = c.saison_id
       WHERE c.evenement_id = $1 AND c.portee = 'activite'
       ORDER BY c.discipline, c.date_debut NULLS LAST, c.cree_le`,
      [id],
    )).rows;
    const synthese = {
      total_epreuves: epreuves.length,
      homologues: epreuves.filter((e) => e.statut_homologation === 'homologuee').length,
      en_attente_homologation: epreuves.filter((e) => e.statut_homologation === 'en_attente').length,
      participants_competition: epreuves.reduce((total, e) => total + Number(e.participants_competition ?? 0), 0),
      resultats_quiz_soumis: epreuves.reduce((total, e) => total + Number(e.resultats_quiz_soumis ?? 0), 0),
      tentatives_quiz_en_cours: epreuves.reduce((total, e) => total + Number(e.tentatives_quiz_en_cours ?? 0), 0),
      contestations_quiz_en_attente: epreuves.reduce((total, e) => total + Number(e.contestations_quiz_en_attente ?? 0), 0),
      rencontres_validees: epreuves.reduce((total, e) => total + Number(e.rencontres_validees ?? 0), 0),
      rencontres_non_resolues: epreuves.reduce((total, e) => total + Number(e.rencontres_non_resolues ?? 0), 0),
      decisions_qualification: epreuves.reduce((total, e) => total + Number(e.decisions_qualification ?? 0), 0),
    };
    return { evenement, synthese, epreuves };
  });

  // Référentiel de délégations : seules les décisions nationales
  // (création, rattachement et nomination) sont administrées ici.
  app.get('/delegations', { preHandler: membreG }, async (req) => (
    (await q(
      `SELECT d.id, d.code, d.nom, d.niveau, d.parent_id, p.nom AS parent_nom,
         EXISTS (
           SELECT 1 FROM competition_delegation_responsables r
           JOIN competition_delegation_membres m
             ON m.delegation_id = r.delegation_id AND m.membre_id = r.membre_id AND m.termine_le IS NULL
           WHERE r.delegation_id = d.id AND r.membre_id = $1
             AND r.permission = 'gerer_competitions' AND r.actif
         ) AS est_responsable
       FROM competition_delegations d
       LEFT JOIN competition_delegations p ON p.id = d.parent_id
       WHERE d.actif ORDER BY d.niveau, d.nom`,
      [req.user.mid ?? null],
    )).rows
  ));

  app.post('/admin/delegations', { preHandler: adminG }, async (req, reply) => {
    const b = z.object({
      code: z.string().trim().min(2).max(40).regex(/^[A-Za-z0-9_-]+$/),
      nom: z.string().trim().min(2).max(160),
      niveau: z.enum(['national', 'regional', 'local']),
      parent_id: z.string().uuid().nullable().optional(),
    }).parse(req.body ?? {});
    let parentNiveau = null;
    if (b.parent_id) {
      const parent = (await q('SELECT id, niveau, actif FROM competition_delegations WHERE id = $1', [b.parent_id])).rows[0];
      if (!parent || !parent.actif) throw httpError(400, 'La délégation parente est introuvable ou inactive.');
      parentNiveau = parent.niveau;
    }
    if (!niveauDelegationParentValide({ niveau: b.niveau, parentId: b.parent_id ?? null, parentNiveau })) {
      throw httpError(400, 'Le parent choisi ne correspond pas au niveau hiérarchique attendu.');
    }
    const row = await tx(async (db) => {
      const created = (await db.query(
        'INSERT INTO competition_delegations (code, nom, niveau, parent_id, cree_par) VALUES ($1,$2,$3,$4,$5) RETURNING id, code, nom, niveau, parent_id, actif',
        [b.code, b.nom, b.niveau, b.parent_id ?? null, req.user.sub],
      )).rows[0];
      await audit(db, req, 'competition.delegation.creee', 'competition_delegations', created.id, { niveau: b.niveau });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.post('/admin/delegations/:id/membres', { preHandler: adminG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({ membre_id: z.string().uuid() }).parse(req.body ?? {});
    const delegation = (await q('SELECT id, actif FROM competition_delegations WHERE id = $1', [id])).rows[0];
    if (!delegation || !delegation.actif) throw httpError(404, 'Délégation introuvable ou inactive.');
    const membre = (await q('SELECT id FROM membres WHERE id = $1', [b.membre_id])).rows[0];
    if (!membre) throw httpError(404, 'Membre introuvable.');
    const row = await tx(async (db) => {
      await db.query('UPDATE competition_delegation_membres SET termine_le = now() WHERE membre_id = $1 AND termine_le IS NULL', [b.membre_id]);
      // Un transfert révoque aussi les anciennes fonctions ; un retour dans une délégation exige une nouvelle nomination.
      await db.query('UPDATE competition_delegation_responsables SET actif = false WHERE membre_id = $1 AND actif', [b.membre_id]);
      const assigned = (await db.query(
        'INSERT INTO competition_delegation_membres (delegation_id, membre_id, affecte_par) VALUES ($1,$2,$3) RETURNING id, delegation_id, membre_id, debute_le',
        [id, b.membre_id, req.user.sub],
      )).rows[0];
      await audit(db, req, 'competition.delegation.membre.affecte', 'competition_delegation_membres', assigned.id, { delegation_id: id, membre_id: b.membre_id });
      return assigned;
    });
    return reply.code(201).send(row);
  });

  app.post('/admin/delegations/:id/responsables', { preHandler: adminG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({
      membre_id: z.string().uuid(),
      permission: z.enum(['gerer_competitions', 'gerer_membres']).default('gerer_competitions'),
    }).parse(req.body ?? {});
    const assigned = (await q(
      'SELECT id FROM competition_delegation_membres WHERE delegation_id = $1 AND membre_id = $2 AND termine_le IS NULL',
      [id, b.membre_id],
    )).rows[0];
    if (!assigned) throw httpError(409, 'Le responsable doit d’abord être rattaché à cette délégation.');
    const row = await tx(async (db) => {
      const created = (await db.query(
        `INSERT INTO competition_delegation_responsables (delegation_id, membre_id, permission, nomme_par)
         VALUES ($1,$2,$3,$4)
         ON CONFLICT (delegation_id, membre_id, permission)
         DO UPDATE SET actif = true, nomme_par = EXCLUDED.nomme_par, nomme_le = now()
         RETURNING id, delegation_id, membre_id, permission, actif, nomme_le`,
        [id, b.membre_id, b.permission, req.user.sub],
      )).rows[0];
      await audit(db, req, 'competition.delegation.responsable.nomme', 'competition_delegation_responsables', created.id, { delegation_id: id, permission: b.permission });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.post('/delegations/:id/competitions', { preHandler: membreG }, async (req, reply) => {
    const { id } = idSchema.parse(req.params);
    if (!req.user.mid) throw httpError(403, 'Un profil membre est requis.');
    const b = z.object({
      saison_id: z.string().uuid(),
      titre: z.string().trim().min(3).max(160),
      description: z.string().max(10000).optional(),
      discipline: z.enum(['quiz_biblique', 'football', 'autre']),
      mode_football: z.enum(['recreatif', 'competitif']).optional().nullable(),
      statut: z.enum(['brouillon', 'ouverte']).default('brouillon'),
      date_debut: z.string().datetime().optional().nullable(),
      date_fin: z.string().datetime().optional().nullable(),
    }).parse(req.body ?? {});
    if (b.discipline !== 'football' && b.mode_football != null) throw httpError(400, 'Le mode football ne peut être défini que pour la discipline football.');
    const modeFootball = b.discipline === 'football' ? (b.mode_football ?? 'competitif') : null;
    if (b.date_debut && b.date_fin && b.date_fin < b.date_debut) throw httpError(400, 'La fin doit être postérieure au début.');
    const delegation = (await q('SELECT id FROM competition_delegations WHERE id = $1 AND actif', [id])).rows[0];
    if (!delegation) throw httpError(404, 'Délégation introuvable.');
    const droit = (await q(
      `SELECT 1 FROM competition_delegation_responsables r
       JOIN competition_delegation_membres m ON m.delegation_id = r.delegation_id AND m.membre_id = r.membre_id AND m.termine_le IS NULL
       WHERE r.delegation_id = $1 AND r.membre_id = $2 AND r.permission = 'gerer_competitions' AND r.actif LIMIT 1`,
      [id, req.user.mid],
    )).rows[0];
    if (!droit) throw httpError(403, 'Vous n’êtes pas responsable des compétitions de cette délégation.');
    const saison = (await q('SELECT id FROM competition_saisons WHERE id = $1 AND statut IN (\'brouillon\',\'ouverte\')', [b.saison_id])).rows[0];
    if (!saison) throw httpError(404, 'Saison introuvable ou clôturée.');
    const row = await tx(async (db) => {
      // Même verrou que l’archivage et la création générale de compétitions.
      const saisonVerrouillee = (await db.query(
        "SELECT id, statut FROM competition_saisons WHERE id = $1 FOR UPDATE",
        [b.saison_id],
      )).rows[0];
      if (!saisonVerrouillee || !['brouillon', 'ouverte'].includes(saisonVerrouillee.statut)) {
        throw httpError(409, 'La saison vient d’être clôturée ou archivée. Aucune compétition ne peut y être créée.');
      }
      const created = (await db.query(
        `INSERT INTO competitions (saison_id, titre, description, discipline, mode_football, portee, delegation_id, date_debut, date_fin, statut, cree_par)
         VALUES ($1,$2,$3,$4,$5,'delegation',$6,$7,$8,$9,$10)
         RETURNING id, saison_id, titre, description, discipline, mode_football, portee, delegation_id, statut, statut_homologation`,
        [b.saison_id, b.titre, b.description ?? '', b.discipline, modeFootball, id, b.date_debut ?? null, b.date_fin ?? null, b.statut, req.user.sub],
      )).rows[0];
      await audit(db, req, 'competition.delegation.creee', 'competitions', created.id, { delegation_id: id, discipline: b.discipline });
      return created;
    });
    return reply.code(201).send(row);
  });

  app.post('/admin/competitions/:id/homologation', { preHandler: adminG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = z.object({ decision: z.enum(['homologuee', 'refusee']), motif: z.string().max(2000).optional() }).parse(req.body ?? {});
    const competition = await contexteCompetition(id);
    exigerSaisonModifiable(competition);
    if (competition.discipline === 'football' && competition.mode_football === 'recreatif') throw httpError(409, 'Le football récréatif ne peut pas être homologué au classement national.');
    if (competition.statut_homologation !== 'en_attente') {
      throw httpError(409, 'Aucune demande d’homologation en attente pour cette compétition.');
    }
    if (b.decision === 'homologuee' && competition.statut !== 'terminee') {
      throw httpError(409, 'Seule une compétition terminée peut être homologuée.');
    }
    return tx(async (c) => {
      await verrouillerCompetitionModifiable(c, id);
      // Verrou optimiste : une seule décision nationale peut traiter la demande en attente.
      const updated = (await c.query(
        `UPDATE competitions SET statut_homologation = $2,
           compte_classement_national = ($2 = 'homologuee' AND statut = 'terminee'),
           modifie_le = now() WHERE id = $1 AND statut_homologation = 'en_attente'
         RETURNING id, statut, statut_homologation, compte_classement_national`,
        [id, b.decision],
      )).rows[0];
      if (!updated) throw httpError(409, 'La demande d’homologation a déjà été traitée.');
      await c.query(
        'INSERT INTO competition_homologations (competition_id, decision, motif, decide_par) VALUES ($1,$2,$3,$4)',
        [id, b.decision, b.motif ?? null, req.user.sub],
      );
      await audit(c, req, 'competition.homologation.' + b.decision, 'competitions', id, { motif: b.motif ?? null });
      return updated;
    });
  });
}

