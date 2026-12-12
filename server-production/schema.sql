-- ═══════════════════════════════════════════════════════════════════
--  CONNEXION PROPHÉTIQUE — Schéma PostgreSQL (14+)
--  « Former pour mieux servir »
--
--  Règles d'architecture appliquées :
--   • Paiement Wave Business direct, sans agrégateur.
--   • Une demande de paiement n'est « confirmée » que par webhook vérifié
--     ou par validation explicite de la structure. Jamais autrement.
--   • Facture et accès au fichier d'un livre : seulement après confirmation.
--   • Chaque achat garde sa copie d'origine (titre, auteur, prix) ;
--     une modification du catalogue ne la réécrit pas.
--   • Identifiant de paiement Wave unique : un identifiant déjà utilisé est refusé.
--   • Matricule unique, attribué par le serveur.
--   • Fichiers vérifiés par leur type réel (octets), pas par leur nom.
--   • Mots de passe hachés (jamais en clair), jetons d'accès courts + refresh révocables.
--   • Journal d'audit des actions sensibles.
--   • Sujets de prière : AUCUNE table. Ils partent par e-mail, ne sont jamais stockés.
--   • Journal spirituel : reste sur l'appareil, aucune table.
--
--  Montants : entiers en FCFA (pas de décimales).
--  Valeurs inconnues « À confirmer » : colonnes NULL, jamais de valeur inventée.
--
--  Utilisation :  psql -d connexionprophetique -f schema.sql
-- ═══════════════════════════════════════════════════════════════════

BEGIN;

-- gen_random_bytes() (code du pass) vient de pgcrypto. gen_random_uuid() est natif (PG13+).
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ───────────────────────── Types ─────────────────────────
CREATE TYPE role_utilisateur AS ENUM ('visiteur', 'membre', 'accueil', 'admin_etablissement', 'admin_general');
CREATE TYPE type_paiement    AS ENUM ('don', 'achat', 'carte', 'cotisation');
CREATE TYPE statut_paiement  AS ENUM ('en_attente', 'confirme', 'refuse', 'annule');
CREATE TYPE mode_confirmation AS ENUM ('webhook', 'validation_structure', 'paypal');
CREATE TYPE type_evenement   AS ENUM ('camp', 'retraite', 'reunion');
CREATE TYPE testament        AS ENUM ('ancien', 'nouveau');

-- ───────────────────── Fonctions utilitaires ─────────────────────
CREATE FUNCTION maj_modifie_le() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.modifie_le := now();
  RETURN NEW;
END $$;

