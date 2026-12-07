-- Matchs entre membres, format « Qui veut gagner des millions » adapté.
-- Un membre défie un autre membre, le défié accepte, puis les deux
-- jouent les mêmes 10 questions de la banque locale (indices 0 à 79,
-- même ordre en français et en anglais). Pas d'argent, points et
-- classement seulement. Le gagnant est celui qui monte le plus haut
-- sur l'échelle de 10 niveaux, puis le meilleur score en cas d'égalité.
-- Un match n'est jamais supprimé, un refus reste dans l'historique.
BEGIN;

CREATE TABLE IF NOT EXISTS competition_matchs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  defiant_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  defie_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  statut text NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente','accepte','en_cours','termine','refuse')),
  langue text NOT NULL DEFAULT 'fr' CHECK (langue IN ('fr','en')),
  questions jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(questions) = 'array'),
  niveau_defiant integer,
  score_defiant integer,
  joue_defiant_le timestamptz,
  niveau_defie integer,
  score_defie integer,
  joue_defie_le timestamptz,
  gagnant_id uuid REFERENCES membres(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  accepte_le timestamptz,
  termine_le timestamptz,
  CONSTRAINT ck_competition_match_joueurs_distincts CHECK (defiant_id <> defie_id),
  CONSTRAINT ck_competition_match_questions CHECK (jsonb_array_length(questions) = 10),
  CONSTRAINT ck_competition_match_gagnant CHECK (gagnant_id IS NULL OR gagnant_id IN (defiant_id, defie_id)),
  CONSTRAINT ck_competition_match_resultat_defiant CHECK (
    (niveau_defiant IS NULL AND score_defiant IS NULL AND joue_defiant_le IS NULL)
    OR (niveau_defiant IS NOT NULL AND score_defiant IS NOT NULL AND joue_defiant_le IS NOT NULL
        AND niveau_defiant BETWEEN 0 AND 10 AND score_defiant BETWEEN 0 AND 10)
  ),
  CONSTRAINT ck_competition_match_resultat_defie CHECK (
    (niveau_defie IS NULL AND score_defie IS NULL AND joue_defie_le IS NULL)
    OR (niveau_defie IS NOT NULL AND score_defie IS NOT NULL AND joue_defie_le IS NOT NULL
        AND niveau_defie BETWEEN 0 AND 10 AND score_defie BETWEEN 0 AND 10)
  )
);

-- Une seule rencontre active entre deux membres, dans les deux sens.
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_match_actif
  ON competition_matchs (LEAST(defiant_id, defie_id), GREATEST(defiant_id, defie_id))
  WHERE statut IN ('en_attente','accepte','en_cours');

CREATE INDEX IF NOT EXISTS ix_competition_matchs_defiant
  ON competition_matchs (defiant_id, cree_le DESC);
CREATE INDEX IF NOT EXISTS ix_competition_matchs_defie
  ON competition_matchs (defie_id, cree_le DESC);

COMMIT;
