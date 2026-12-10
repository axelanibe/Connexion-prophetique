// Routes dictionnaire et personnages bibliques, 9 déc. 2026,
// maquette validée. Lecture membre, garde membreG. Écriture
// structure, garde contenuG, audit. Publication immédiate :
// une entrée enregistrée est visible chez les membres à leur
// prochaine synchronisation, pas d'état En attente. Aucune
// écriture en base lors d'une lecture.
import {
  COLONNES_MOT,
  COLONNES_PERSONNAGE,
  schemaMotDictionnaire,
  schemaPersonnageBiblique,
} from './dictionnaire.js';

export function registerDictionnaireRoutes(app, { z, q, pool, membreG, contenuG, httpError, audit }) {
  const idSchema = z.object({ id: z.string().uuid() });

  const depuisValide = (valeur) => {
    if (valeur == null || valeur === '') return null;
    const date = new Date(valeur);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  };

  const vers409Mot = (e) => {
    if (e?.code === '23505') throw httpError(409, 'Ce mot existe déjà.');
    throw e;
  };
  const vers409Personnage = (e) => {
    if (e?.code === '23505') throw httpError(409, 'Ce personnage existe déjà.');
    throw e;
  };

  // ── Lecture membre ────────────────────────────────────────
  app.get('/dictionnaire', { preHandler: membreG }, async (req) => {
    const depuis = depuisValide(req.query?.depuis);
    return (
      await q(
        `SELECT ${COLONNES_MOT} FROM dictionnaire_mots WHERE ($1::timestamptz IS NULL OR cree_le > $1 OR modifie_le > $1) ORDER BY mot, strong`,
        [depuis],
      )
    ).rows;
  });

  app.get('/dictionnaire/:id', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q(`SELECT ${COLONNES_MOT} FROM dictionnaire_mots WHERE id = $1`, [id])).rows[0];
    if (!row) throw httpError(404, 'Mot introuvable.');
    return row;
  });

  app.get('/personnages-bibliques', { preHandler: membreG }, async (req) => {
    const depuis = depuisValide(req.query?.depuis);
    return (
      await q(
        `SELECT ${COLONNES_PERSONNAGE} FROM personnages_bibliques WHERE ($1::timestamptz IS NULL OR cree_le > $1 OR modifie_le > $1) ORDER BY nom`,
        [depuis],
      )
    ).rows;
  });

  app.get('/personnages-bibliques/:id', { preHandler: membreG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q(`SELECT ${COLONNES_PERSONNAGE} FROM personnages_bibliques WHERE id = $1`, [id])).rows[0];
    if (!row) throw httpError(404, 'Personnage introuvable.');
    return row;
  });

  // ── Écriture structure ────────────────────────────────────
  app.post('/admin/dictionnaire', { preHandler: contenuG }, async (req, reply) => {
    const b = schemaMotDictionnaire.parse(req.body ?? {});
    let row;
    try {
      row = (
        await q(
          `INSERT INTO dictionnaire_mots (mot, langue_origine, translitteration, ecriture_originale, definition, reference, strong, livre, source, cree_par)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'serveur',$9) RETURNING ${COLONNES_MOT}`,
          [b.mot, b.langue_origine, b.translitteration, b.ecriture_originale, b.definition, b.reference, b.strong, b.livre, req.user.sub],
        )
      ).rows[0];
    } catch (e) {
      vers409Mot(e);
    }
    await audit(pool, req, 'dictionnaire.mot.publie', 'dictionnaire_mots', row.id, { mot: row.mot, strong: row.strong });
    return reply.code(201).send(row);
  });

  app.put('/admin/dictionnaire/:id', { preHandler: contenuG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = schemaMotDictionnaire.parse(req.body ?? {});
    let row;
    try {
      row = (
        await q(
          `UPDATE dictionnaire_mots SET mot = $2, langue_origine = $3, translitteration = $4, ecriture_originale = $5, definition = $6, reference = $7, strong = $8, livre = $9, modifie_le = now() WHERE id = $1 RETURNING ${COLONNES_MOT}`,
          [id, b.mot, b.langue_origine, b.translitteration, b.ecriture_originale, b.definition, b.reference, b.strong, b.livre],
        )
      ).rows[0];
    } catch (e) {
      vers409Mot(e);
    }
    if (!row) throw httpError(404, 'Mot introuvable.');
    await audit(pool, req, 'dictionnaire.mot.modifie', 'dictionnaire_mots', row.id, { mot: row.mot, strong: row.strong });
    return row;
  });

  app.delete('/admin/dictionnaire/:id', { preHandler: contenuG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q('SELECT id, mot FROM dictionnaire_mots WHERE id = $1', [id])).rows[0];
    if (!row) throw httpError(404, 'Mot introuvable.');
    await q('DELETE FROM dictionnaire_mots WHERE id = $1', [id]);
    await audit(pool, req, 'dictionnaire.mot.supprime', 'dictionnaire_mots', id, { mot: row.mot });
    return { ok: true };
  });

  app.post('/admin/personnages-bibliques', { preHandler: contenuG }, async (req, reply) => {
    const b = schemaPersonnageBiblique.parse(req.body ?? {});
    let row;
    try {
      row = (
        await q(
          `INSERT INTO personnages_bibliques (nom, periode, livre_principal, resume, lecon, detail, reference, ancien_testament, femme, source, cree_par)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'serveur',$10) RETURNING ${COLONNES_PERSONNAGE}`,
          [b.nom, b.periode, b.livre_principal, b.resume, b.lecon, JSON.stringify(b.detail ?? {}), b.reference, b.ancien_testament, b.femme, req.user.sub],
        )
      ).rows[0];
    } catch (e) {
      vers409Personnage(e);
    }
    await audit(pool, req, 'dictionnaire.personnage.publie', 'personnages_bibliques', row.id, { nom: row.nom });
    return reply.code(201).send(row);
  });

  app.put('/admin/personnages-bibliques/:id', { preHandler: contenuG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const b = schemaPersonnageBiblique.parse(req.body ?? {});
    let row;
    try {
      row = (
        await q(
          `UPDATE personnages_bibliques SET nom = $2, periode = $3, livre_principal = $4, resume = $5, lecon = $6, detail = $7, reference = $8, ancien_testament = $9, femme = $10, modifie_le = now() WHERE id = $1 RETURNING ${COLONNES_PERSONNAGE}`,
          [id, b.nom, b.periode, b.livre_principal, b.resume, b.lecon, JSON.stringify(b.detail ?? {}), b.reference, b.ancien_testament, b.femme],
        )
      ).rows[0];
    } catch (e) {
      vers409Personnage(e);
    }
    if (!row) throw httpError(404, 'Personnage introuvable.');
    await audit(pool, req, 'dictionnaire.personnage.modifie', 'personnages_bibliques', row.id, { nom: row.nom });
    return row;
  });

  app.delete('/admin/personnages-bibliques/:id', { preHandler: contenuG }, async (req) => {
    const { id } = idSchema.parse(req.params);
    const row = (await q('SELECT id, nom FROM personnages_bibliques WHERE id = $1', [id])).rows[0];
    if (!row) throw httpError(404, 'Personnage introuvable.');
    await q('DELETE FROM personnages_bibliques WHERE id = $1', [id]);
    await audit(pool, req, 'dictionnaire.personnage.supprime', 'personnages_bibliques', id, { nom: row.nom });
    return { ok: true };
  });
}