-- ───────────────────── Fichiers téléversés ─────────────────────
-- Chaque fichier (livre, audio, image) est vérifié sur ses octets avant publication.
CREATE TABLE fichiers (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cle_stockage    text NOT NULL UNIQUE,             -- chemin dans le stockage objet
  nom_original    text,
  type_mime_reel  text NOT NULL,                    -- détecté depuis les octets
  taille_octets   bigint NOT NULL CHECK (taille_octets > 0),
  sha256          char(64) NOT NULL,
  verifie         boolean NOT NULL DEFAULT false,   -- true seulement après contrôle serveur
  cree_le         timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────── Établissements ─────────────────────
-- Lot E, 11 déc. 2026 : chaque établissement est une
-- cellule de prière, avec lieu, adresse, contact, jours et
-- heures de prière. Statut actif par défaut, les cellules
-- existantes ne changent pas. Code public unique pour le
-- QR de rattachement, empreinte seule du code d'activation.
CREATE TABLE etablissements (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom         text NOT NULL UNIQUE,
  description text,
  image_id    uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  lieu        text,
  adresse     text,
  contact     text,
  jours_heures_priere jsonb NOT NULL DEFAULT '[]'::jsonb,
  statut      text NOT NULL DEFAULT 'actif'
              CHECK (statut IN ('actif', 'en_attente_activation', 'suspendu', 'archive')),
  code_cellule text UNIQUE,
  code_activation_empreinte text,
  responsable_membre_id uuid,
  active_le   timestamptz,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  modifie_le  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER t_etab_maj BEFORE UPDATE ON etablissements FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- Trois établissements au départ (document d'architecture).
INSERT INTO etablissements (nom) VALUES ('ISPAM'), ('Céleste'), ('La Silhouette');

CREATE TABLE activites_etablissement (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
  titre            text NOT NULL,
  description      text,
  image_id         uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  cree_le          timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_activites_etab ON activites_etablissement (etablissement_id);

-- ───────────────────── Comptes et membres ─────────────────────
-- Lot C, 11 déc. 2026 : le visiteur a un compte Découvrir,
-- contenu public seulement, sans fiche membre ni matricule.
-- Le membre naît à la validation du Bureau. Défaut membre,
-- les comptes existants ne changent pas de rôle.
CREATE TABLE utilisateurs (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email                 text,
  telephone             text,
  nom_complet           text,              -- nom du compte, porté aussi par le visiteur sans fiche
  mot_de_passe_hash     text NOT NULL,              -- argon2id / bcrypt, jamais en clair
  role                  role_utilisateur NOT NULL DEFAULT 'membre',
  etablissement_admin_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  actif                 boolean NOT NULL DEFAULT true,
  cree_le               timestamptz NOT NULL DEFAULT now(),
  modifie_le            timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_contact CHECK (email IS NOT NULL OR telephone IS NOT NULL),
  CONSTRAINT ck_admin_etab CHECK (
    (role = 'admin_etablissement' AND etablissement_admin_id IS NOT NULL)
    OR (role <> 'admin_etablissement' AND etablissement_admin_id IS NULL)
  )
);
CREATE UNIQUE INDEX ux_utilisateurs_email ON utilisateurs (lower(email)) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX ux_utilisateurs_tel   ON utilisateurs (telephone)    WHERE telephone IS NOT NULL;
CREATE TRIGGER t_util_maj BEFORE UPDATE ON utilisateurs FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- Jetons de rafraîchissement (les jetons d'accès sont courts et non stockés).
CREATE TABLE jetons_rafraichissement (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  empreinte      char(64) NOT NULL UNIQUE,          -- hash du jeton, jamais le jeton
  expire_le      timestamptz NOT NULL,
  revoque        boolean NOT NULL DEFAULT false,
  cree_le        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_jetons_util ON jetons_rafraichissement (utilisateur_id);

CREATE SEQUENCE seq_matricule START 1;

CREATE TABLE membres (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id   uuid NOT NULL UNIQUE REFERENCES utilisateurs(id) ON DELETE CASCADE,
  matricule        text NOT NULL UNIQUE
                   DEFAULT ('CP-' || lpad(nextval('seq_matricule')::text, 6, '0')),
  nom_complet      text NOT NULL,
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  photo_id         uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  photo_donnees    text,                                  -- photo de profil, data URL, survit aux redéploiements
  fonction         text NOT NULL DEFAULT '',                -- fonction du membre, liste à choix unique
  inscrit_le       timestamptz NOT NULL DEFAULT now(),
  valide_jusqua    date NOT NULL DEFAULT ((current_date + interval '1 year')::date),   -- carte valable 1 an
  modifie_le       timestamptz NOT NULL DEFAULT now(),
  derniere_activite timestamptz,
  messagerie_suspendu_jusquau timestamptz -- suspension de la messagerie, 16 nov. 2026
);
CREATE INDEX ix_membres_etab ON membres (etablissement_id);
CREATE TRIGGER t_membres_maj BEFORE UPDATE ON membres FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- Demande d'adhésion, lot C : en attente du Bureau, matricule
-- créé à la validation seulement. Une demande par compte.
CREATE TABLE demandes_adhesion (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id   uuid NOT NULL UNIQUE REFERENCES utilisateurs(id) ON DELETE CASCADE,
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  fonction         text NOT NULL DEFAULT '',
  date_naissance   date,
  pays_residence   text,
  statut           text NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'validee', 'refusee')),
  cree_le          timestamptz NOT NULL DEFAULT now(),
  traite_le        timestamptz,
  traite_par       uuid REFERENCES utilisateurs(id) ON DELETE SET NULL
);
CREATE INDEX ix_demandes_adhesion_statut ON demandes_adhesion (statut, cree_le);

-- Présences d'accueil hors ligne, lot D : scan sur l'appareil
-- de l'accueil, synchronisation au retour du réseau, heure de
-- scan et heure de réception gardées toutes les deux.
CREATE TABLE presences_accueil (
  id_local            uuid PRIMARY KEY,
  membre_id           uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  activite_id         uuid NOT NULL,
  lieu                text NOT NULL DEFAULT '',
  appareil            text NOT NULL DEFAULT '',
  agent_utilisateur_id uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  agent_matricule     text,
  scanne_le           timestamptz NOT NULL,
  recu_le             timestamptz NOT NULL DEFAULT now(),
  etablissement_hote_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  visiteur            boolean NOT NULL DEFAULT false
);
CREATE INDEX ix_presences_accueil_activite ON presences_accueil (activite_id, scanne_le);

-- Transfert de cellule, lot E : demande du membre ou du
-- responsable, motif, validation du Bureau national, date
-- d'effet, refus motivé. Jamais automatique au scan.
CREATE TABLE demandes_transfert_cellule (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id             uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  de_etablissement_id   uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  vers_etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
  demandeur_membre_id   uuid REFERENCES membres(id) ON DELETE SET NULL,
  motif                 text NOT NULL,
  date_effet            date,
  statut                text NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'validee', 'refusee')),
  motif_refus           text,
  cree_le               timestamptz NOT NULL DEFAULT now(),
  traite_le             timestamptz,
  traite_par            uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  applique_le           timestamptz
);
CREATE UNIQUE INDEX ux_transfert_membre_en_attente ON demandes_transfert_cellule (membre_id) WHERE statut = 'en_attente';
CREATE INDEX ix_transfert_statut ON demandes_transfert_cellule (statut, cree_le);

-- Enregistrement d'une cellule, lot E : demande du
-- responsable, doublon bloqué côté serveur, validation du
-- Bureau, activation par code ensuite.
CREATE TABLE demandes_enregistrement_cellule (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  demandeur_membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  nom                 text NOT NULL,
  lieu                text NOT NULL,
  adresse             text NOT NULL,
  contact             text NOT NULL,
  jours_heures_priere jsonb NOT NULL DEFAULT '[]'::jsonb,
  description         text,
  statut              text NOT NULL DEFAULT 'en_attente' CHECK (statut IN ('en_attente', 'validee', 'refusee')),
  motif_refus         text,
  etablissement_id    uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  cree_le             timestamptz NOT NULL DEFAULT now(),
  traite_le           timestamptz,
  traite_par          uuid REFERENCES utilisateurs(id) ON DELETE SET NULL
);
CREATE UNIQUE INDEX ux_enregistrement_demandeur_en_attente ON demandes_enregistrement_cellule (demandeur_membre_id) WHERE statut = 'en_attente';
CREATE INDEX ix_enregistrement_statut ON demandes_enregistrement_cellule (statut, cree_le);

-- Cotisation mensuelle (1 000 FCFA par mois). Le statut affiché sur la carte
-- se déduit de la dernière ligne. Mode d'encaissement : à confirmer avec la structure.
CREATE TABLE cotisations (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id   uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  mois        date NOT NULL CHECK (extract(day from mois) = 1),
  montant_fcfa integer NOT NULL DEFAULT 1000 CHECK (montant_fcfa > 0),
  enregistre_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  UNIQUE (membre_id, mois)
);

-- Section Bureau : démarre vide. Le contact ne s'affiche qu'avec l'accord de la personne.
CREATE TABLE bureau_membres (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id      uuid REFERENCES membres(id) ON DELETE SET NULL,
  nom            text NOT NULL,
  fonction       text NOT NULL,
  contact        text,
  contact_public boolean NOT NULL DEFAULT false,    -- accord explicite
  ordre          integer NOT NULL DEFAULT 0,
  cree_le        timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_contact_accord CHECK (contact_public = false OR contact IS NOT NULL)
);

-- ───────────────────── Actualités ─────────────────────
CREATE TABLE actualites (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE CASCADE,   -- NULL = générale
  titre            text NOT NULL,
  texte            text NOT NULL,
  image_id         uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  publiee_le       timestamptz NOT NULL DEFAULT now(),
  auteur_id        uuid REFERENCES utilisateurs(id) ON DELETE SET NULL
);
CREATE INDEX ix_actualites_date ON actualites (publiee_le DESC);
CREATE INDEX ix_actualites_etab ON actualites (etablissement_id);

-- ───────────────────── Camps, retraites, inscriptions ─────────────────────
-- Dates, lieu et tarif NULL = « À confirmer ».
CREATE TABLE evenements (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type        type_evenement NOT NULL DEFAULT 'camp',
  nom         text NOT NULL,
  date_debut  date,
  date_fin    date,
  lieu        text,
  tarif_fcfa  integer CHECK (tarif_fcfa IS NULL OR tarif_fcfa >= 0),
  image_id    uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  est_kairos  boolean NOT NULL DEFAULT false,       -- Camp National Kairos : badge automatique
  salle_visio text,                              -- Réunion en ligne, 1er nov. 2026 : nom de salle Jitsi
  heure_debut time,                              -- Réunion en ligne, 1er nov. 2026 : heure de début HH:MM
  publie      boolean NOT NULL DEFAULT true,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  modifie_le  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ck_dates CHECK (date_fin IS NULL OR date_debut IS NULL OR date_fin >= date_debut)
);
CREATE TRIGGER t_even_maj BEFORE UPDATE ON evenements FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- L'inscription crée le pass numérique (code du QR). Pour un camp Kairos,
-- ce même enregistrement sert de badge (nom, matricule, QR), visible immédiatement.
CREATE TABLE inscriptions (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evenement_id uuid NOT NULL REFERENCES evenements(id) ON DELETE CASCADE,
  membre_id   uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  code_pass   text NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(16), 'hex'),
  inscrit_le  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (evenement_id, membre_id)
);
CREATE INDEX ix_inscr_membre ON inscriptions (membre_id);

-- ───────────────────── Librairie ─────────────────────
CREATE TABLE livres (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titre       text NOT NULL,
  auteur      text NOT NULL,
  description text,
  prix_fcfa   integer NOT NULL CHECK (prix_fcfa > 0),
  format      text,
  couverture_id uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  fichier_id  uuid REFERENCES fichiers(id) ON DELETE SET NULL,   -- jamais renvoyé avant paiement confirmé
  publie      boolean NOT NULL DEFAULT true,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  modifie_le  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER t_livres_maj BEFORE UPDATE ON livres FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- ───────────────────── Paiements (dons et achats) ─────────────────────
CREATE TABLE paiements (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference           text NOT NULL UNIQUE,          -- référence unique générée par le serveur
  type                type_paiement NOT NULL,
  membre_id           uuid NOT NULL REFERENCES membres(id) ON DELETE RESTRICT,
  montant_fcfa        integer NOT NULL CHECK (montant_fcfa > 0),
  statut              statut_paiement NOT NULL DEFAULT 'en_attente',
  wave_transaction_id text UNIQUE,                   -- un identifiant déjà utilisé est refusé
  mode_confirmation   mode_confirmation,
  confirme_par        uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,   -- si validation structure
  confirme_le         timestamptz,
  cree_le             timestamptz NOT NULL DEFAULT now(),
  modifie_le          timestamptz NOT NULL DEFAULT now(),
  -- « Confirmé » exige un mode et une date. Jamais de confirmation implicite.
  CONSTRAINT ck_confirmation CHECK (
    (statut = 'confirme' AND mode_confirmation IS NOT NULL AND confirme_le IS NOT NULL)
    OR (statut <> 'confirme' AND confirme_le IS NULL)
  ),
  CONSTRAINT ck_validation_structure CHECK (
    mode_confirmation IS DISTINCT FROM 'validation_structure' OR confirme_par IS NOT NULL
  )
);
CREATE INDEX ix_paiements_membre ON paiements (membre_id, cree_le DESC);
CREATE INDEX ix_paiements_statut ON paiements (statut) WHERE statut = 'en_attente';
CREATE TRIGGER t_paie_maj BEFORE UPDATE ON paiements FOR EACH ROW EXECUTE FUNCTION maj_modifie_le();

-- Un paiement confirmé est figé : montant, référence, membre, type et statut ne changent plus.
CREATE FUNCTION trg_paiement_fige() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.statut = 'confirme' AND (
       NEW.statut <> 'confirme'
    OR NEW.montant_fcfa <> OLD.montant_fcfa
    OR NEW.reference <> OLD.reference
    OR (NEW.membre_id IS DISTINCT FROM OLD.membre_id
        AND current_setting('cp.fusion_comptes', true) IS DISTINCT FROM '1')
    OR NEW.type <> OLD.type
  ) THEN
    RAISE EXCEPTION 'Paiement % confirmé : modification interdite', OLD.reference;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER t_paiement_fige BEFORE UPDATE ON paiements FOR EACH ROW EXECUTE FUNCTION trg_paiement_fige();

-- Lignes d'achat : copie d'origine (titre, auteur, prix). Le catalogue ne la réécrit pas.
CREATE TABLE achats_lignes (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  paiement_id      uuid NOT NULL REFERENCES paiements(id) ON DELETE CASCADE,
  livre_id         uuid REFERENCES livres(id) ON DELETE SET NULL,
  titre_copie      text NOT NULL,
  auteur_copie     text NOT NULL,
  prix_copie_fcfa  integer NOT NULL CHECK (prix_copie_fcfa > 0)
);
CREATE INDEX ix_lignes_paiement ON achats_lignes (paiement_id);
CREATE INDEX ix_lignes_livre    ON achats_lignes (livre_id);

CREATE FUNCTION trg_ligne_achat() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE p paiements%ROWTYPE;
BEGIN
  IF TG_OP = 'INSERT' THEN
    SELECT * INTO p FROM paiements WHERE id = NEW.paiement_id;
    IF p.type <> 'achat' THEN
      RAISE EXCEPTION 'Les lignes d''achat ne concernent que les paiements de type achat';
    END IF;
    IF p.statut <> 'en_attente' THEN
      RAISE EXCEPTION 'Lignes ajoutables seulement sur un paiement en attente';
    END IF;
  ELSE  -- UPDATE : seule la perte du lien catalogue (livre supprimé) est permise
    IF NEW.paiement_id <> OLD.paiement_id
       OR NEW.titre_copie <> OLD.titre_copie
       OR NEW.auteur_copie <> OLD.auteur_copie
       OR NEW.prix_copie_fcfa <> OLD.prix_copie_fcfa THEN
      RAISE EXCEPTION 'La copie d''origine d''un achat est immuable';
    END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER t_ligne_achat BEFORE INSERT OR UPDATE ON achats_lignes FOR EACH ROW EXECUTE FUNCTION trg_ligne_achat();

-- Factures (PDF ou JPG) : uniquement après confirmation.
CREATE TABLE factures (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  numero      text NOT NULL UNIQUE,
  paiement_id uuid NOT NULL UNIQUE REFERENCES paiements(id) ON DELETE RESTRICT,
  fichier_id  uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  emise_le    timestamptz NOT NULL DEFAULT now()
);

CREATE FUNCTION trg_facture_si_confirme() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM paiements WHERE id = NEW.paiement_id AND statut = 'confirme') THEN
    RAISE EXCEPTION 'Aucune facture avant confirmation du paiement';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER t_facture BEFORE INSERT ON factures FOR EACH ROW EXECUTE FUNCTION trg_facture_si_confirme();

-- Droit de lecture d'un livre : achat confirmé uniquement.
CREATE VIEW v_acces_livres AS
  SELECT p.membre_id, l.livre_id
  FROM paiements p
  JOIN achats_lignes l ON l.paiement_id = p.id
  WHERE p.type = 'achat' AND p.statut = 'confirme' AND l.livre_id IS NOT NULL;

CREATE FUNCTION peut_lire_livre(p_membre uuid, p_livre uuid) RETURNS boolean
LANGUAGE sql STABLE AS $$
  SELECT EXISTS (SELECT 1 FROM v_acces_livres WHERE membre_id = p_membre AND livre_id = p_livre);
$$;

-- Événements Wave reçus (idempotence + trace). Secret et clé API : variables
-- d'environnement du serveur, jamais en base ni dans l'application.
CREATE TABLE evenements_wave (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  evenement_ext text NOT NULL UNIQUE,                -- identifiant d'événement côté Wave
  signature_ok  boolean NOT NULL,
  charge        jsonb NOT NULL,
  paiement_id   uuid REFERENCES paiements(id) ON DELETE SET NULL,
  traite        boolean NOT NULL DEFAULT false,
  recu_le       timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────── Enseignements audio ─────────────────────
CREATE TABLE enseignements (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titre       text NOT NULL,
  orateur     text,
  description text,
  audio_id    uuid REFERENCES fichiers(id) ON DELETE SET NULL,
  publie      boolean NOT NULL DEFAULT true,
  publie_le   timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────── Quiz Bible ─────────────────────
CREATE TABLE quiz_personnages (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom        text NOT NULL UNIQUE,
  testament  testament NOT NULL
);

CREATE TABLE quiz_questions (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  personnage_id   uuid NOT NULL REFERENCES quiz_personnages(id) ON DELETE CASCADE,
  enonce          text NOT NULL,
  reference_verset text NOT NULL,
  explication     text,
  actif           boolean NOT NULL DEFAULT true,
  cree_le         timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_questions_perso ON quiz_questions (personnage_id);

CREATE TABLE quiz_choix (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
  position    smallint NOT NULL CHECK (position BETWEEN 1 AND 4),
  libelle     text NOT NULL,
  est_correct boolean NOT NULL DEFAULT false,
  UNIQUE (question_id, position)
);
CREATE UNIQUE INDEX ux_une_bonne_reponse ON quiz_choix (question_id) WHERE est_correct;

-- ───────────────────── Dictionnaire et personnages bibliques ─────────────────────
-- 9 déc. 2026, maquette validée. Miroir de la migration au démarrage
-- de server.js : en production, la migration crée les tables, ce
-- bloc sert pour une base neuve. Clé unique des mots : (mot, strong),
-- 12 mots existent en hébreu et en grec sous le même libellé.
CREATE TABLE dictionnaire_mots (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mot         text NOT NULL,
  langue_origine text NOT NULL DEFAULT '' CHECK (langue_origine IN ('', 'Grec', 'Hébreu', 'Araméen', 'Latin')),
  translitteration text NOT NULL DEFAULT '',
  ecriture_originale text NOT NULL DEFAULT '',
  definition  text NOT NULL,
  reference   text NOT NULL DEFAULT '',
  strong      text NOT NULL DEFAULT '',
  livre       text NOT NULL DEFAULT '',
  source      text NOT NULL DEFAULT 'serveur' CHECK (source IN ('local', 'serveur')),
  cree_par    uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  modifie_le  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_dictionnaire_mot_strong UNIQUE (mot, strong)
);
CREATE INDEX ix_dictionnaire_cree_le ON dictionnaire_mots (cree_le);

CREATE TABLE personnages_bibliques (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom         text NOT NULL,
  periode     text NOT NULL DEFAULT '',
  livre_principal text NOT NULL DEFAULT '',
  resume      text NOT NULL,
  lecon       text NOT NULL DEFAULT '',
  detail      jsonb NOT NULL DEFAULT '{}'::jsonb,
  reference   text NOT NULL DEFAULT '',
  ancien_testament boolean NOT NULL DEFAULT true,
  femme       boolean NOT NULL DEFAULT false,
  source      text NOT NULL DEFAULT 'serveur' CHECK (source IN ('local', 'serveur')),
  cree_par    uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le     timestamptz NOT NULL DEFAULT now(),
  modifie_le  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_personnages_nom UNIQUE (nom)
);
CREATE INDEX ix_personnages_cree_le ON personnages_bibliques (cree_le);

-- Quatre choix, une seule bonne réponse, vérifiés en fin de transaction.
CREATE FUNCTION trg_quiz_valide() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE q uuid := COALESCE(NEW.question_id, OLD.question_id); n int; c int;
BEGIN
  SELECT count(*), count(*) FILTER (WHERE est_correct) INTO n, c FROM quiz_choix WHERE question_id = q;
  IF n <> 0 AND (n <> 4 OR c <> 1) THEN
    RAISE EXCEPTION 'Question %: 4 choix et exactement 1 bonne réponse requis (trouvé % choix, % correcte)', q, n, c;
  END IF;
  RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER t_quiz_valide
  AFTER INSERT OR UPDATE OR DELETE ON quiz_choix
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW EXECUTE FUNCTION trg_quiz_valide();

-- Pas de répétition tant que toutes les questions ne sont pas passées :
-- une ligne par question vue, par membre et par cycle. Quand toutes sont vues,
-- l'API ouvre un nouveau cycle (cycle + 1).
CREATE TABLE quiz_vus (
  membre_id   uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
  cycle       integer NOT NULL DEFAULT 1,
  vu_le       timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (membre_id, question_id, cycle)
);

-- ───────────────────── Journal d'audit ─────────────────────
CREATE TABLE journal_audit (
  id             bigserial PRIMARY KEY,
  utilisateur_id uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  action         text NOT NULL,                      -- ex. 'paiement.valide', 'livre.modifie'
  entite         text NOT NULL,
  entite_id      text,
  details        jsonb,
  adresse_ip     inet,
  cree_le        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ix_audit_date   ON journal_audit (cree_le DESC);
CREATE INDEX ix_audit_entite ON journal_audit (entite, entite_id);

-- L'audit est en ajout seul : ni modification ni suppression.
CREATE FUNCTION trg_audit_append_only() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'journal_audit est en ajout seul';
END $$;
CREATE TRIGGER t_audit_fige BEFORE UPDATE OR DELETE ON journal_audit
  FOR EACH ROW EXECUTE FUNCTION trg_audit_append_only();

-- ───────────────────── Configuration pilotée par le serveur ─────
-- Modèle Desjardins, 27 oct. 2026 : textes d'accueil, libellés de
-- base, messages d'information et activation des sections, lus par
-- l'application sur GET /config, modifiables par PUT /admin/config
-- (administrateur général seulement). Une clé = une valeur JSON
-- (texte, ou objet booléen pour sections). Aucune ligne par défaut
-- n'est insérée : en l'absence de ligne, GET /config renvoie les
-- valeurs par défaut définies dans server.js, qui sont exactement
-- les valeurs actuelles de l'application. Sur une base existante,
-- cette table n'est PAS créée par le démarrage (schema.sql n'est
-- appliqué que si la base est vide) : voir la migration dans
-- docs/DEPLOIEMENT.md, ou le premier PUT /admin/config, qui crée
-- la table lui-même.
CREATE TABLE config_app (
  cle        text PRIMARY KEY,
  valeur     jsonb NOT NULL,
  modifie_le timestamptz NOT NULL DEFAULT now()
);

-- ───────────────────── Messagerie et Signalement ─────────────────────
-- Port du module e-System Church, 16 nov. 2026 : une seule structure,
-- pas de church_id, contrôle d'accès applicatif. Mêmes tables que la
-- migration de démarrage de server.js, pour les installations neuves.
CREATE TABLE conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('directe', 'groupe_etablissement', 'groupe_structure', 'pastorale')),
  title text,
  created_by uuid REFERENCES membres(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  is_archived boolean NOT NULL DEFAULT false,
  last_message_at timestamptz,
  replies_disabled boolean NOT NULL DEFAULT false
);
CREATE TABLE conversation_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  member_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  role text,
  joined_at timestamptz NOT NULL DEFAULT now(),
  last_read_at timestamptz,
  muted_until timestamptz,
  is_active boolean NOT NULL DEFAULT true,
  UNIQUE (conversation_id, member_id)
);
CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  content text NOT NULL,
  type text NOT NULL DEFAULT 'text' CHECK (type IN ('text', 'image', 'file', 'system')),
  created_at timestamptz NOT NULL DEFAULT now(),
  edited_at timestamptz,
  deleted_at timestamptz,
  is_reported boolean NOT NULL DEFAULT false
);
CREATE TABLE message_attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id uuid NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  storage_key text NOT NULL,
  mime_type text,
  size_bytes bigint,
  sha256 text
);
CREATE TABLE reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  target_type text NOT NULL CHECK (target_type IN ('message', 'conversation', 'user')),
  target_id uuid NOT NULL,
  reason text NOT NULL CHECK (reason IN ('harassment', 'hate_speech', 'threat', 'misinformation', 'spam', 'child_safety', 'other')),
  description text CHECK (char_length(description) <= 500),
  evidence_snapshot jsonb,
  evidence_hash text,
  routed_to text NOT NULL DEFAULT 'local' CHECK (routed_to IN ('local', 'national', 'child_safety_referent')),
  etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'resolved', 'dismissed', 'escalated', 'appealed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  resolution_notes text,
  retention_until timestamptz
);
CREATE TABLE moderation_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  moderator_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  action text NOT NULL,
  notes text NOT NULL,
  duree_heures integer,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE appeals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  moderation_action_id uuid REFERENCES moderation_actions(id) ON DELETE SET NULL,
  appellant_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  reason text,
  reviewer_id uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'resolved', 'dismissed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  repondre_avant timestamptz
);
CREATE TABLE blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blocker_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  blocked_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (blocker_id, blocked_id)
);
CREATE TABLE minor_flags (
  member_id uuid PRIMARY KEY REFERENCES membres(id) ON DELETE CASCADE,
  is_minor boolean NOT NULL,
  guardian_ids uuid[] NOT NULL DEFAULT '{}',
  visibility text NOT NULL DEFAULT 'restricted' CHECK (visibility = 'restricted')
);

