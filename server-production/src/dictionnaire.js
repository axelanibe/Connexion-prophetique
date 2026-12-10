// Dictionnaire et personnages bibliques, 9 déc. 2026, maquette
// validée : contenu servi par le serveur, synchronisé par les
// membres, publié aussitôt par la structure. Aucun texte
// inventé : le contenu initial vient de la migration des
// entrées existantes, voir tools/generer_seed_dictionnaire.py
// et server-production/src/dictionnaire_seed.js. Les 5 mots et
// 5 personnages d'exemple de la maquette ne sont jamais
// recopiés : le serveur démarre avec le contenu migré, rien
// d'autre.
//
// Clé unique des mots : (mot, strong). 12 mots existent en
// hébreu et en grec sous le même libellé français, par exemple
// Grâce H2580 et Grâce G5485 : une clé sur le mot seul
// perdrait la variante grecque. La fusion ne regroupe que les
// doublons exacts, même mot et même Strong, la référence du
// livre est gardée quand elle existe.
import { z } from 'zod';

export const LANGUES_ORIGINE = ['Grec', 'Hébreu', 'Araméen', 'Latin'];

export const COLONNES_MOT =
  'id, mot, langue_origine, translitteration, ecriture_originale, definition, reference, strong, livre, source, cree_par, cree_le, modifie_le';

export const COLONNES_PERSONNAGE =
  'id, nom, periode, livre_principal, resume, lecon, detail, reference, ancien_testament, femme, source, cree_par, cree_le, modifie_le';

export const MIGRATION_DICTIONNAIRE = `
CREATE TABLE IF NOT EXISTS dictionnaire_mots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mot text NOT NULL,
  langue_origine text NOT NULL DEFAULT '' CHECK (langue_origine IN ('', 'Grec', 'Hébreu', 'Araméen', 'Latin')),
  translitteration text NOT NULL DEFAULT '',
  ecriture_originale text NOT NULL DEFAULT '',
  definition text NOT NULL,
  reference text NOT NULL DEFAULT '',
  strong text NOT NULL DEFAULT '',
  livre text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT 'serveur' CHECK (source IN ('local', 'serveur')),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_dictionnaire_mot_strong UNIQUE (mot, strong)
)`;

export const MIGRATION_PERSONNAGES = `
CREATE TABLE IF NOT EXISTS personnages_bibliques (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL,
  periode text NOT NULL DEFAULT '',
  livre_principal text NOT NULL DEFAULT '',
  resume text NOT NULL,
  lecon text NOT NULL DEFAULT '',
  detail jsonb NOT NULL DEFAULT '{}'::jsonb,
  reference text NOT NULL DEFAULT '',
  ancien_testament boolean NOT NULL DEFAULT true,
  femme boolean NOT NULL DEFAULT false,
  source text NOT NULL DEFAULT 'serveur' CHECK (source IN ('local', 'serveur')),
  cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_personnages_nom UNIQUE (nom)
)`;

// Langue d'origine depuis le numéro Strong : H pour l'hébreu,
// G pour le grec. Un Strong composé, H1984 + H3050, commence
// par H, il est hébreu.
export function langueOrigineDepuisStrong(strong) {
  const s = String(strong ?? '').trim();
  if (s.startsWith('H')) return 'Hébreu';
  if (s.startsWith('G')) return 'Grec';
  return '';
}

// Mapping d'une entrée DictEntry, champs french, hebrew,
// transliteration, meaningFr, reference, strong, book, vers
// une ligne dictionnaire_mots. La langue vient du Strong.
export function motDepuisEntreeDict(entree) {
  const fort = String(entree?.strong ?? '');
  return {
    mot: String(entree?.french ?? '').trim(),
    langue_origine: langueOrigineDepuisStrong(fort),
    translitteration: String(entree?.transliteration ?? ''),
    ecriture_originale: String(entree?.hebrew ?? ''),
    definition: String(entree?.meaningFr ?? ''),
    reference: String(entree?.reference ?? ''),
    strong: fort,
    livre: String(entree?.book ?? ''),
    source: 'local',
  };
}

// Fusion des 48 mots essentiels et des 66 mots par livre :
// même mot et même Strong fusionnent, la référence du livre
// est gardée quand elle existe. Même mot, Strong différent,
// deux lignes distinctes, hébreu et grec.
export function fusionnerMotsDictionnaire(essentiels, parLivre) {
  const parCle = new Map();
  for (const entree of [...(essentiels ?? []), ...(parLivre ?? [])]) {
    const mot = motDepuisEntreeDict(entree);
    const cle = `${mot.mot}\u0000${mot.strong}`;
    const precedent = parCle.get(cle);
    if (!precedent) {
      parCle.set(cle, mot);
      continue;
    }
    if (!precedent.livre && mot.livre) precedent.livre = mot.livre;
    if (!precedent.reference && mot.reference) precedent.reference = mot.reference;
  }
  return [...parCle.values()].sort((a, b) =>
    a.mot.toLowerCase().localeCompare(b.mot.toLowerCase(), 'fr') || a.strong.localeCompare(b.strong),
  );
}

// Premier livre cité dans une référence, par exemple Genèse
// pour « Genèse 6 à 9 », 2 Samuel pour « 2 Samuel 11 et 12 »,
// Jean pour « Jean 1:35-42 ; Matthieu 4:18-20 ». Sans chiffre,
// la référence jusqu'au premier point-virgule.
export function premierLivreReference(reference) {
  const ref = String(reference ?? '').trim();
  const m = /^(\d?\s?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\- ]*?)\s*\d/.exec(ref);
  if (m) return m[1].replace(/\s+/g, ' ').trim();
  return ref.split(';')[0].trim();
}

