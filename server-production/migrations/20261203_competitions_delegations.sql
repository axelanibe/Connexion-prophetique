-- Référentiel national des délégations pour Jeux & Compétitions.
-- Migration additive : aucun établissement n'est converti automatiquement en délégation.
BEGIN;

CREATE TABLE IF NOT EXISTS competition_delegations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (length(trim(code)) BETWEEN 2 AND 40),
  nom text NOT NULL CHECK (length(trim(nom)) BETWEEN 2 AND 160),
  niveau text NOT NULL CHECK (niveau IN ('national', 'regional', 'local')),
  parent_id uuid REFERENCES competition_delegations(id) ON DELETE RESTRICT,
  actif boolean NOT NULL DEFAULT true,
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_competition_delegation_parent CHECK (
    (niveau = 'national' AND parent_id IS NULL)
    OR (niveau IN ('regional', 'local') AND parent_id IS NOT NULL)
  )
);
CREATE INDEX IF NOT EXISTS ix_competition_delegations_parent ON competition_delegations(parent_id) WHERE parent_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS ix_competition_delegations_actives ON competition_delegations(niveau, nom) WHERE actif;

CREATE TABLE IF NOT EXISTS competition_delegation_membres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  delegation_id uuid NOT NULL REFERENCES competition_delegations(id) ON DELETE RESTRICT,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  affecte_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  debute_le timestamptz NOT NULL DEFAULT now(),
  termine_le timestamptz,
  CONSTRAINT ck_competition_delegation_membre_dates CHECK (termine_le IS NULL OR termine_le > debute_le)
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_delegation_membre_actif
  ON competition_delegation_membres(membre_id) WHERE termine_le IS NULL;
CREATE INDEX IF NOT EXISTS ix_competition_delegation_membres_delegation
  ON competition_delegation_membres(delegation_id) WHERE termine_le IS NULL;

CREATE TABLE IF NOT EXISTS competition_delegation_responsables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  delegation_id uuid NOT NULL REFERENCES competition_delegations(id) ON DELETE RESTRICT,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  permission text NOT NULL DEFAULT 'gerer_competitions'
    CHECK (permission IN ('gerer_competitions', 'gerer_membres')),
  actif boolean NOT NULL DEFAULT true,
  nomme_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  nomme_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (delegation_id, membre_id, permission)
);
CREATE INDEX IF NOT EXISTS ix_competition_delegation_responsables_actifs
  ON competition_delegation_responsables(membre_id, delegation_id)
  WHERE actif;

ALTER TABLE competitions ADD COLUMN IF NOT EXISTS delegation_id uuid
  REFERENCES competition_delegations(id) ON DELETE RESTRICT;
ALTER TABLE competitions DROP CONSTRAINT IF EXISTS ck_competition_portee;
ALTER TABLE competitions ADD CONSTRAINT ck_competition_portee CHECK (
  (portee = 'structure' AND etablissement_id IS NULL AND evenement_id IS NULL AND delegation_id IS NULL)
  OR (portee = 'etablissement' AND etablissement_id IS NOT NULL AND evenement_id IS NULL AND delegation_id IS NULL)
  OR (portee = 'activite' AND evenement_id IS NOT NULL AND etablissement_id IS NULL AND delegation_id IS NULL)
  OR (portee = 'delegation' AND delegation_id IS NOT NULL AND etablissement_id IS NULL AND evenement_id IS NULL)
);
CREATE INDEX IF NOT EXISTS ix_competitions_delegation
  ON competitions(delegation_id, saison_id, cree_le DESC) WHERE delegation_id IS NOT NULL;

-- La hiérarchie est aussi garantie par PostgreSQL, pas seulement par l'API.
-- Cela protège les données contre les imports et les écritures hors application.
CREATE OR REPLACE FUNCTION verifier_parent_competition_delegation()
RETURNS trigger
LANGUAGE plpgsql
AS $body$
DECLARE
  parent_niveau text;
  parent_actif boolean;
BEGIN
  IF NEW.niveau = 'national' THEN
    IF NEW.parent_id IS NOT NULL THEN
      RAISE EXCEPTION 'Une délégation nationale ne peut pas avoir de parent.';
    END IF;
    RETURN NEW;
  END IF;

  SELECT niveau, actif INTO parent_niveau, parent_actif
  FROM competition_delegations
  WHERE id = NEW.parent_id;

  IF NOT FOUND OR NOT parent_actif THEN
    RAISE EXCEPTION 'La délégation parente doit exister et être active.';
  END IF;

  IF NEW.niveau = 'regional' AND parent_niveau <> 'national' THEN
    RAISE EXCEPTION 'Une délégation régionale doit dépendre du niveau national.';
  ELSIF NEW.niveau = 'local' AND parent_niveau <> 'regional' THEN
    RAISE EXCEPTION 'Une délégation locale doit dépendre du niveau régional.';
  END IF;

  RETURN NEW;
END;
$body$;

DROP TRIGGER IF EXISTS trg_verifier_parent_competition_delegation ON competition_delegations;
CREATE TRIGGER trg_verifier_parent_competition_delegation
BEFORE INSERT OR UPDATE OF niveau, parent_id ON competition_delegations
FOR EACH ROW EXECUTE FUNCTION verifier_parent_competition_delegation();

COMMIT;