COMMIT;

-- Commandes PayPal API, 27 oct. 2026 : une commande par demande, pour le retour.
CREATE TABLE IF NOT EXISTS paypal_commandes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  paiement_id uuid NOT NULL REFERENCES paiements(id) ON DELETE RESTRICT,
  commande_id text NOT NULL UNIQUE,
  devise text NOT NULL,
  montant_devise text NOT NULL,
  statut text NOT NULL DEFAULT 'creee',
  cree_le timestamptz NOT NULL DEFAULT now()
);

-- Jeux bibliques, 11 déc. 2026 : banque de questions, duels,
-- défi cellule, paliers, aides, progression. Mêmes définitions
-- que les migrations de démarrage dans src/jeux_bibliques.js.
CREATE TABLE IF NOT EXISTS jeux_questions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    theme text NOT NULL,
    niveau text NOT NULL CHECK (niveau IN ('débutant', 'moyen', 'avancé')),
    enonce text NOT NULL,
    choix jsonb NOT NULL,
    bonne_reponse int NOT NULL CHECK (bonne_reponse BETWEEN 0 AND 3),
    reference text NOT NULL,
    explication text NOT NULL DEFAULT '',
    validee boolean NOT NULL DEFAULT false,
    cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_questions_langue_enonce UNIQUE (langue, enonce)
  );
