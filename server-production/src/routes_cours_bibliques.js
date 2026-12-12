// Routes de la progression des cours bibliques, lot 5,
// 11 déc. 2026 nuit, maquette validée. Garde membreG sur
// toutes les routes, aucune route publique ni
// administrateur. Chaque requête est bornée par
// membre_id = req.user.mid : un membre ne voit et ne
// valide que sa propre progression, le corps ne porte
// jamais d'identifiant de membre, schéma strict. Le
// serveur revérifie le score et l'ordre des leçons avant
// d'écrire. Écritures auditées, leçon et score seulement.
import {
  CATALOGUE_VALIDATION_COURS,
  COLONNES_PROGRESSION_COURS,
  detailsAuditCours,
  formaterProgressionCours,
  leconCoursDebloquee,
  positionLeconCours,
  schemaProgressionCours,
  schemaValidationCours,
  transitionCoursAutorisee,
} from './cours_bibliques.js';

export function registerCoursBibliquesRoutes(
  app,
  { q, tx, membreG, adminG, httpError, audit },
) {
  // Un administrateur sans profil membre n'a pas de
  // progression : refus clair plutôt qu'une requête sans
  // membre.
  const membreId = (req) => {
    const mid = req.user?.mid;
    if (!mid) {
      throw httpError(403, 'Un profil membre est requis pour les cours.');
    }
    return mid;
  };

  // Ma progression : mes leçons validées seulement.
  app.get('/moi/cours-bibliques', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const rows = (
      await q(
        `SELECT ${COLONNES_PROGRESSION_COURS}
         FROM cours_bibliques_progression
         WHERE membre_id = $1
         ORDER BY termine_le ASC`,
        [mid],
      )
    ).rows;
    return { progression: rows.map(formaterProgressionCours) };
  });

  // Valider une leçon après son quiz. Score et déblocage
  // revérifiés ici : une leçon verrouillée répond 409, un
  // score insuffisant est refusé par le schéma strict.
  // Revalider une leçon déjà terminée garde le meilleur
  // score, sans doublon.
  app.post(
    '/moi/cours-bibliques/progression',
    { preHandler: membreG },
    async (req, reply) => {
      const mid = membreId(req);
      const b = schemaProgressionCours.parse(req.body ?? {});
      const { row, creee } = await tx(async (c) => {
        const terminees = (
          await c.query(
            'SELECT lecon_id FROM cours_bibliques_progression WHERE membre_id = $1',
            [mid],
          )
        ).rows.map((r) => r.lecon_id);
        const theme = positionLeconCours(b.lecon_id)?.theme;
        const validation = (await c.query(
          'SELECT etat FROM cours_validation WHERE cours_id = $1', [theme],
        )).rows[0];
        if (validation?.etat !== 'publie') {
          throw httpError(409, 'Ce cours n’est pas encore publié par le Bureau.');
        }
        if (!leconCoursDebloquee(b.lecon_id, terminees)) {
          throw httpError(
            409,
            'Leçon verrouillée, termine la leçon précédente du thème.',
          );
        }
        const r = (
          await c.query(
            `INSERT INTO cours_bibliques_progression
               (membre_id, lecon_id, bonnes_reponses)
             VALUES ($1, $2, $3)
             ON CONFLICT (membre_id, lecon_id)
             DO UPDATE SET
               bonnes_reponses = GREATEST(
                 cours_bibliques_progression.bonnes_reponses,
                 EXCLUDED.bonnes_reponses),
               termine_le = now()
             RETURNING ${COLONNES_PROGRESSION_COURS}`,
            [mid, b.lecon_id, b.bonnes_reponses],
          )
        ).rows[0];
        const creee = !terminees.includes(b.lecon_id);
        await audit(
          c,
          req,
          'cours_biblique.lecon_validee',
          'cours_bibliques_progression',
          r.id,
          detailsAuditCours(r),
        );
        return { row: r, creee };
      });
      return reply.code(creee ? 201 : 200).send(formaterProgressionCours(row));
    },
  );
  const catalogueAvecEtat = async (publiesSeulement) => {
    const rows = (await q(
      'SELECT cours_id, etat, points, remarques, lien_externe, maj_le FROM cours_validation',
    )).rows;
    const parId = new Map(rows.map((r) => [r.cours_id, r]));
    return CATALOGUE_VALIDATION_COURS.map((cours) => {
      const row = parId.get(cours.id);
      return {
        ...cours,
        lien: row?.lien_externe ?? cours.lien,
        etat: row?.etat ?? 'brouillon',
        points: row?.points ?? [false, false, false, false, false, false],
        remarques: row?.remarques ?? '',
        maj_le: row?.maj_le ?? null,
      };
    }).filter((c) => !publiesSeulement || c.etat === 'publie');
  };

  app.get('/cours-bibliques/catalogue', { preHandler: membreG }, async (req) => {
    membreId(req);
    return { cours: await catalogueAvecEtat(true) };
  });

  app.get('/admin/cours-validation', { preHandler: adminG }, async () => ({
    cours: await catalogueAvecEtat(false),
  }));

  app.put('/admin/cours-validation/:id', { preHandler: adminG }, async (req) => {
    const cours = CATALOGUE_VALIDATION_COURS.find((c) => c.id === req.params.id);
    if (!cours) throw httpError(404, 'Cours introuvable.');
    const b = schemaValidationCours.parse(req.body ?? {});
    const row = await tx(async (c) => {
      const actuel = (await c.query(
        `INSERT INTO cours_validation (cours_id, lien_externe)
         VALUES ($1, $2)
         ON CONFLICT (cours_id) DO UPDATE SET cours_id = EXCLUDED.cours_id
         RETURNING *`,
        [cours.id, cours.lien],
      )).rows[0];
      const etat = b.etat ?? actuel.etat;
      const points = b.points ?? actuel.points;
      const lien = b.lien_externe === undefined
        ? (actuel.lien_externe ?? cours.lien)
        : b.lien_externe;
      if (!transitionCoursAutorisee(actuel.etat, etat)) {
        throw httpError(409, 'Transition de validation non autorisée.');
      }
      if (etat === 'valide' && !(Array.isArray(points) && points.length === 6 && points.every(Boolean))) {
        throw httpError(409, 'Les six points doivent être cochés avant validation.');
      }
      if (etat === 'publie') {
        if (!(Array.isArray(points) && points.every(Boolean))) {
          throw httpError(409, 'Les six points doivent rester cochés pour publier.');
        }
        if (cours.type === 'externe' && !lien) {
          throw httpError(409, 'Lien externe exact à confirmer par le Bureau avant publication.');
        }
      }
      const maj = (await c.query(
        `UPDATE cours_validation
         SET etat = $2, points = $3::jsonb, remarques = $4,
             lien_externe = $5, maj_par = $6, maj_le = now()
         WHERE cours_id = $1 RETURNING *`,
        [cours.id, etat, JSON.stringify(points), b.remarques ?? actuel.remarques,
         lien, req.user?.mid ?? null],
      )).rows[0];
      await audit(c, req, 'cours_validation.maj', 'cours_validation', null,
        { cours_id: cours.id, etat });
      return maj;
    });
    return { ...cours, lien: row.lien_externe ?? cours.lien, etat: row.etat,
      points: row.points, remarques: row.remarques, maj_le: row.maj_le };
  });
}
