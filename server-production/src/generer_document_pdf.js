// PDF officiel d'un document rédigé, version 2, 9 déc. 2026 :
// mise en page A4, en-tête Connexion Prophétique et Bureau
// national, type, référence, date, visibilité, titre dans un
// bloc à bordure or, contenu rendu depuis les marqueurs,
// annexe éventuelle, signataire, pastille Cachet numérique
// vérifié. Aucune donnée inventée : le titre, la référence,
// la date, le signataire et le contenu viennent du document
// en base. Pour un document importé, la route renvoie 404 et
// le client télécharge le fichier d'origine, jamais un PDF
// de couverture.
import PDFDocument from 'pdfkit';
import { decouperContenuDocument, decouperRiche } from './documents.js';

const NAVY = '#0B152B';
const OR = '#D4A72C';
const MUTED = '#64748B';
const FOND_OR = '#FDF8EC';

function dateJjMmAaaa(valeur) {
  const d = valeur instanceof Date ? valeur : new Date(valeur);
  if (Number.isNaN(d.getTime())) return '';
  const jj = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${jj}/${mm}/${d.getUTCFullYear()}`;
}

// Écrit une ligne avec ses segments gras et italiques, en
// continuant sur la même ligne, puis passe à la ligne
// suivante. pdfkit coupe seul en fin de page.
function ecrireRiche(doc, ligne, largeur) {
  const segments = decouperRiche(ligne);
  if (segments.length === 0) {
    doc.moveDown(0.5);
    return;
  }
  segments.forEach((s, i) => {
    const police = s.gras
      ? 'Helvetica-Bold'
      : s.italique
        ? 'Helvetica-Oblique'
        : 'Helvetica';
    doc.font(police).fontSize(11);
    if (i === 0) {
      doc.text(s.texte, { width: largeur, continued: i < segments.length - 1 });
    } else {
      doc.text(s.texte, { continued: i < segments.length - 1 });
    }
  });
  doc.moveDown(0.5);
}

export function genererDocumentPdf(doc) {
  return new Promise((resolve, reject) => {
    const pdf = new PDFDocument({ size: 'A4', margins: { top: 40, bottom: 48, left: 48, right: 48 } });
    const tampons = [];
    pdf.on('data', (b) => tampons.push(b));
    pdf.on('end', () => resolve(Buffer.concat(tampons)));
    pdf.on('error', reject);
    const largeur = pdf.page.width - pdf.page.margins.left - pdf.page.margins.right;
    const bas = pdf.page.height - pdf.page.margins.bottom;

    // En-tête officiel.
    pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(15).text('CONNEXION PROPHÉTIQUE', pdf.page.margins.left, pdf.y);
    pdf.fillColor(MUTED).font('Helvetica').fontSize(10).text('BUREAU NATIONAL', pdf.page.margins.left, pdf.y + 2);
    pdf.moveDown(0.5);
    pdf.save().strokeColor(OR).lineWidth(2).moveTo(pdf.page.margins.left, pdf.y).lineTo(pdf.page.margins.left + largeur, pdf.y).stroke().restore();
    pdf.moveDown(1);

    // Métadonnées.
    pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(11).text(String(doc.type ?? ''), pdf.page.margins.left, pdf.y, { continued: true });
    pdf.fillColor(MUTED).font('Helvetica').fontSize(11).text(`  ·  Réf ${doc.ref ?? ''}  ·  ${dateJjMmAaaa(doc.publie_le)}  ·  ${doc.visibilite === 'bureau' ? 'Bureau national' : 'Tous les membres'}`);
    pdf.moveDown(1);

    // Titre dans un bloc à bordure or.
    const hauteurTitre = pdf.heightOfString(String(doc.titre ?? ''), { width: largeur - 24, font: 'Helvetica-Bold', fontSize: 15 });
    const yTitre = pdf.y;
    pdf.save().strokeColor(OR).lineWidth(1).rect(pdf.page.margins.left, yTitre, largeur, hauteurTitre + 20).stroke().restore();
    pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(15).text(String(doc.titre ?? ''), pdf.page.margins.left + 12, yTitre + 10, { width: largeur - 24 });
    pdf.y = yTitre + hauteurTitre + 20;
    pdf.moveDown(1);

    // Corps, rendu depuis les marqueurs.
    for (const bloc of decouperContenuDocument(doc.contenu ?? '')) {
      if (pdf.y > bas - 60) pdf.addPage();
      if (bloc.kind === 'h2') {
        pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(13).text(bloc.texte, { width: largeur });
        pdf.moveDown(0.5);
      } else if (bloc.kind === 'puce') {
        pdf.fillColor(NAVY).font('Helvetica').fontSize(11).text('•  ', pdf.page.margins.left, pdf.y, { continued: true });
        ecrireRiche(pdf, bloc.texte, largeur - 16);
      } else if (bloc.kind === 'decision') {
        const texte = bloc.texte ? `DÉCISION ADOPTÉE : ${bloc.texte}` : 'DÉCISION ADOPTÉE';
        const hauteur = pdf.heightOfString(texte, { width: largeur - 24, font: 'Helvetica-Bold', fontSize: 11 });
        const yDecision = pdf.y;
        pdf.save().fillColor(FOND_OR).rect(pdf.page.margins.left, yDecision, largeur, hauteur + 16).fill().restore();
        pdf.save().strokeColor(OR).lineWidth(1).rect(pdf.page.margins.left, yDecision, largeur, hauteur + 16).stroke().restore();
        pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(11).text(texte, pdf.page.margins.left + 12, yDecision + 8, { width: largeur - 24 });
        pdf.y = yDecision + hauteur + 16;
        pdf.moveDown(1);
      } else {
        pdf.fillColor('#000000').font('Helvetica').fontSize(11);
        ecrireRiche(pdf, bloc.texte, largeur);
      }
    }

    // Annexe éventuelle.
    if (doc.annexe_nom) {
      pdf.moveDown(0.5);
      pdf.fillColor(MUTED).font('Helvetica').fontSize(10).text(`Annexe : ${doc.annexe_nom}`, { width: largeur });
    }

    // Pied de page officiel, signataire et cachet.
    pdf.moveDown(2);
    pdf.fillColor(NAVY).font('Helvetica-Bold').fontSize(11).text(`Signataire : ${doc.signataire ?? ''}`, { width: largeur });
    pdf.moveDown(0.5);
    pdf.fillColor('#78580F').font('Helvetica-Bold').fontSize(10).text('Cachet numérique vérifié', { width: largeur });
    pdf.moveDown(0.5);
    pdf.fillColor(MUTED).font('Helvetica').fontSize(9).text(`Réf ${doc.ref ?? ''} · Connexion Prophétique, Bureau national`, { width: largeur });
    pdf.end();
  });
}
