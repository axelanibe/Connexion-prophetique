// Carte physique optionnelle, modèle Apple, 14 déc. 2026.
// La carte numérique et son QR sont gratuits et actifs
// immédiatement. Ce module ne concerne que la demande de
// carte physique, retrait au siège, statuts En attente,
// Prête puis Retirée. Aides pures et migration additive,
// testées sans base. Les routes vivent dans server.js.

export const MONTANT_CARTE_PHYSIQUE_FCFA = 1000;

export const STATUTS_CARTE_PHYSIQUE = ['en_attente', 'prete', 'retiree'];

export const LIBELLES_CARTE_PHYSIQUE = {
  en_attente: 'En attente',
  prete: 'Prête',
  retiree: 'Retirée',
};

/// Transitions structure seulement. Aucun retour arrière,
/// aucun saut direct de En attente à Retirée.
export function transitionCartePhysiqueValide(de, vers) {
  return (
    (de === 'en_attente' && vers === 'prete') ||
    (de === 'prete' && vers === 'retiree')
  );
}

/// Prête exige un paiement physique confirmé, ou la
/// confirmation explicite du règlement au siège par la
/// structure. Une demande iOS sans paiement dans
/// l'application suit donc le second chemin, au siège.
export function peutMarquerCartePhysiquePrete({
  paiementStatut,
  reglementSiege,
}) {
  return paiementStatut === 'confirme' || reglementSiege === true;
}

function dateIso(valeur) {
  if (!valeur) return null;
  return valeur instanceof Date ? valeur.toISOString() : String(valeur);
}

/// Forme renvoyée au membre et à la structure. Aucun montant
/// ne sort par cette forme, pour garder iOS sans prix.
/// Le paiement reste lisible par son statut et sa référence.
export function formaterDemandeCartePhysique(ligne) {
  if (!ligne) return null;
  return {
    id: ligne.id,
    statut: ligne.statut,
    libelle_statut: LIBELLES_CARTE_PHYSIQUE[ligne.statut] ?? ligne.statut,
    paiement_id: ligne.paiement_id ?? null,
    paiement_statut: ligne.paiement_statut ?? '',
    paiement_reference: ligne.paiement_reference ?? '',
    demandee_le: dateIso(ligne.demandee_le ?? ligne.cree_le),
    prete_le: dateIso(ligne.prete_le),
    retiree_le: dateIso(ligne.retiree_le),
    nom_complet: ligne.nom_complet ?? '',
    matricule: ligne.matricule ?? '',
    etablissement: ligne.etablissement ?? '',
    etablissement_id: ligne.etablissement_id ?? null,
  };
}

/// Migration additive et idempotente. Une seule demande
/// active par membre. Après Retirée, une nouvelle demande
/// reste possible. Le paiement lié ne peut pas servir à
/// deux demandes.
export const MIGRATION_CARTE_PHYSIQUE = `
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
)`;

export const MIGRATIONS_CARTE_PHYSIQUE_INDEX = [
  `CREATE UNIQUE INDEX IF NOT EXISTS ux_demandes_carte_physique_active
     ON demandes_carte_physique (membre_id)
     WHERE statut IN ('en_attente', 'prete')`,
  `CREATE UNIQUE INDEX IF NOT EXISTS ux_demandes_carte_physique_paiement
     ON demandes_carte_physique (paiement_id)
     WHERE paiement_id IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS ix_demandes_carte_physique_statut
     ON demandes_carte_physique (statut, demandee_le DESC)`,
  `CREATE INDEX IF NOT EXISTS ix_demandes_carte_physique_etablissement
     ON demandes_carte_physique (etablissement_id, statut, demandee_le DESC)`,
];
