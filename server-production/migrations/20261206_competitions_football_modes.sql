-- Distinction football récréatif / compétitif.
-- Les compétitions football déjà présentes restent compétitives pour préserver leur historique.
BEGIN;

ALTER TABLE competitions
  ADD COLUMN IF NOT EXISTS mode_football text;

UPDATE competitions
SET mode_football = 'competitif'
WHERE discipline = 'football' AND mode_football IS NULL;

ALTER TABLE competitions
  DROP CONSTRAINT IF EXISTS ck_competitions_mode_football;

ALTER TABLE competitions
  ADD CONSTRAINT ck_competitions_mode_football
  CHECK (
    (discipline = 'football' AND mode_football IS NOT NULL AND mode_football IN ('recreatif', 'competitif'))
    OR (discipline <> 'football' AND mode_football IS NULL)
  );

ALTER TABLE competitions
  DROP CONSTRAINT IF EXISTS ck_competitions_football_recreatif_non_homologable;

-- Lot 3 : la contrainte d'origine exigeait aussi compte_classement_national = false,
-- colonne du lot classements, absente ici. Le football récréatif reste non homologable ;
-- le lot classements réétendra cette contrainte quand il ajoutera la colonne.
ALTER TABLE competitions
  ADD CONSTRAINT ck_competitions_football_recreatif_non_homologable
  CHECK (
    mode_football <> 'recreatif'
    OR statut_homologation IN ('non_soumise', 'refusee')
  );

CREATE INDEX IF NOT EXISTS ix_competitions_football_mode
  ON competitions (mode_football, saison_id)
  WHERE discipline = 'football';

COMMIT;