CREATE INDEX IF NOT EXISTS ix_jeux_questions_filtre ON jeux_questions (langue, niveau, theme);
CREATE TABLE IF NOT EXISTS jeux_duels (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text NOT NULL UNIQUE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'invite'
      CHECK (statut IN ('invite', 'en_cours', 'termine', 'refuse', 'expire', 'abandonne')),
    createur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    adversaire_id uuid REFERENCES membres(id) ON DELETE CASCADE,
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    ordre_createur jsonb NOT NULL DEFAULT '[]'::jsonb,
    ordre_adversaire jsonb NOT NULL DEFAULT '[]'::jsonb,
    score_createur int NOT NULL DEFAULT 0,
    score_adversaire int NOT NULL DEFAULT 0,
    temps_createur_ms bigint NOT NULL DEFAULT 0,
    temps_adversaire_ms bigint NOT NULL DEFAULT 0,
    termine_createur boolean NOT NULL DEFAULT false,
    termine_adversaire boolean NOT NULL DEFAULT false,
    gagnant_id uuid REFERENCES membres(id) ON DELETE SET NULL,
    egalite boolean NOT NULL DEFAULT false,
    abandon_par uuid REFERENCES membres(id) ON DELETE SET NULL,
    expire_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    termine_le timestamptz
  );
