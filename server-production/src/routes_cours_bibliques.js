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
  COLONNES_PROGRESSION_COURS,
  detailsAuditCours,
  formaterProgressionCours,
  leconCoursDebloquee,
  schemaProgressionCours,
} from './cours_bibliques.js';

export function registerCoursBibliquesRoutes(
  app,
  { q, tx, membreG, httpError, audit },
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
}
