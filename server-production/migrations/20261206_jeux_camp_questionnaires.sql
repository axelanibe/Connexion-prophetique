-- Questionnaires du camp et de la retraite, ajoutés par la structure.
-- Choix parmi les questionnaires réels : quiz d'un personnage de la
-- banque locale, ou quiz d'une compétition. Le membre les voit dans
-- Suggéré pendant le camp ou la retraite. Aucun thème ni questionnaire
-- inventé : la référence est un nom de personnage ou un identifiant
-- de compétition, vérifiés côté application et côté serveur.
BEGIN;

CREATE TABLE IF NOT EXISTS camp_questionnaires (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evenement_id uuid NOT NULL REFERENCES evenements(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('personnage','competition')),
  reference text NOT NULL CHECK (length(trim(reference)) BETWEEN 1 AND 120),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (evenement_id, type, reference)
);

CREATE INDEX IF NOT EXISTS ix_camp_questionnaires_evenement
  ON camp_questionnaires (evenement_id, cree_le);

COMMIT;