CREATE INDEX IF NOT EXISTS ix_jeux_duels_createur ON jeux_duels (createur_id, cree_le DESC);
CREATE INDEX IF NOT EXISTS ix_jeux_duels_adversaire ON jeux_duels (adversaire_id, cree_le DESC);
CREATE TABLE IF NOT EXISTS jeux_duel_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    duel_id uuid NOT NULL REFERENCES jeux_duels(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    bonne boolean NOT NULL,
    temps_ms int NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_duel_reponse UNIQUE (duel_id, membre_id, question_id)
  );
CREATE TABLE IF NOT EXISTS jeux_blocages (
    bloqueur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    bloque_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    cree_le timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (bloqueur_id, bloque_id)
  );
CREATE TABLE IF NOT EXISTS jeux_signalements (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    signaleur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    motif text NOT NULL CHECK (motif IN ('triche', 'propos', 'harcelement', 'autre')),
    cree_le timestamptz NOT NULL DEFAULT now()
  );
CREATE TABLE IF NOT EXISTS jeux_defis_cellule (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    etablissement_adverse_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'invite'
      CHECK (statut IN ('invite', 'en_cours', 'termine', 'refuse', 'expire')),
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    cree_par uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    debut_le timestamptz NOT NULL DEFAULT now(),
    fin_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now()
  );
