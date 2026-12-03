import { niveauDelegationParentValide } from './competitions.js';
import { validerQuestionQuiz, corrigerReponsesQuiz } from './quiz_competitions.js';
import { validerEquipeFootball, validerCompositionFootball, validerRencontreFootball, calculerClassementFootball } from './football_competitions.js';
import { validerScoreMatch } from './competitions.js';
import { calculerClassementQuiz } from './classements_nationaux.js';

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
    mode_football: z.enum(['recreatif', 'competitif']).optional().nullable(),
    statut: z.enum(['brouillon', 'ouverte']).default('brouillon'),
    portee: z.enum(['structure', 'etablissement', 'activite']).default('structure'),
    etablissement_id: z.string().uuid().optional().nullable(),
    evenement_id: z.string().uuid().optional().nullable(),
    date_debut: z.string().datetime().optional().nullable(),
    date_fin: z.string().datetime().optional().nullable(),
  });

  async function contexteCompetition(id) {
    const row = (await q(
      `SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id,
         c.discipline, c.mode_football, c.statut, c.statut_homologation, c.quiz_duree_minutes,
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
    const params = [];
    const where = ["c.statut IN ('ouverte','en_cours','terminee')"];
    if (filtre.saison_id) { params.push(filtre.saison_id); where.push(`c.saison_id = $${params.length}`); }
    if (filtre.discipline) { params.push(filtre.discipline); where.push(`c.discipline = $${params.length}`); }
    if (filtre.statut) { params.push(filtre.statut); where.push(`c.statut = $${params.length}`); }
    if (filtre.delegation_id) { params.push(filtre.delegation_id); where.push(`c.delegation_id = $${params.length}`); }
    if (filtre.evenement_id) { params.push(filtre.evenement_id); where.push(`c.evenement_id = $${params.length}`); }
    return (await q(
      `SELECT c.id, c.saison_id, s.nom AS saison, s.statut AS saison_statut, c.titre, c.description, c.discipline, c.mode_football, c.portee, c.etablissement_id, c.evenement_id, e.nom AS evenement_nom, c.delegation_id, d.nom AS delegation, c.statut, c.statut_homologation, c.compte_classement_national, c.date_debut, c.date_fin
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



  // Vue privée du gestionnaire : les réponses correctes ne sont jamais renvoyées aux participants.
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
      "c.discipline IN ('quiz_biblique','football')",
      "(c.discipline <> 'football' OR c.mode_football = 'competitif')",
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

    const equipesParCompetition = new Map();
    const matchsParCompetition = new Map();
    if (footballIds.length) {
      const equipes = (await q(
        'SELECT competition_id, id, nom FROM competition_football_equipes WHERE competition_id = ANY($1::uuid[])',
        [footballIds],
      )).rows;
      const matchs = (await q(
        `SELECT competition_id, equipe_domicile_id, equipe_exterieur_id,
           score_domicile, score_exterieur, statut
         FROM competition_football_matchs
         WHERE competition_id = ANY($1::uuid[]) AND statut = 'valide'`,
        [footballIds],
      )).rows;
      for (const [competitionId, lignes] of parCompetition(equipes)) {
        equipesParCompetition.set(competitionId, lignes);
      }
      for (const [competitionId, lignes] of parCompetition(matchs)) {
        matchsParCompetition.set(competitionId, lignes);
      }
    }

    for (const competition of competitions) {
      const classement = competition.discipline === 'quiz_biblique'
        ? quizParCompetition.get(competition.id) ?? []
        : calculerClassementFootball(
          equipesParCompetition.get(competition.id) ?? [],
          matchsParCompetition.get(competition.id) ?? [],
        );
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
