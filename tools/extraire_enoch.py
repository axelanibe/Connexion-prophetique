#!/usr/bin/env python3
"""Extrait le livre d'Hénoch du PDF fourni par Axel en données Dart.

Source : ~/workspace/user/files/The_Complete_Book_of_Enoch__Standard_English_Version_-_Jay_Winter.pdf
The Complete Book of Enoch, Standard English Version, Dr. Jay Winter,
2015, libre de reproduction gratuite. Texte anglais exact, sans rien
inventer, sans rien reformuler.

Structure gardée telle quelle : 5 livres, 25 chapitres, versets
numérotés dans chaque chapitre. Les extras du PDF (Mer Morte,
Livre des Géants, Testament de Salomon, références externes) ne
sont pas repris, seul le texte d'Hénoch entre dans l'application.

Usage : python3 tools/extraire_enoch.py [pdf] [sortie.dart]
Par défaut, le PDF d'Axel et lib/nouveau/donnees_enoch.dart.

Artefact d'extraction connu, 6 déc. 2026 : dans le livre 2,
chapitre 2, le numéro 31 sort en « 3l » de pdftotext (le 1 lu
comme un l). Le script le redresse en 31 quand le numéro
attendu est 31, et échoue sinon. Vérifié : le verset 30
précède, le verset 32 suit, le texte est « For wisdom is
poured out like water, and glory faileth not before Him
for evermore. »
"""
import os
import re
import subprocess
import sys
import tempfile

PDF_DEFAUT = os.path.expanduser(
    '~/workspace/user/files/The_Complete_Book_of_Enoch__Standard_English_Version_-_Jay_Winter.pdf')
SORTIE_DEFAUT = 'lib/nouveau/donnees_enoch.dart'

RE_LIVRE = re.compile(r'Book (\d+): (.+)')
RE_CHAPITRE = re.compile(r'Chapter (\d+)$')
RE_VERSET = re.compile(r'^\x0c?(\d+) (.*)$')
RE_VERSET_L = re.compile(r'^\x0c?(\d+)[lI] (.*)$')


def dart_str(s):
    out = []
    for ch in s:
        if ch == '\\':
            out.append('\\\\')
        elif ch == '"':
            out.append('\\"')
        elif ch == '$':
            out.append('\\$')
        elif ch == '\n':
            out.append('\\n')
        elif ord(ch) < 0x20:
            out.append('\\u%04x' % ord(ch))
        else:
            out.append(ch)
    return '"' + ''.join(out) + '"'