CREATE TABLE IF NOT EXISTS jeux_defi_participations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    defi_id uuid NOT NULL REFERENCES jeux_defis_cellule(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    score int NOT NULL DEFAULT 0,
    temps_ms bigint NOT NULL DEFAULT 0,
    reponses jsonb NOT NULL DEFAULT '[]'::jsonb,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_defi_participation UNIQUE (defi_id, membre_id)
  );
CREATE TABLE IF NOT EXISTS jeux_paliers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'en_cours'
      CHECK (statut IN ('en_cours', 'termine', 'abandonne')),
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    reussies int NOT NULL DEFAULT 0,
    niveau_atteint int NOT NULL DEFAULT 0,
    joker_cinquante_utilise boolean NOT NULL DEFAULT false,
    joker_public_utilise boolean NOT NULL DEFAULT false,
    joker_cellule_utilise boolean NOT NULL DEFAULT false,
    cree_le timestamptz NOT NULL DEFAULT now(),
    termine_le timestamptz
  );
CREATE INDEX IF NOT EXISTS ix_jeux_paliers_membre ON jeux_paliers (membre_id, cree_le DESC);
CREATE TABLE IF NOT EXISTS jeux_palier_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    palier_id uuid NOT NULL REFERENCES jeux_paliers(id) ON DELETE CASCADE,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    rang int NOT NULL,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    bonne boolean NOT NULL,
    temps_ms int NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_palier_reponse UNIQUE (palier_id, question_id)
  );
