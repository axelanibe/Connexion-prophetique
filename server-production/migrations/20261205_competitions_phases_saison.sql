-- Cycle annuel des Jeux & Compétitions : progression éditoriale de la saison.
-- Valeurs initiales compatibles avec les saisons déjà créées.
BEGIN;

ALTER TABLE competition_saisons
  ADD COLUMN IF NOT EXISTS phase text NOT NULL DEFAULT 'preparation';

ALTER TABLE competition_saisons
  DROP CONSTRAINT IF EXISTS ck_competition_saison_phase;

ALTER TABLE competition_saisons
  ADD CONSTRAINT ck_competition_saison_phase
  CHECK (phase IN (
    'preparation',
    'competitions_delegations',
    'qualifications_nationales',
    'finales_camp_national'
  ));

COMMIT;