const blocEtude = (b) => ({
  titre: String(b?.titre ?? ''),
  texte: String(b?.texte ?? ''),
  reference: String(b?.reference ?? ''),
});

// Mapping d'une fiche FichePersonnage vers une ligne
// personnages_bibliques. Leçon principale : titre de la
// première leçon quand elle existe, vide sinon, jamais
// inventée. Période : vide, la fiche ne la donne pas, la
// structure pourra la remplir dans le formulaire admin.
// Le détail jsonb préserve le contenu riche de la fiche.
export function personnageDepuisFiche(fiche) {
  const lecons = (fiche?.lecons ?? []).map(blocEtude);
  return {
    nom: String(fiche?.nom ?? '').trim(),
    periode: '',
    livre_principal: premierLivreReference(fiche?.reference ?? ''),
    resume: String(fiche?.resume ?? ''),
    lecon: lecons.length > 0 ? lecons[0].titre : '',
    reference: String(fiche?.reference ?? ''),
    ancien_testament: fiche?.ancienTestament !== false,
    femme: fiche?.femme === true,
    detail: {
      role: String(fiche?.role ?? ''),
      significationNom: String(fiche?.significationNom ?? ''),
      reperes: (fiche?.reperes ?? []).map(blocEtude),
      histoire: (fiche?.histoire ?? []).map(blocEtude),
      titreRetient: String(fiche?.titreRetient ?? ''),
      retient: (fiche?.retient ?? []).map(blocEtude),
      lecons,
      questions: [...(fiche?.questions ?? [])],
      planLecture: (fiche?.planLecture ?? []).map((j) => ({
        jour: j?.jour ?? 0,
        texte: String(j?.texte ?? ''),
      })),
      verset: String(fiche?.verset ?? ''),
      referenceVerset: String(fiche?.referenceVerset ?? ''),
      priere: String(fiche?.priere ?? ''),
      volume: fiche?.volume ?? 1,
      deuterocanonique: fiche?.deuterocanonique === true,
    },
    source: 'local',
  };
}

export const schemaMotDictionnaire = z.object({
  mot: z.string().trim().min(1).max(120),
  langue_origine: z.enum(LANGUES_ORIGINE),
  translitteration: z.string().trim().max(120).optional().default(''),
  ecriture_originale: z.string().trim().max(120).optional().default(''),
  definition: z.string().trim().min(1).max(5000),
  reference: z.string().trim().max(200).optional().default(''),
  strong: z.string().trim().max(40).optional().default(''),
  livre: z.string().trim().max(120).optional().default(''),
});

export const schemaPersonnageBiblique = z.object({
  nom: z.string().trim().min(1).max(120),
  periode: z.string().trim().max(200).optional().default(''),
  livre_principal: z.string().trim().max(120).optional().default(''),
  resume: z.string().trim().min(1).max(5000),
  lecon: z.string().trim().max(500).optional().default(''),
  detail: z.record(z.any()).optional().default({}),
  reference: z.string().trim().max(300).optional().default(''),
  ancien_testament: z.boolean().optional().default(true),
  femme: z.boolean().optional().default(false),
});

export function validerMotDictionnaire(corps) {
  return schemaMotDictionnaire.parse(corps ?? {});
}

export function validerPersonnageBiblique(corps) {
  return schemaPersonnageBiblique.parse(corps ?? {});
}

// Filtre de synchronisation incrémentale : lignes créées ou
// modifiées après l'horodatage donné. Un horodatage invalide
// ou absent donne la liste complète, repli prévu par le plan.
export function filtrerDepuis(lignes, depuis) {
  if (!depuis) return [...(lignes ?? [])];
  const borne = new Date(depuis);
  if (Number.isNaN(borne.getTime())) return [...(lignes ?? [])];
  return (lignes ?? []).filter((ligne) => {
    const cree = new Date(ligne?.cree_le ?? ligne?.modifie_le ?? 0);
    return cree > borne;
  });
}

// Seed idempotent, une seule fois : quand la table est vide,
// les lignes migrées sont insérées, ON CONFLICT DO NOTHING
// en ceinture. Une table non vide n'est jamais réensemencée :
// une suppression par la structure n'est pas annulée au
// redémarrage suivant. Une table vidée entièrement retrouve
// le contenu migré au prochain démarrage.
export async function semerDictionnaireSiVide(q, mots, personnages) {
  const nbMots = Number((await q('SELECT COUNT(*)::int AS n FROM dictionnaire_mots')).rows[0]?.n ?? 0);
  if (nbMots === 0) {
    for (const mot of mots ?? []) {
      await q(
        `INSERT INTO dictionnaire_mots (mot, langue_origine, translitteration, ecriture_originale, definition, reference, strong, livre, source)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (mot, strong) DO NOTHING`,
        [mot.mot, mot.langue_origine, mot.translitteration, mot.ecriture_originale, mot.definition, mot.reference, mot.strong, mot.livre, mot.source],
      );
    }
  }
  const nbPersonnages = Number((await q('SELECT COUNT(*)::int AS n FROM personnages_bibliques')).rows[0]?.n ?? 0);
  if (nbPersonnages === 0) {
    for (const personnage of personnages ?? []) {
      await q(
        `INSERT INTO personnages_bibliques (nom, periode, livre_principal, resume, lecon, detail, reference, ancien_testament, femme, source)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT (nom) DO NOTHING`,
        [personnage.nom, personnage.periode, personnage.livre_principal, personnage.resume, personnage.lecon, JSON.stringify(personnage.detail ?? {}), personnage.reference, personnage.ancien_testament, personnage.femme, personnage.source],
      );
    }
  }
  return { mots: nbMots === 0 ? (mots ?? []).length : 0, personnages: nbPersonnages === 0 ? (personnages ?? []).length : 0 };
}
