// Chaîne de prière 24 h, d'après la maquette validée par
// Axel, 6 déc. 2026 : cadran de 24 heures, 8 veilles de
// 3 heures, plusieurs veilleurs par heure sous leur vrai
// nom, mur public de requêtes d'intercession, export
// WhatsApp. La chaîne est celle du jour courant côté
// serveur (CURRENT_DATE, même convention que les rapports
// et les cotisations). Les noms affichés sont les noms
// complets en base, jamais inventés. Les identifiants des
// autres membres ne sortent pas, seul le mien est signalé
// par le drapeau mien. Les thèmes des veilles viennent du
// prototype de la maquette, ils restent à confirmer par la
// structure, VEILLES_A_CONFIRMER le dit.
//
// Ce module ne contient que des constantes et des aides
// pures, sans accès base, pour être testé sans serveur ni
// base, comme src/stories.js et src/temoignages.js. Les
// routes vivent dans server.js.

/// Nombre de créneaux dans une journée, un par heure.
export const NB_CRENEAUX = 24;

/// Première et dernière heure d'un créneau.
export const HEURE_MIN = 0;
export const HEURE_MAX = 23;

/// Longueur maximale d'un sujet de requête, en caractères.
export const SUJET_REQUETE_MAX = 500;

/// Les 8 veilles de 3 heures, noms et thèmes du prototype
/// de la maquette, à confirmer par la structure.
export const VEILLES = [
  { nom: 'Minuit', debut: 0, theme: 'Autorité spirituelle, délivrance et protection nocturne des familles' },
  { nom: 'Matin Profond', debut: 3, theme: 'Consécration, révélation prophétique et alignement des cœurs' },
  { nom: 'Aube Prophétique', debut: 6, theme: 'Louange, proclamation sur la journée et sagesse divine' },
  { nom: 'Matinée', debut: 9, theme: 'Soutien aux travailleurs, malades, soignants et percées professionnelles' },
  { nom: 'Midi', debut: 12, theme: 'Compassion, unité du corps et réconciliation' },
  { nom: 'Après-midi', debut: 15, theme: 'Persévérance, espérance et affermissement dans les épreuves' },
  { nom: 'Soir', debut: 18, theme: 'Action de grâce, apaisement et témoignages de fidélité' },
  { nom: 'Nuit', debut: 21, theme: 'Remise des fardeaux, paix profonde et couverture de la communauté' },
];

/// Vrai tant que les noms et les thèmes des veilles ne sont
/// pas validés par la structure.
export const VEILLES_A_CONFIRMER = true;

/// Veille d'une heure, 0 à 23.
export function veilleDeHeure(heure) {
  return VEILLES[Math.floor(heure / 3) % VEILLES.length];
}

/// Libellé d'un créneau, par exemple « 8h à 9h ».
export function libelleCreneau(heure) {
  const suivante = (heure + 1) % 24;
  return `${heure}h à ${suivante}h`;
}

/// Vrai quand l'heure est un créneau valide, 0 à 23.
export function heureValide(heure) {
  return Number.isInteger(heure) && heure >= HEURE_MIN && heure <= HEURE_MAX;
}

/// Heure normalisée depuis le corps de la requête : l'entier
/// quand il est valide, null sinon. Une chaîne de chiffres est
/// acceptée, comme l'envoie un formulaire.
export function normaliserHeure(valeur) {
  if (typeof valeur === 'string' && valeur.trim() !== '') {
    const nombre = Number(valeur);
    return Number.isInteger(nombre) ? nombre : null;
  }
  return Number.isInteger(valeur) ? valeur : null;
}

