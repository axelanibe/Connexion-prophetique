-- Registre des décisions administratives de qualification nationale.
-- Aucune règle sportive, aucun quota ni départage n'est automatisé ici.
BEGIN;

-- Références composites : une décision ne peut pointer vers une compétition d'une autre saison
-- ni vers une équipe issue d'une autre compétition.
CREATE UNIQUE INDEX IF NOT EXISTS ux_competitions_saison_id_id
  ON competitions (saison_id, id);

CREATE TABLE IF NOT EXISTS competition_qualifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  saison_id uuid NOT NULL REFERENCES competition_saisons(id) ON DELETE RESTRICT,
  competition_id uuid NOT NULL,
  discipline text NOT NULL CHECK (discipline IN ('quiz_biblique', 'football')),
  cible_type text NOT NULL CHECK (cible_type IN ('membre', 'equipe')),
  membre_id uuid REFERENCES membres(id) ON DELETE RESTRICT,
  equipe_id uuid,
  decision text NOT NULL CHECK (decision IN ('qualifie', 'non_qualifie', 'reserve')),
  motif text NOT NULL CHECK (length(trim(motif)) BETWEEN 5 AND 2000),
  decide_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  decide_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT fk_competition_qualification_saison_competition
    FOREIGN KEY (saison_id, competition_id)
    REFERENCES competitions (saison_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_qualification_equipe_competition
    FOREIGN KEY (competition_id, equipe_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT ck_competition_qualification_cible CHECK (
    (cible_type = 'membre' AND membre_id IS NOT NULL AND equipe_id IS NULL)
    OR (cible_type = 'equipe' AND equipe_id IS NOT NULL AND membre_id IS NULL)
  )
);

CREATE INDEX IF NOT EXISTS ix_competition_qualifications_saison
  ON competition_qualifications (saison_id, discipline, decide_le DESC);
CREATE INDEX IF NOT EXISTS ix_competition_qualifications_competition
  ON competition_qualifications (competition_id, decide_le DESC);

COMMIT;
