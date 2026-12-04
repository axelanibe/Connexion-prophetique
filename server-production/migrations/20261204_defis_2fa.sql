-- Audit point 1, 4 déc. 2026 : défi 2FA à usage unique et
-- anti-rejeu TOTP (P0, gravité haute). Avant, /auth/connexion
-- renvoyait l'identifiant en clair et /auth/connexion-2fa
-- n'exigeait que le code TOTP, accepté 90 secondes sans état.
-- Le défi est un jeton aléatoire de 32 octets, renvoyé en clair
-- une seule fois au client ; seule son empreinte SHA-256 est
-- gardée en base, il expire après 5 minutes, et tout défi encore
-- actif du même utilisateur est invalidé à l'émission du nouveau.
-- dernier_pas_totp mémorise le dernier pas TOTP accepté, pour
-- refuser tout rejeu du même code.
-- Idempotent : rejouable sans effet sur une base déjà migrée.
-- Le même DDL est appliqué au démarrage par server.js, comme les
-- autres tables de sécurité ; ce fichier sert de trace datée.
-- Jamais de modification de schema.sql.
BEGIN;

CREATE TABLE IF NOT EXISTS defis_2fa (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
  empreinte char(64) NOT NULL,
  expire_le timestamptz NOT NULL,
  utilise boolean NOT NULL DEFAULT false,
  cree_le timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_defis_2fa_empreinte ON defis_2fa (empreinte);
CREATE INDEX IF NOT EXISTS ix_defis_2fa_utilisateur ON defis_2fa (utilisateur_id, cree_le DESC);

ALTER TABLE utilisateurs ADD COLUMN IF NOT EXISTS dernier_pas_totp bigint;

COMMIT;
