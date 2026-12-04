-- Football récréatif : ni homologable, ni comptant au palmarès national.
-- Réétend la contrainte du lot 3, maintenant que la colonne
-- compte_classement_national existe (lot classements).
-- Fichier autonome : la colonne est ajoutée ici si elle manque.
BEGIN;

ALTER TABLE competitions
  ADD COLUMN IF NOT EXISTS compte_classement_national boolean NOT NULL DEFAULT false;

ALTER TABLE competitions
  DROP CONSTRAINT IF EXISTS ck_competitions_football_recreatif_non_homologable;

ALTER TABLE competitions
  ADD CONSTRAINT ck_competitions_football_recreatif_non_homologable
  CHECK (
    mode_football <> 'recreatif'
    OR (statut_homologation IN ('non_soumise', 'refusee') AND compte_classement_national = false)
  );

COMMIT;