CREATE TABLE IF NOT EXISTS jeux_aides_cellule (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    palier_id uuid NOT NULL REFERENCES jeux_paliers(id) ON DELETE CASCADE,
    demandeur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    statut text NOT NULL DEFAULT 'en_attente'
      CHECK (statut IN ('en_attente', 'expire', 'termine')),
    joker_rendu boolean NOT NULL DEFAULT false,
    expire_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now()
  );
CREATE TABLE IF NOT EXISTS jeux_aide_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    aide_id uuid NOT NULL REFERENCES jeux_aides_cellule(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_aide_reponse UNIQUE (aide_id, membre_id)
  );
CREATE TABLE IF NOT EXISTS jeux_progression (
    membre_id uuid PRIMARY KEY REFERENCES membres(id) ON DELETE CASCADE,
    points int NOT NULL DEFAULT 0,
    classement_opt_in boolean NOT NULL DEFAULT false,
    serie_jours int NOT NULL DEFAULT 0,
    derniere_activite date,
    modifie_le timestamptz NOT NULL DEFAULT now()
  );

-- Direct automatique Média Chrétien, 11 déc. 2026 : mémoire
-- de transition, notification une seule fois par direct, et
-- chat du direct modéré par la structure. Idempotent, aussi
-- créé au démarrage du serveur.
CREATE TABLE IF NOT EXISTS media_direct_etat (
    cle text PRIMARY KEY,
    etat text NOT NULL DEFAULT 'inconnu' CHECK (etat IN ('en_direct', 'hors_direct', 'inconnu')),
    reference text NOT NULL DEFAULT '',
    notifie_le timestamptz,
    modifie_le timestamptz NOT NULL DEFAULT now()
  );
