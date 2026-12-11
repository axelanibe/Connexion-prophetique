// Inscription au camp pour plusieurs personnes, lot 6,
// 11 déc. 2026 : la première personne est le membre connecté,
// chaque personne supplémentaire est un bénéficiaire offert.
// Aides pures, sans accès base, testées sans serveur, comme
// camp_planning.js. Le serveur reste seul juge des montants :
// il relit le tarif, les paiements déjà confirmés et le reste
// de chaque personne, puis il écrit le plan en transaction.

export const NB_ECHEANCES_CAMP = 6;
export const MAX_PERSONNES_CAMP = 10;

// Montant d'une échéance pour un montant dû donné. Les cinq
// premières prennent la part entière, la sixième prend le
// reste, pour que les six échéances égalent exactement le dû.
// Exemple du lot : 45 000 FCFA pour trois personnes au tarif
// de 15 000, six échéances de 7 500 FCFA.
export function montantEcheanceCamp(montantDu, numero) {
  const du = Math.max(0, Math.trunc(montantDu ?? 0));
  const n = Math.trunc(numero ?? 0);
  if (du <= 0 || n < 1 || n > NB_ECHEANCES_CAMP) return 0;
  if (n >= NB_ECHEANCES_CAMP) {
    return du - (NB_ECHEANCES_CAMP - 1) * Math.floor(du / NB_ECHEANCES_CAMP);
  }
  return Math.floor(du / NB_ECHEANCES_CAMP);
}

// Reste à payer d'une personne : tarif moins paiements déjà
// confirmés pour elle, jamais sous zéro. Un bénéficiaire déjà
// inscrit qui paie en plusieurs fois ne doit que son reste.
// Une demande en attente ne réduit jamais le reste, car aucun
// paiement n'est payé sans preuve de validation.
export function resteAPayerCamp(tarifFcfa, dejaConfirmeFcfa) {
  const tarif = Math.max(0, Math.trunc(tarifFcfa ?? 0));
  const confirme = Math.max(0, Math.trunc(dejaConfirmeFcfa ?? 0));
  return Math.max(0, tarif - confirme);
}

// Contact d'un bénéficiaire, forme de comparaison : e-mail en
// minuscules, téléphone nettoyé des espaces et séparateurs,
// 00 initial remplacé par +, 0 de tronc après +225 retiré.
// Même règle que le don de camp existant, pour que le don en
// attente s'attache au compte créé plus tard avec ce contact.
export function normaliserContactBeneficiaire(contact) {
  const brut = String(contact ?? '').trim();
  if (brut.includes('@')) return brut.toLowerCase();
  let v = brut.replace(/[\s\-.()]/g, '');
  if (v.startsWith('00')) v = `+${v.slice(2)}`;
  if (v.startsWith('+2250')) v = `+225${v.slice(5)}`;
  return v;
}

export function contactBeneficiaireValide(contact) {
  const brut = String(contact ?? '').trim();
  if (brut.length < 6 || brut.length > 120) return false;
  if (brut.includes('@')) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(brut);
  }
  const chiffres = brut.replace(/\D/g, '');
  return chiffres.length >= 8 && chiffres.length <= 15;
}

// Validation des bénéficiaires avant toute écriture. Rend
// null si tout va bien, sinon { statut, message }. Les
// bénéficiaires doivent être distincts entre eux, par contact
// normalisé. Le contrôle « pas soi-même » et « même personne
// par e-mail et par téléphone » demande la base, il reste
// dans server.js, après résolution de chaque contact.
export function validerBeneficiairesCamp(beneficiaires, participants) {
  const liste = beneficiaires ?? [];
  if (!Array.isArray(liste)) {
    return { statut: 400, message: 'Liste des bénéficiaires invalide.' };
  }
  if (liste.length > MAX_PERSONNES_CAMP - 1) {
    return {
      statut: 400,
      message: `Nombre de personnes limité à ${MAX_PERSONNES_CAMP}.`,
    };
  }
  if (participants != null) {
    const n = Math.trunc(participants);
    if (n < 1 || n > MAX_PERSONNES_CAMP) {
      return {
        statut: 400,
        message: `Nombre de personnes limité à ${MAX_PERSONNES_CAMP}.`,
      };
    }
    if (n !== liste.length + 1) {
      return {
        statut: 400,
        message:
          'Chaque personne supplémentaire doit avoir son bénéficiaire, avec nom et numéro ou e-mail.',
      };
    }
  }
  const contacts = new Set();
  for (const b of liste) {
    const nom = String(b?.nom ?? '').trim();
    const contact = String(b?.contact ?? '').trim();
    if (nom.length < 2 || nom.length > 120) {
      return {
        statut: 400,
        message: 'Indiquez le nom de chaque bénéficiaire.',
      };
    }
    if (!contactBeneficiaireValide(contact)) {
      return {
        statut: 400,
        message:
          'Indiquez un numéro ou un e-mail valide pour chaque bénéficiaire.',
      };
    }
    const message = String(b?.message ?? '').trim();
    if (message.length > 500) {
      return { statut: 400, message: 'Message du bénéficiaire trop long.' };
    }
    const cle = normaliserContactBeneficiaire(contact);
    if (contacts.has(cle)) {
      return {
        statut: 409,
        message: 'Chaque bénéficiaire doit être une personne distincte.',
      };
    }
    contacts.add(cle);
  }
  return null;
}

// Prochaine échéance d'un plan : le plus petit numéro de 1 à
// 6 qui n'est pas confirmé pour toutes les lignes dues. Une
// ligne sans montant dû, par exemple un offrant déjà payé en
// entier, ne bloque aucune échéance. Rend null quand les six
// échéances sont confirmées partout.
// lignes : [{ id, montant_du }]
// confirmes : Set de clés « ligneId:numero »
export function prochaineEcheanceCamp(lignes, confirmes) {
  const dues = (lignes ?? []).filter((l) => (l.montant_du ?? 0) > 0);
  if (dues.length === 0) return null;
  for (let numero = 1; numero <= NB_ECHEANCES_CAMP; numero++) {
    const manque = dues.some((l) => !confirmes.has(`${l.id}:${numero}`));
    if (manque) return numero;
  }
  return null;
}

// Total d'une échéance du plan, somme des parts de chaque
// ligne due. Exemple : trois lignes de 15 000, échéance de
// 7 500 FCFA.
export function totalEcheanceCamp(lignes, numero) {
  return (lignes ?? []).reduce(
    (somme, l) => somme + montantEcheanceCamp(l.montant_du ?? 0, numero),
    0,
  );
}