/// Vrai quand la chaîne est un jour AAAA-MM-JJ réel, par
/// exemple 2026-11-21. Le mois et le jour doivent exister,
/// 2026-02-30 est refusé.
export function jourValide(jour) {
  if (typeof jour !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(jour);
  if (!m) return false;
  const annee = Number(m[1]);
  const mois = Number(m[2]);
  const quantieme = Number(m[3]);
  if (mois < 1 || mois > 12 || quantieme < 1 || quantieme > 31) return false;
  const d = new Date(Date.UTC(annee, mois - 1, quantieme));
  return (
    d.getUTCFullYear() === annee &&
    d.getUTCMonth() === mois - 1 &&
    d.getUTCDate() === quantieme
  );
}

/// Jour normalisé depuis la demande : la chaîne quand elle
/// est un jour AAAA-MM-JJ réel, null sinon. Une chaîne vide
/// vaut absence, comme pour l'heure.
export function normaliserJour(valeur) {
  if (typeof valeur !== 'string' || valeur.trim() === '') return null;
  return jourValide(valeur) ? valeur : null;
}

/// Vrai quand le jour demandé est avant le jour de référence,
/// les deux en AAAA-MM-JJ : la comparaison de chaînes suffit.
/// Un jour passé est en lecture seule, on ne peut ni
/// s'inscrire ni se retirer dessus.
export function jourPasse(jour, aujourdHui) {
  return jour < aujourdHui;
}

/// Refus d'engagement, null quand tout est bon. La double
/// inscription au même créneau est vérifiée par l'appelant
/// en base, jamais ici. Le jour, quand il est fourni, doit
/// être un jour AAAA-MM-JJ réel.
export function validerEngagement({ heure, jour }) {
  const h = normaliserHeure(heure);
  if (h == null || !heureValide(h)) return { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' };
  if (jour != null && jour !== '' && normaliserJour(jour) == null) {
    return { statut: 400, message: 'Jour invalide : un jour AAAA-MM-JJ.' };
  }
  return null;
}

/// Refus de dépôt de requête, null quand tout est bon. Le
/// sujet vient du corps, l'heure aussi. Le nom n'arrive
/// jamais du client, le serveur le prend dans la fiche du
/// membre connecté.
export function validerRequete({ sujet, heure }) {
  const h = normaliserHeure(heure);
  if (h == null || !heureValide(h)) return { statut: 400, message: 'Créneau invalide : une heure de 0 à 23.' };
  const texte = typeof sujet === 'string' ? sujet.trim() : '';
  if (texte === '') return { statut: 400, message: 'Écrivez votre sujet de prière.' };
  if (texte.length > SUJET_REQUETE_MAX) return { statut: 400, message: 'Sujet trop long : 500 caractères au plus.' };
  return null;
}

/// Forme publique d'un veilleur : son nom complet en base
/// et rien d'autre. [membreIdMoi] désigne l'appelant, seul
/// signalé par le drapeau mien, l'identifiant ne sort pas.
export function formaterVeilleurPublic(ligne, membreIdMoi = null) {
  return {
    nom: (ligne.nom_complet ?? '').toString().trim(),
    mien: membreIdMoi != null && ligne.membre_id != null && ligne.membre_id === membreIdMoi,
  };
}

/// Chaîne complète du jour : les 24 créneaux, de 0 h à 23 h,
/// dans l'ordre, chacun avec ses veilleurs, plusieurs par
/// heure. Un créneau libre a une liste vide.
export function chaineComplete(lignes, membreIdMoi = null) {
  const parHeure = new Map();
  for (const ligne of lignes ?? []) {
    if (heureValide(ligne.heure)) {
      if (!parHeure.has(ligne.heure)) parHeure.set(ligne.heure, []);
      parHeure.get(ligne.heure).push(formaterVeilleurPublic(ligne, membreIdMoi));
    }
  }
  const creneaux = [];
  for (let heure = HEURE_MIN; heure <= HEURE_MAX; heure += 1) {
    creneaux.push({ heure, veilleurs: parHeure.get(heure) ?? [] });
  }
  return creneaux;
}

/// Nombre d'heures couvertes sur 24, pour l'en-tête. Une
/// heure est couverte quand elle a au moins un veilleur.
export function compterCouverts(creneaux) {
  return (creneaux ?? []).filter((c) => (c.veilleurs ?? []).length > 0).length;
}

/// Heures où l'appelant est inscrit, pour « Mes heures de
/// veille ».
export function mesHeuresChaine(creneaux) {
  return (creneaux ?? [])
    .filter((c) => (c.veilleurs ?? []).some((v) => v.mien))
    .map((c) => c.heure);
}

/// Forme publique d'une requête d'intercession : son
/// identifiant, le nom complet de son auteur en base, son
/// sujet, son heure et sa date. [membreIdMoi] désigne
/// l'appelant, seul signalé par le drapeau mienne.
export function formaterRequetePublique(ligne, membreIdMoi = null) {
  return {
    id: ligne.id ?? null,
    nom: (ligne.nom_complet ?? '').toString().trim(),
    sujet: (ligne.sujet ?? '').toString(),
    heure: ligne.heure,
    cree_le: ligne.cree_le ?? null,
    mienne: membreIdMoi != null && ligne.membre_id != null && ligne.membre_id === membreIdMoi,
  };
}

/// Texte de l'export WhatsApp, même forme que la maquette :
/// titre, couverture, puis chaque veille avec ses heures
/// couvertes et leurs veilleurs. [creneaux] est la chaîne
/// complète, telle que chaineComplete la rend. Sans
/// inscription, une phrase d'invitation à la place.
export function texteExportWhatsApp(creneaux) {
  const liste = creneaux ?? [];
  const couverts = compterCouverts(liste);
  const lignes = [];
  lignes.push('CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE');
  lignes.push(`Couverture, ${couverts} heures sur 24, soit ${Math.round((couverts / 24) * 100)} pour cent.`);
  lignes.push('');
  let aucune = true;
  for (const veille of VEILLES) {
    const rangees = [];
    for (let h = veille.debut; h < veille.debut + 3; h += 1) {
      const creneau = liste[h] ?? { veilleurs: [] };
      if ((creneau.veilleurs ?? []).length > 0) {
        rangees.push(`${String(h).padStart(2, '0')}h à ${String((h + 1) % 24).padStart(2, '0')}h, ${creneau.veilleurs.map((v) => v.nom).join(', ')}`);
        aucune = false;
      }
    }
    if (rangees.length > 0) {
      lignes.push(`Veille de ${veille.nom} (${String(veille.debut).padStart(2, '0')}h à ${String((veille.debut + 3) % 24).padStart(2, '0')}h)`);
      for (const rangee of rangees) lignes.push(`  ${rangee}`);
    }
  }
  if (aucune) {
    lignes.push('Aucune inscription pour le moment. Choisissez votre heure et rejoignez la chaîne.');
  }
  return lignes.join('\n');
}
