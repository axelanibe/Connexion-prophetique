// Routes des notes personnelles sur les versets, lot 5,
// 11 déc. 2026, maquette validée. Garde membreG sur toutes
// les routes, aucune route publique ni administrateur.
// Chaque requête est bornée par membre_id = req.user.mid :
// la note d'un autre membre répond 404, comme si elle
// n'existait pas, sans révéler son existence. Écritures
// auditées avec la référence seule, jamais le texte.
import {
  COLONNES_NOTE_BIBLE,
  LIMITE_LISTE_NOTES_BIBLE,
  detailsAuditNoteBible,
  formaterNoteBible,
  schemaModificationNoteBible,
  schemaNoteBible,
} from './notes_bible.js';

export function registerNotesBibleRoutes(app, { z, q, tx, membreG, httpError, audit }) {
  const idSchema = z.object({ id: z.string().uuid() });

  // Un administrateur sans profil membre n'a pas de notes :
  // refus clair plutôt qu'une requête sans membre.
  const membreId = (req) => {
    const mid = req.user?.mid;
    if (!mid) throw httpError(403, 'Un profil membre est requis pour les notes.');
    return mid;
  };

  // Mes notes, plus récentes d'abord. Filtres facultatifs :
  // langue (fr ou en) et recherche dans le texte de la note.
  app.get('/moi/notes-bible', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const langue = req.query?.langue;
    if (langue != null && langue !== '' && !['fr', 'en'].includes(langue)) {
      throw httpError(400, 'Langue invalide.');
    }
    const recherche = typeof req.query?.recherche === 'string'
      ? req.query.recherche.trim().slice(0, 200)
      : '';
    const motif = recherche
      ? `%${recherche.replace(/[\\%_]/g, (c) => `\\${c}`)}%`
      : null;
    const rows = (await q(
      `SELECT ${COLONNES_NOTE_BIBLE} FROM bible_notes
       WHERE membre_id = $1
         AND ($2::text IS NULL OR langue = $2)
         AND ($3::text IS NULL OR texte ILIKE $3 ESCAPE '\\')
       ORDER BY modifie_le DESC
       LIMIT ${LIMITE_LISTE_NOTES_BIBLE}`,
      [mid, langue || null, motif],
    )).rows;
    return { notes: rows.map(formaterNoteBible) };
  });

  // Créer la note d'un verset, ou remplacer la mienne si
  // elle existe déjà pour ce verset et cette langue.
  app.post('/moi/notes-bible', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = schemaNoteBible.parse(req.body ?? {});
    const { row, creee } = await tx(async (c) => {
      const existante = (await c.query(
        'SELECT id FROM bible_notes WHERE membre_id = $1 AND livre = $2 AND chapitre = $3 AND verset = $4 AND langue = $5',
        [mid, b.livre, b.chapitre, b.verset, b.langue],
      )).rows[0];
      const r = (await c.query(
        `INSERT INTO bible_notes (membre_id, livre, chapitre, verset, langue, texte)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (membre_id, livre, chapitre, verset, langue)
         DO UPDATE SET texte = EXCLUDED.texte, modifie_le = now()
         RETURNING ${COLONNES_NOTE_BIBLE}`,
        [mid, b.livre, b.chapitre, b.verset, b.langue, b.texte],
      )).rows[0];
      await audit(c, req, existante ? 'bible_note.modifiee' : 'bible_note.creee',
        'bible_notes', r.id, detailsAuditNoteBible(r));
      return { row: r, creee: !existante };
    });
    return reply.code(creee ? 201 : 200).send(formaterNoteBible(row));
  });

  // Modifier le texte de ma note. La note d'un autre membre
  // répond 404, jamais 403, pour ne rien révéler.
  app.put('/moi/notes-bible/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = schemaModificationNoteBible.parse(req.body ?? {});
    const row = await tx(async (c) => {
      const r = (await c.query(
        `UPDATE bible_notes SET texte = $1, modifie_le = now()
         WHERE id = $2 AND membre_id = $3
         RETURNING ${COLONNES_NOTE_BIBLE}`,
        [b.texte, id, mid],
      )).rows[0];
      if (!r) throw httpError(404, 'Note introuvable.');
      await audit(c, req, 'bible_note.modifiee', 'bible_notes', r.id,
        detailsAuditNoteBible(r));
      return r;
    });
    return formaterNoteBible(row);
  });

  // Supprimer ma note, définitivement. Même 404 pour la
  // note d'un autre membre ou une note déjà supprimée.
  app.delete('/moi/notes-bible/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    await tx(async (c) => {
      const r = (await c.query(
        `DELETE FROM bible_notes WHERE id = $1 AND membre_id = $2
         RETURNING ${COLONNES_NOTE_BIBLE}`,
        [id, mid],
      )).rows[0];
      if (!r) throw httpError(404, 'Note introuvable.');
      await audit(c, req, 'bible_note.supprimee', 'bible_notes', r.id,
        detailsAuditNoteBible(r));
    });
    return { ok: true };
  });
}
