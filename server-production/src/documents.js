// Documents institutionnels, version 2, 9 déc. 2026 : règles
// pures, sans base, pour être testées sans serveur. Les routes
// de server.js utilisent ces mêmes fonctions, jamais une copie.

// Référence officielle, BN-AAAA-NNN, par exemple BN-2026-042.
export function referenceDocument(annee, numero) {
  return `BN-${annee}-${String(numero).padStart(3, '0')}`;
}

// Visibilité d'un document, mêmes règles que la liste SQL :
// l'administrateur général voit tout ; un administrateur
// d'établissement sans fonction clé garde le comportement
// d'avant, il voit tout son périmètre ; avec la fonction
// éditeur ou responsable, il voit tout son périmètre,
// brouillons et bureau compris ; avec une autre fonction, ou
// un simple membre, il voit seulement les documents publiés
// pour les membres, dans son établissement. utilisateur porte
// role, fad (fonction clé, null ou vide quand il n'y en a
// aucune) et eid (établissement de l'utilisateur, null quand
// il n'y en a aucun).
export function documentVisible(utilisateur, doc) {
  if (utilisateur.role === 'admin_general') return true;
  if (utilisateur.role !== 'admin_etablissement') {
    return (
      doc.statut === 'publie' &&
      doc.visibilite === 'membres' &&
      (!doc.etablissement_id || doc.etablissement_id === utilisateur.eid)
    );
  }
  if (doc.etablissement_id && doc.etablissement_id !== utilisateur.eid) return false;
  if (utilisateur.fad == null || utilisateur.fad === '') return true;
  if (utilisateur.fad === 'editeur' || utilisateur.fad === 'responsable') return true;
  return doc.statut === 'publie' && doc.visibilite === 'membres';
}

// Découpe du contenu rédigé en blocs, mêmes marqueurs que
// l'application : `## ` pour un titre de section, `- ` pour
// une puce, `> DÉCISION ADOPTÉE : ` pour l'encadré de
// décision, le reste en paragraphes. Les lignes vides sont
// ignorées, jamais rendues.
export function decouperContenuDocument(contenu) {
  const blocs = [];
  for (const brute of String(contenu ?? '').split('\n')) {
    const ligne = brute.trim();
    if (!ligne) continue;
    if (ligne.startsWith('## ')) {
      blocs.push({ kind: 'h2', texte: ligne.slice(3).trim() });
    } else if (ligne.startsWith('- ')) {
      blocs.push({ kind: 'puce', texte: ligne.slice(2).trim() });
    } else if (ligne.startsWith('> DÉCISION ADOPTÉE :')) {
      blocs.push({
        kind: 'decision',
        texte: ligne.slice('> DÉCISION ADOPTÉE :'.length).trim(),
      });
    } else if (ligne.startsWith('> ')) {
      blocs.push({ kind: 'decision', texte: ligne.slice(2).trim() });
    } else {
      blocs.push({ kind: 'paragraphe', texte: ligne });
    }
  }
  return blocs;
}

// Découpe d'une ligne en segments gras et italiques, mêmes
// marqueurs que l'application : **...** pour le gras,
// _..._ pour l'italique.
export function decouperRiche(ligne) {
  const segments = [];
  const motif = /(\*\*[^*]+\*\*|_[^_]+_)/g;
  let dernier = 0;
  for (const m of String(ligne).matchAll(motif)) {
    if (m.index > dernier) {
      segments.push({ texte: ligne.slice(dernier, m.index), gras: false, italique: false });
    }
    const brut = m[0];
    if (brut.startsWith('**')) {
      segments.push({ texte: brut.slice(2, -2), gras: true, italique: false });
    } else {
      segments.push({ texte: brut.slice(1, -1), gras: false, italique: true });
    }
    dernier = m.index + brut.length;
  }
  if (dernier < ligne.length) {
    segments.push({ texte: ligne.slice(dernier), gras: false, italique: false });
  }
  return segments.filter((s) => s.texte.length > 0);
}
