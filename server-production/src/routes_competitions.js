import { creerAidesRoutesCompetition } from './competition_route_helpers.js';
import { registerCompetitionCoreRoutes } from './routes_competitions_core.js';
import { registerCompetitionQuizRoutes } from './routes_competitions_quiz.js';
import { registerCompetitionMatchRoutes } from './routes_competitions_matchs.js';


/**
 * Routes API initiales de Jeux & Compétitions.
 * Les permissions et périmètres sont évalués par les nominations serveur.
 * L'homologation nationale reste réservée à l'administrateur général.
 * Football retiré le 11 déc. 2026, décision Jeux bibliques :
 * ses routes ne sont plus enregistrées et la discipline
 * football est refusée à la création. Les anciennes données
 * football restent lisibles par les routes du noyau.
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
    discipline: z.enum(['quiz_biblique', 'autre']),
    mode_football: z.enum(['recreatif', 'competitif']).optional().nullable(),
    statut: z.enum(['brouillon', 'ouverte']).default('brouillon'),
    portee: z.enum(['structure', 'etablissement', 'activite']).default('structure'),
    etablissement_id: z.string().uuid().optional().nullable(),
    evenement_id: z.string().uuid().optional().nullable(),
    date_debut: z.string().datetime().optional().nullable(),
    date_fin: z.string().datetime().optional().nullable(),
  });

  const {
    contexteCompetition,
    exigerSaisonModifiable,
    verrouillerCompetitionModifiable,
    exigerPerimetre,
  } = creerAidesRoutesCompetition({ q, httpError, exigerNomination });
  const context = {
    z, q, tx, membreG, adminG, httpError, audit, exigerNomination,
    idSchema, saisonSchema, competitionSchema,
    contexteCompetition,
    exigerSaisonModifiable,
    verrouillerCompetitionModifiable,
    exigerPerimetre,
  };

  // Enregistrement explicite du noyau, du quiz et des matchs.
  // Football non enregistré depuis le 11 déc. 2026.
  registerCompetitionCoreRoutes(app, context);
  registerCompetitionQuizRoutes(app, context);
  registerCompetitionMatchRoutes(app, context);
}
