-- Révision et contestation des résultats du quiz.
-- Les réponses soumises sont conservées pour permettre une vérification traçable.
BEGIN;

CREATE TABLE IF NOT EXISTS competition_quiz_tentatives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  commence_le timestamptz NOT NULL DEFAULT now(),
  expire_le timestamptz NOT NULL,
  soumise_le timestamptz,
  statut text NOT NULL DEFAULT 'en_cours' CHECK (statut IN ('en_cours','soumise','expiree')),
  score integer,
  total integer,
  details jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(details) = 'array'),
  cree_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_competition_quiz_tentative_dates CHECK (expire_le > commence_le),
  CONSTRAINT ck_competition_quiz_tentative_resultat CHECK (
    (statut = 'en_cours' AND soumise_le IS NULL AND score IS NULL AND total IS NULL)
    OR (statut IN ('soumise','expiree') AND soumise_le IS NOT NULL)
  )
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_quiz_tentative_active
  ON competition_quiz_tentatives (competition_id, membre_id) WHERE statut = 'en_cours';

ALTER TABLE competition_quiz_tentatives
  ADD COLUMN IF NOT EXISTS reponses jsonb NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE competition_quiz_tentatives
  DROP CONSTRAINT IF EXISTS ck_competition_quiz_tentative_reponses;

ALTER TABLE competition_quiz_tentatives
  ADD CONSTRAINT ck_competition_quiz_tentative_reponses
  CHECK (jsonb_typeof(reponses) = 'object');

CREATE TABLE IF NOT EXISTS competition_quiz_contestations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  tentative_id uuid NOT NULL UNIQUE REFERENCES competition_quiz_tentatives(id) ON DELETE RESTRICT,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  motif text NOT NULL CHECK (length(trim(motif)) BETWEEN 5 AND 2000),
  statut text NOT NULL DEFAULT 'en_attente'
    CHECK (statut IN ('en_attente', 'acceptee', 'refusee')),
  motif_decision text,
  score_corrige integer,
  decide_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  decide_le timestamptz,
  cree_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_competition_quiz_contestation_decision CHECK (
    (statut = 'en_attente' AND decide_le IS NULL AND score_corrige IS NULL)
    OR (statut = 'refusee' AND decide_le IS NOT NULL AND score_corrige IS NULL)
    OR (statut = 'acceptee' AND decide_le IS NOT NULL AND score_corrige IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS ix_competition_quiz_contestations_file
  ON competition_quiz_contestations (competition_id, statut, cree_le DESC);

COMMIT;
