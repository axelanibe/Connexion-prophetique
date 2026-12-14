-- Carte physique optionnelle, modèle Apple, 14 déc. 2026.
-- Migration additive seulement. La carte numérique et son QR
-- restent gratuits et actifs immédiatement, sans cette table.
-- Statuts : en_attente, prete, retiree. Retrait au siège.
BEGIN;

CREATE TABLE IF NOT EXISTS demandes_carte_physique (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  paiement_id uuid REFERENCES paiements(id) ON DELETE SET NULL,
  statut text NOT NULL DEFAULT 'en_attente'
    CHECK (statut IN ('en_attente', 'prete', 'retiree')),
  demandee_le timestamptz NOT NULL DEFAULT now(),
  prete_le timestamptz,
  retiree_le timestamptz,
  traitee_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_demandes_carte_physique_active
  ON demandes_carte_physique (membre_id)
  WHERE statut IN ('en_attente', 'prete');

CREATE UNIQUE INDEX IF NOT EXISTS ux_demandes_carte_physique_paiement
  ON demandes_carte_physique (paiement_id)
  WHERE paiement_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS ix_demandes_carte_physique_statut
  ON demandes_carte_physique (statut, demandee_le DESC);

CREATE INDEX IF NOT EXISTS ix_demandes_carte_physique_etablissement
  ON demandes_carte_physique (etablissement_id, statut, demandee_le DESC);

COMMIT;