CREATE TABLE IF NOT EXISTS media_direct_messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    auteur_membre_id uuid REFERENCES membres(id) ON DELETE SET NULL,
    auteur_nom text NOT NULL DEFAULT 'Membre',
    texte text NOT NULL CHECK (char_length(texte) BETWEEN 1 AND 500),
    masque boolean NOT NULL DEFAULT false,
    cree_le timestamptz NOT NULL DEFAULT now()
  );
CREATE INDEX IF NOT EXISTS ix_media_direct_messages_date ON media_direct_messages (cree_le DESC);

-- Fusion de comptes, lot C comptes, 12 déc. 2026 : demande de
-- fusion d'un ancien compte sans e-mail vers un compte e-mail
-- vérifié. Code haché en Argon2id, jeton de confirmation en
-- empreinte sha256, jamais en clair. Aussi créée au démarrage.
CREATE TABLE IF NOT EXISTS demandes_fusion_comptes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  demandeur_utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  ancien_utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  code_hash text NOT NULL,
  expire_le timestamptz NOT NULL,
  tentatives integer NOT NULL DEFAULT 0,
  etat text NOT NULL DEFAULT 'code_envoye'
    CHECK (etat IN ('code_envoye', 'code_verifie', 'terminee')),
  confirmation_hash char(64),
  confirmation_expire_le timestamptz,
  cree_le timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_demandes_fusion_demandeur
  ON demandes_fusion_comptes (demandeur_utilisateur_id, cree_le DESC);
CREATE INDEX IF NOT EXISTS ix_demandes_fusion_ancien
  ON demandes_fusion_comptes (ancien_utilisateur_id, cree_le DESC);
