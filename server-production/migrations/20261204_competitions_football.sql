-- Jeux & Compétitions — socle PostgreSQL du football.
-- Migration additive : crée les tables utilisées par les routes football.
BEGIN;

CREATE TABLE IF NOT EXISTS competition_football_equipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  nom text NOT NULL CHECK (length(trim(nom)) BETWEEN 2 AND 80),
  code text CHECK (code IS NULL OR code ~ '^[A-Z0-9_-]{2,12}$'),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_competition_football_equipe_nom UNIQUE (competition_id, nom),
  CONSTRAINT uq_competition_football_equipe_comp_id UNIQUE (competition_id, id)
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_equipe_nom
  ON competition_football_equipes (competition_id, lower(nom));
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_equipe_code
  ON competition_football_equipes (competition_id, code) WHERE code IS NOT NULL;

CREATE TABLE IF NOT EXISTS competition_football_joueurs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  equipe_id uuid NOT NULL,
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  numero integer NOT NULL CHECK (numero BETWEEN 1 AND 99),
  poste text CHECK (poste IS NULL OR length(poste) <= 40),
  actif boolean NOT NULL DEFAULT true,
  ajoute_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  ajoute_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT fk_competition_football_joueur_equipe
    FOREIGN KEY (competition_id, equipe_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT uq_competition_football_joueur_comp_equipe_id
    UNIQUE (competition_id, equipe_id, id)
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_joueur_actif
  ON competition_football_joueurs (competition_id, membre_id) WHERE actif;
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_numero_actif
  ON competition_football_joueurs (equipe_id, numero) WHERE actif;
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_joueur_scope
  ON competition_football_joueurs (competition_id, equipe_id, id);
CREATE INDEX IF NOT EXISTS ix_competition_football_joueurs_effectif
  ON competition_football_joueurs (competition_id, equipe_id, actif, numero);

CREATE TABLE IF NOT EXISTS competition_football_matchs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id uuid NOT NULL REFERENCES competitions(id) ON DELETE RESTRICT,
  equipe_domicile_id uuid NOT NULL,
  equipe_exterieur_id uuid NOT NULL,
  journee integer NOT NULL DEFAULT 1 CHECK (journee BETWEEN 1 AND 100),
  date_prevue timestamptz,
  lieu text CHECK (lieu IS NULL OR length(lieu) <= 160),
  statut text NOT NULL DEFAULT 'planifie'
    CHECK (statut IN ('planifie', 'soumis', 'conteste', 'valide')),
  score_domicile integer CHECK (score_domicile BETWEEN 0 AND 99),
  score_exterieur integer CHECK (score_exterieur BETWEEN 0 AND 99),
  motif_contestation text,
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  soumis_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  soumis_le timestamptz,
  valide_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  valide_le timestamptz,
  CONSTRAINT ck_competition_football_equipes_distinctes
    CHECK (equipe_domicile_id <> equipe_exterieur_id),
  CONSTRAINT fk_competition_football_match_domicile
    FOREIGN KEY (competition_id, equipe_domicile_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_match_exterieur
    FOREIGN KEY (competition_id, equipe_exterieur_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT ck_competition_football_score_pair
    CHECK ((score_domicile IS NULL AND score_exterieur IS NULL)
        OR (score_domicile IS NOT NULL AND score_exterieur IS NOT NULL)),
  CONSTRAINT ck_competition_football_statut_score CHECK (
    (statut = 'planifie' AND score_domicile IS NULL AND score_exterieur IS NULL)
    OR (statut IN ('soumis', 'valide', 'conteste') AND score_domicile IS NOT NULL AND score_exterieur IS NOT NULL)
  ),
  CONSTRAINT uq_competition_football_match_comp_id UNIQUE (competition_id, id)
);
CREATE UNIQUE INDEX IF NOT EXISTS ux_competition_football_match_scope
  ON competition_football_matchs (competition_id, id);
CREATE INDEX IF NOT EXISTS ix_competition_football_matchs_calendrier
  ON competition_football_matchs (competition_id, journee, date_prevue, cree_le);

CREATE TABLE IF NOT EXISTS competition_football_feuilles_match (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id uuid NOT NULL,
  competition_id uuid NOT NULL,
  equipe_id uuid NOT NULL,
  joueur_id uuid NOT NULL,
  statut text NOT NULL CHECK (statut IN ('titulaire', 'remplacant')),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT fk_competition_football_feuille_match
    FOREIGN KEY (competition_id, match_id)
    REFERENCES competition_football_matchs (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_feuille_equipe
    FOREIGN KEY (competition_id, equipe_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_feuille_joueur
    FOREIGN KEY (competition_id, equipe_id, joueur_id)
    REFERENCES competition_football_joueurs (competition_id, equipe_id, id) ON DELETE RESTRICT,
  CONSTRAINT uq_competition_football_feuille_joueur
    UNIQUE (match_id, joueur_id)
);
CREATE INDEX IF NOT EXISTS ix_competition_football_feuille_match
  ON competition_football_feuilles_match (competition_id, match_id, equipe_id);

CREATE TABLE IF NOT EXISTS competition_football_evenements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id uuid NOT NULL,
  competition_id uuid NOT NULL,
  equipe_id uuid NOT NULL,
  type text NOT NULL CHECK (type IN ('but', 'carton_jaune', 'carton_rouge', 'remplacement')),
  minute integer CHECK (minute BETWEEN 0 AND 180),
  joueur_id uuid NOT NULL,
  joueur_remplace_id uuid,
  detail text CHECK (detail IS NULL OR length(detail) <= 500),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT fk_competition_football_evenement_match
    FOREIGN KEY (competition_id, match_id)
    REFERENCES competition_football_matchs (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_evenement_equipe
    FOREIGN KEY (competition_id, equipe_id)
    REFERENCES competition_football_equipes (competition_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_evenement_joueur
    FOREIGN KEY (competition_id, equipe_id, joueur_id)
    REFERENCES competition_football_joueurs (competition_id, equipe_id, id) ON DELETE RESTRICT,
  CONSTRAINT fk_competition_football_evenement_joueur_remplace
    FOREIGN KEY (competition_id, equipe_id, joueur_remplace_id)
    REFERENCES competition_football_joueurs (competition_id, equipe_id, id) ON DELETE RESTRICT,
  CONSTRAINT ck_competition_football_remplacement
    CHECK ((type = 'remplacement' AND joueur_remplace_id IS NOT NULL AND joueur_id <> joueur_remplace_id)
        OR (type <> 'remplacement' AND joueur_remplace_id IS NULL))
);
CREATE INDEX IF NOT EXISTS ix_competition_football_evenements_match
  ON competition_football_evenements (competition_id, match_id, minute, cree_le);

COMMIT;
