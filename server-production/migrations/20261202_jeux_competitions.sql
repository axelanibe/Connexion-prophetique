-- Jeux & Compétitions — fondation additive
-- PostgreSQL 14+. Migration volontairement isolée : ne modifie aucune table existante.
BEGIN;

CREATE TABLE IF NOT EXISTS competition_saisons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL CHECK (length(trim(nom)) BETWEEN 3 AND 120),
  date_debut date NOT NULL,
  date_fin date NOT NULL,
  statut text NOT NULL DEFAULT 'brouillon'
    CHECK (statut IN ('brouillon', 'ouverte', 'cloturee', 'archivee')),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_competition_saison_dates CHECK (date_fin >= date_debut)
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_saison_nom ON competition_saisons (lower(nom));

CREATE TABLE IF NOT EXISTS competitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  saison_id uuid NOT NULL REFERENCES competition_saisons(id) ON DELETE RESTRICT,
  titre text NOT NULL CHECK (length(trim(titre)) BETWEEN 3 AND 160),
  description text NOT NULL DEFAULT '',
  discipline text NOT NULL CHECK (discipline IN ('quiz_biblique', 'football', 'autre')),
  portee text NOT NULL DEFAULT 'structure'
    CHECK (portee IN ('structure', 'etablissement', 'activite')),
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE RESTRICT,
  evenement_id uuid REFERENCES evenements(id) ON DELETE RESTRICT,
  statut text NOT NULL DEFAULT 'brouillon'
    CHECK (statut IN ('brouillon', 'ouverte', 'en_cours', 'terminee', 'annulee')),
  statut_homologation text NOT NULL DEFAULT 'non_soumise'
    CHECK (statut_homologation IN ('non_soumise', 'en_attente', 'homologuee', 'refusee')),
  compte_classement_national boolean NOT NULL DEFAULT false,
  date_debut timestamptz,
  date_fin timestamptz,
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_competition_portee CHECK (
    (portee = 'structure' AND etablissement_id IS NULL AND evenement_id IS NULL)
    OR (portee = 'etablissement' AND etablissement_id IS NOT NULL AND evenement_id IS NULL)
    OR (portee = 'activite' AND evenement_id IS NOT NULL AND etablissement_id IS NULL)
  ),
  CONSTRAINT ck_competition_dates CHECK (date_fin IS NULL OR date_debut IS NULL OR date_fin >= date_debut),
  CONSTRAINT ck_competition_homologation_nationale CHECK (
    compte_classement_national = false
    OR (statut = 'terminee' AND statut_homologation = 'homologuee')
  )
);
CREATE INDEX IF NOT EXISTS ix_competitions_saison ON competitions (saison_id, cree_le DESC);
CREATE INDEX IF NOT EXISTS ix_competitions_portee_etab ON competitions (etablissement_id) WHERE etablissement_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS ix_competitions_evenement ON competitions (evenement_id) WHERE evenement_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS ix_competitions_classement ON competitions (saison_id, discipline) WHERE compte_classement_national;

CREATE TABLE IF NOT EXISTS competition_inscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  statut text NOT NULL DEFAULT 'inscrit'
    CHECK (statut IN ('inscrit', 'confirme', 'retire', 'disqualifie')),
  inscrit_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (competition_id, membre_id)
);
CREATE INDEX IF NOT EXISTS ix_competition_inscriptions_membre ON competition_inscriptions (membre_id, inscrit_le DESC);

CREATE TABLE IF NOT EXISTS competition_homologations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  decision text NOT NULL CHECK (decision IN ('soumise', 'homologuee', 'refusee', 'suspendue')),
  motif text,
  decide_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  decide_le timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_competition_homologations_competition ON competition_homologations (competition_id, decide_le DESC);

CREATE TABLE IF NOT EXISTS competition_journal (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid REFERENCES competitions(id) ON DELETE RESTRICT,
  acteur_id uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  action text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  cree_le timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_competition_journal_date ON competition_journal (competition_id, cree_le DESC);


-- Fonction d'administration locale : elle n'accorde que la gestion
-- des compétitions dans le périmètre de la nomination. L'homologation
-- et la publication nationale restent hors de ses permissions.
INSERT INTO fonctions_admin (code, libelle, description, droits, permissions, ordre)
VALUES (
  'responsable_competitions',
  'Responsable Jeux & Compétitions',
  'Organise les compétitions dans le périmètre de sa nomination.',
  '["Créer et gérer les compétitions de son périmètre", "Suivre les inscriptions", "Organiser les épreuves de football"]'::jsonb,
  '["competitions.lire", "competitions.creer", "competitions.modifier", "competitions.inscrire", "competitions.football.gerer"]'::jsonb,
  30
)
ON CONFLICT (code) DO NOTHING;

COMMIT;