def extraire(pdf):
    with tempfile.NamedTemporaryFile(suffix='.txt', delete=False) as tmp:
        chemin_txt = tmp.name
    subprocess.run(
        ['pdftotext', '-layout', pdf, chemin_txt], check=True)
    with open(chemin_txt, encoding='utf-8') as f:
        lignes = f.read().split('\n')
    os.unlink(chemin_txt)
    debut = next(i for i, l in enumerate(lignes)
                 if l.strip() == 'Book 1: The Watchers')
    fin = next(i for i, l in enumerate(lignes)
               if 'The Dead Sea Scrolls' in l)
    corps = lignes[debut:fin]
    livres = []
    livre = None
    chapitre = None
    for brute in corps:
        ligne = brute.strip().lstrip('\x0c').strip()
        m_livre = RE_LIVRE.match(ligne)
        if m_livre:
            livre = {'titre': m_livre.group(2).strip(), 'chapitres': []}
            livres.append(livre)
            chapitre = None
            continue
        m_chap = RE_CHAPITRE.match(ligne)
        if m_chap:
            chapitre = {'numero': int(m_chap.group(1)),
                        'titre': '', 'versets': []}
            livre['chapitres'].append(chapitre)
            continue
        if chapitre is not None and chapitre['titre'] == '' and ligne:
            chapitre['titre'] = ligne
            continue
        if chapitre is None or not ligne:
            continue
        m_verset = RE_VERSET.match(brute.lstrip('\x0c'))
        if m_verset:
            chapitre['versets'].append(
                (int(m_verset.group(1)), m_verset.group(2).strip()))
            continue
        m_l = RE_VERSET_L.match(brute.lstrip('\x0c'))
        if m_l:
            attendu = len(chapitre['versets']) + 1
            numero = int(m_l.group(1) + '1')
            if numero != attendu:
                raise SystemExit(
                    'Numéro illisible %s, attendu %d' % (m_l.group(0), attendu))
            sys.stderr.write(
                'Redressé en verset %d : %s\n' % (numero, m_l.group(0)[:40]))
            chapitre['versets'].append((numero, m_l.group(2).strip()))
            continue
        # Suite d'un verset : on joint avec une espace.
        numero, texte = chapitre['versets'][-1]
        chapitre['versets'][-1] = (numero, texte + ' ' + ligne)
    # Contrôles : 5 livres, 25 chapitres, versets 1 à n sans trou.
    if len(livres) != 5:
        raise SystemExit('Attendu 5 livres, trouvé %d' % len(livres))
    total_chapitres = sum(len(l['chapitres']) for l in livres)
    if total_chapitres != 25:
        raise SystemExit(
            'Attendu 25 chapitres, trouvé %d' % total_chapitres)
    total_versets = 0
    for livre in livres:
        for chapitre in livre['chapitres']:
            numeros = [n for n, _ in chapitre['versets']]
            if numeros != list(range(1, len(numeros) + 1)):
                raise SystemExit(
                    'Versets non séquentiels, %s chap. %d : %s'
                    % (livre['titre'], chapitre['numero'], numeros[:5]))
            total_versets += len(numeros)
    return livres, total_versets


def emettre(livres, total_versets):
    lignes = []
    lignes.append('// Livre d\'Hénoch, 6 déc. 2026.')
    lignes.append('// Texte extrait du PDF fourni par Axel, The Complete')
    lignes.append('// Book of Enoch, Standard English Version, Dr. Jay')
    lignes.append('// Winter, 2015, libre de reproduction gratuite.')
    lignes.append('// Texte anglais exact, sans rien inventer, sans rien')
    lignes.append('// reformuler. Le texte anglais s\'affiche aussi en')
    lignes.append('// français, faute de texte français, choix d\'Axel')
    lignes.append('// du 6 déc. 2026. Hors des 66 livres : Hénoch')
    lignes.append('// n\'entre ni dans le commentaire des 66 livres ni')
    lignes.append('// dans les Versets à mémoriser. Généré par')
    lignes.append('// tools/extraire_enoch.py, ne pas retoucher à la main.')
    lignes.append("import 'modeles_bible.dart';")
    lignes.append('')
    lignes.append('/// Les 5 livres d\'Hénoch, 25 chapitres, '
                  '%d versets.' % total_versets)
    lignes.append('const List<LivreEnoch> livresEnoch = <LivreEnoch>[')
    for livre in livres:
        lignes.append('  LivreEnoch(%s, <ChapitreEnoch>['
                      % dart_str(livre['titre']))
        for chapitre in livre['chapitres']:
            lignes.append('    ChapitreEnoch(%s, <String>['
                          % dart_str(chapitre['titre']))
            for _, texte in chapitre['versets']:
                lignes.append('      %s,' % dart_str(texte))
            lignes.append('    ]),')
        lignes.append('  ]),')
    lignes.append('];')
    return '\n'.join(lignes) + '\n'


def main():
    pdf = sys.argv[1] if len(sys.argv) > 1 else PDF_DEFAUT
    sortie = sys.argv[2] if len(sys.argv) > 2 else SORTIE_DEFAUT
    livres, total = extraire(pdf)
    with open(sortie, 'w', encoding='utf-8') as f:
        f.write(emettre(livres, total))
    print('%d livres, %d chapitres, %d versets -> %s'
          % (len(livres),
             sum(len(l['chapitres']) for l in livres),
             total, sortie))


if __name__ == '__main__':
    main()
