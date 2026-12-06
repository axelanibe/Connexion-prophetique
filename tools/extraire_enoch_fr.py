#!/usr/bin/env python3
"""Extrait le livre d'Hénoch en français du PDF fourni par Axel en
données Dart.

Source : ~/workspace/user/files/Henoch.pdf
Le livre d'Hénoch, traduit sur le texte éthiopien par François
Martin, 1906, édition Arbre d'Or, Genève, février 2007. La
traduction 1906 est dans le domaine public. Texte français exact,
sans rien inventer, sans rien reformuler.

Règle d'Axel, 6 déc. 2026 : seuls les chapitres sont pris en
compte, pas les commentaires autour. Ni l'introduction sur les
doctrines, ni les notes de bas de page, ni les commentaires
éditoriaux. Le PDF s'arrête au chapitre CV (105). Martin exclut
les chapitres CVI-CVIII, appendice sans lien avec le livre,
note 363. On garde 105 chapitres, on ne source pas 106-108
ailleurs.

Méthode : pdftotext -bbox donne chaque mot avec sa hauteur.
Le texte des versets est en corps 15,9, les notes en corps
13,6, les appels de notes en corps 8 à 9,3. On ne garde que
les lignes de hauteur 14,5 et plus : les notes sont exclues
par la mise en page elle-même, sans deviner où elles sont.
Les appels de notes en exposant forment leurs propres lignes
et sont exclus aussi. Les chiffres qui restent dans le texte
sont des références ou des années, pas des appels de notes.

Structure gardée telle quelle : 105 chapitres, numérotation
globale 1 à 105 (I à CV), 6 sections (Introduction I-V, puis
les 5 parties de Martin). Les 5 parties de Martin et
l'introduction ne sont pas des livres : les chapitres se
suivent de 1 à 105.

Cas particuliers tranchés, tous vérifiés dans le texte :
- ch 22 : versets 9 à 13 imprimés en double, deux versions
  manuscrites. On garde la première version. La seconde
  version des 12 et 13, après le verset 13 principal, est
  écartée, ainsi que la fin de la variante du 11 qui la
  précède. La variante des 9, 10 et 11 est dans la note 37.
- ch 48 : le n° 3 manque, fondu dans le v2. On scinde le v2
  en deux versets à la phrase « Et avant que le soleil... ».
- ch 63 : le n° 8 manque, fondu dans le v7. On scinde le v7
  en deux versets à la phrase « Aussi dans le jour... ».
- ch 65 : le n° 5 est imprimé deux fois. La seconde
  occurrence est la suite du v6, mal numérotée : on la joint
  au v6.
- ch 74 : le verset 14 est scindé en 14a et 14b. On joint
  14a et 14b en un seul verset 14.
- ch 90 : numéros hors ordre, les v21 et v42 déplacés. On
  renumérote dans l'ordre de lecture, 41 versets. Le « 42 »
  après le v7 est une citation en note de bas de page
  (« I Mach., ii, 42 »), pas un verset.
- ch 91 : le verset 11 est imprimé entre crochets, écarté
  par Martin comme répétition. On le garde, crochets inclus.
  Le chapitre a donc 13 versets. Le total est 1022, le
  ch 90 en a 41 et non 42.
- ch 93 : les n° 12 à 14 sont en double, deux versets
  différents à chaque fois (les 6 versets déplacés du ch 91
  s'ajoutent aux 14 versets propres). On garde les deux.
  Le « 22 » final est une note de bas de page, pas un verset.
- ch 97 : le « 6 » parasite en tête est une note de bas de
  page, pas un verset.
- ch 98 : le verset 15 est imprimé sans point après le
  numéro. On l'accepte.
- Premiers versets entre crochets, numéro entre crochets :
  ch 25, 43, 59, 60, 70, 71, 81. On les garde, crochet inclus.
- Verset unique non numéroté : ch 3, 4, 35, 44. Le chapitre
  entier est un seul verset.

Usage : python3 tools/extraire_enoch_fr.py [pdf] [sortie.dart]
Par défaut, le PDF d'Axel et lib/nouveau/donnees_enoch_fr.dart.
"""
import html
import os
import re
import subprocess
import sys
import tempfile
from collections import defaultdict

PDF_DEFAUT = os.path.expanduser(
    '~/workspace/user/files/Henoch.pdf')
SORTIE_DEFAUT = 'lib/nouveau/donnees_enoch_fr.dart'

ROMAINS = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500,
           'M': 1000}

# Hauteur minimale d'une ligne de texte principal. Le texte
# des versets est en 15,9, les notes en 13,6, les appels de
# notes en 8 à 9,3, l'en-tête courant en 12,6, le numéro de
# page en 12,5.
HAUTEUR_MINIMALE = 14.5


def romain(n):
    total = 0
    precedent = 0
    for ch in reversed(n):
        valeur = ROMAINS[ch]
        if valeur < precedent:
            total -= valeur
        else:
            total += valeur
            precedent = valeur
    return total


# Fragments devant un tiret de fin de ligne qui sont des mots
# composés : on garde le tiret. Tous les autres sont des
# coupures de mots : on soude sans tiret.
PREFIXES_COMPOSES = {
    'soixante', 'quatre', 'vingt', 'cent', 'mille', 'dix',
    'là', 'ci', 'bien', 'mal', 'avant', 'après', 'contre',
    'entre', 'très', 'plus', 'moins', 'non', 'quasi', 'demi',
    'mi',
}

RE_CHAPITRE = re.compile(
    r'^\s*Chapitre\s+([IVXLCDM]+)\s*[—–-]\s*(.*)$')
RE_PARTIE = re.compile(
    r'^\s*(Ire|IIe|IIIe|IVe|Ve)\s+PARTIE\s*:\s*(.*)$')
RE_VERSET = re.compile(
    r'^\s*(\[?)([0-9]+)([ab]?)\.?\s+(.*)$')
# Ch 25 : le verset 1 est numéroté en romain « I. », seul
# endroit du livre où un verset porte un chiffre romain.
RE_VERSET_I = re.compile(r'^\s*I\.\s+(.*)$')
RE_MOT = re.compile(
    r'<word xMin="([\d.]+)" yMin="([\d.]+)" '
    r'xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>')

# Parties de Martin, titres repris de la table des matières,
# bornes en chapitres.
PARTIES = [
    ('Introduction', 1, 5),
    ('Chute des anges et assomption d\u2019Hénoch', 6, 36),
    ('Livre des paraboles', 37, 71),
    ('Livre du changement des luminaires du ciel', 72, 82),
    ('Livre des songes', 83, 90),
    ('Livre de l\u2019exhortation et de la malédiction', 91, 105),
]

# Correspondance anglais vers français, enquête du 6 déc. 2026.
# Pour chaque chapitre anglais (indice 0 à 24 dans l'ordre des
# livres), le premier chapitre français correspondant, 0 quand
# il n'y en a pas.
EN_VERS_FR = [
    1, 2, 6, 9, 14, 17, 20,      # livre 1, Veilleurs
    37, 45, 58,                  # livre 2, Paraboles
    0, 65, 67, 68,               # livre 3, Noé
    70, 72, 80, 82, 83,          # livre 4, Royaume des cieux
    91, 92, 97, 101, 0, 104,     # livre 5, Épître
]

# Scissions de versets fondus, par chapitre. Chaque entrée est
# le début exact de la seconde phrase, qui devient un verset.
SCISSIONS = {
    48: 'Et avant que le soleil et les signes fussent créés, '
        'avant que les étoiles du ciel fussent faites, son nom '
        'fut nommé devant le Seigneur des esprits.',
    63: 'Aussi dans le jour de notre affliction et de notre '
        'tribulation, il ne nous a pas sauvés, et nous ne '
        'trouvons pas de repos pour confesser que notre '
        'Seigneur est fidèle en toutes ses œuvres, et (dans) '
        'son jugement, et (dans) sa justice, et que son '
        'jugement ne fait acception de personne.',
}

# Versets attendus par chapitre, enquête du 6 déc. 2026.
# Le ch 91 en a 13 ici, le verset 11 entre crochets est gardé.
# Le ch 90 en a 41, le « 42 » après le v7 est une citation en
# note, pas un verset.
VERSETS_ATTENDUS = {
    1: 9, 2: 3, 3: 1, 4: 1, 5: 9, 6: 8, 7: 6, 8: 4, 9: 11,
    10: 22, 11: 2, 12: 6, 13: 10, 14: 25, 15: 12, 16: 3,
    17: 8, 18: 16, 19: 3, 20: 8, 21: 10, 22: 14, 23: 4,
    24: 6, 25: 7, 26: 6, 27: 5, 28: 3, 29: 2, 30: 3, 31: 3,
    32: 6, 33: 4, 34: 3, 35: 1, 36: 4, 37: 5, 38: 6, 39: 14,
    40: 10, 41: 9, 42: 3, 43: 4, 44: 1, 45: 6, 46: 8, 47: 3,
    48: 10, 49: 4, 50: 5, 51: 5, 52: 9, 53: 7, 54: 10,
    55: 4, 56: 8, 57: 3, 58: 6, 59: 3, 60: 25, 61: 13,
    62: 16, 63: 12, 64: 2, 65: 12, 66: 3, 67: 13, 68: 5,
    69: 29, 70: 4, 71: 17, 72: 37, 73: 8, 74: 17, 75: 9,
    76: 14, 77: 8, 78: 17, 79: 6, 80: 8, 81: 10, 82: 20,
    83: 11, 84: 6, 85: 10, 86: 6, 87: 4, 88: 3, 89: 77,
    90: 41, 91: 13, 92: 5, 93: 20, 94: 11, 95: 7, 96: 8,
    97: 10, 98: 15, 99: 16, 100: 13, 101: 9, 102: 11,
    103: 15, 104: 13, 105: 2,
}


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


def joindre_cesure(fin, debut):
    """Joint une ligne coupée par un tiret de fin de ligne."""
    if not fin.endswith('-'):
        return fin + ' ' + debut
    fragment = fin[:-1].rsplit(' ', 1)[-1].rsplit('\u2019', 1)[-1].lower()
    if fragment in PREFIXES_COMPOSES:
        return fin + debut
    return fin[:-1] + debut


def coller(a, b):
    """Joint deux morceaux de texte, en soudant une coupure
    de mot si le premier finit par un tiret."""
    if not a:
        return b
    if not b:
        return a
    return joindre_cesure(a, b)


def joindre_fragments(fragments):
    """Plie une liste de morceaux de texte avec la règle
    de césure."""
    resultat = ''
    for fragment in fragments:
        resultat = coller(resultat, fragment)
    return resultat.strip()


def nettoyer_ponctuation(texte):
    """Recolle la ponctuation que la jonction des mots a
    espacée. On garde l'espace française devant : ; ! ?,
    on retire l'espace devant . , » ) ] et après ( « [."""
    texte = re.sub(r'\s+([.,»)\]])', r'\1', texte)
    texte = re.sub(r'([(\u00ab\[])\s+', r'\1', texte)
    texte = re.sub(r'\s+', ' ', texte).strip()
    return texte


def lignes_principales(pdf):
    """Renvoie les lignes de texte principal du PDF, dans
    l'ordre de lecture, notes exclues. Chaque ligne est le
    texte des mots de hauteur 14,5 et plus, joints par des
    espaces. Les pages sont séparées par une ligne vide,
    qui marque un saut de page."""
    with tempfile.NamedTemporaryFile(suffix='.html', delete=False) as tmp:
        chemin_html = tmp.name
    subprocess.run(
        ['pdftotext', '-bbox', pdf, chemin_html], check=True)
    with open(chemin_html, encoding='utf-8') as f:
        document = f.read()
    os.unlink(chemin_html)
    pages = re.findall(
        r'<page width="[\d.]+" height="[\d.]+">(.*?)</page>',
        document, re.S)
    lignes = []
    for contenu in pages:
        mots = RE_MOT.findall(contenu)
        par_y = defaultdict(list)
        for x0, y0, x1, y1, texte in mots:
            par_y[round(float(y0), 1)].append(
                (float(x0), texte, float(y1) - float(y0)))
        for y in sorted(par_y):
            items = sorted(par_y[y])
            hauteur = sorted(h for _, _, h in items)[len(items) // 2]
            if hauteur < HAUTEUR_MINIMALE:
                continue
            texte = ' '.join(t for _, t, _ in items)
            texte = html.unescape(texte)
            texte = nettoyer_ponctuation(texte)
            if texte:
                lignes.append(texte)
        lignes.append('')
    return lignes


def extraire(pdf):
    lignes = lignes_principales(pdf)
    debut = next(i for i, l in enumerate(lignes)
                 if RE_CHAPITRE.match(l))
    fin = next(i for i, l in enumerate(lignes)
               if l.strip() == 'Table des matières')
    corps = lignes[debut:fin]
    chapitres = []
    chapitre = None
    vus = set()
    partie_suite = False
    tampon = []
    tampon_titre = []
    en_saut = False
    # Verset cible des lignes de suite, quand une suite doit
    # rejoindre un verset qui n'est pas le dernier (ch 74,
    # second 14, arrivé après le v15).
    verset_cible = None

    def joindre_au_verset(numero_cible, texte_suite):
        for i, (n, t) in enumerate(chapitre['versets']):
            if n == numero_cible:
                chapitre['versets'][i] = (
                    n, coller(t, texte_suite.strip()))
                return
        raise SystemExit(
            'Verset cible %d introuvable, ch %d'
            % (numero_cible, chapitre['numero']))

    def vider_tampon():
        nonlocal tampon
        if chapitre is not None and chapitre['versets'] and tampon:
            numero, texte = chapitre['versets'][-1]
            chapitre['versets'][-1] = (
                numero, joindre_fragments([texte] + tampon))
        tampon = []

    def clore_titre():
        # Les lignes avant le premier verset sont le verset 1
        # sans numéro (ch 3, 4, 35, 44). Appelé à la fin d'un
        # chapitre, quand le verset 1 numéroté n'est pas venu.
        # La suite du titre (lignes en minuscule initiale,
        # ch 44) rejoint le titre, le reste est le verset 1.
        nonlocal tampon_titre
        if chapitre is not None and tampon_titre \
                and not chapitre['versets']:
            suite_titre = []
            reste = list(tampon_titre)
            while reste and reste[0] and reste[0][0].islower():
                suite_titre.append(reste.pop(0))
            if suite_titre:
                chapitre['titre'] = coller(
                    chapitre['titre'], joindre_fragments(suite_titre))
            chapitre['versets'].append(
                (1, joindre_fragments(reste)))
            vus.add(1)
        tampon_titre = []

    for ligne in corps:
        if ligne == '':
            continue
        if ligne == 'LE LIVRE D\u2019HÉNOCH':
            continue
        if RE_PARTIE.match(ligne):
            partie_suite = True
            continue
        if partie_suite:
            if RE_VERSET.match(ligne) or RE_CHAPITRE.match(ligne):
                partie_suite = False
            else:
                continue
        m_chap = RE_CHAPITRE.match(ligne)
        if m_chap:
            clore_titre()
            vider_tampon()
            en_saut = False
            verset_cible = None
            numero = romain(m_chap.group(1))
            chapitre = {'numero': numero,
                        'titre': m_chap.group(2).strip(),
                        'versets': []}
            chapitres.append(chapitre)
            vus = set()
            continue
        if chapitre is None:
            continue
        m_verset_i = RE_VERSET_I.match(ligne)
        if m_verset_i and not chapitre['versets']:
            # Ch 25 : le verset 1 est numéroté en romain « I. ».
            # La suite du titre, s'il y en a une, rejoint le titre.
            if tampon_titre:
                chapitre['titre'] = coller(
                    chapitre['titre'], joindre_fragments(tampon_titre))
                tampon_titre = []
            chapitre['versets'].append((1, m_verset_i.group(1).strip()))
            vus.add(1)
            continue
        m_verset = RE_VERSET.match(ligne)
        if m_verset:
            crochet, numero_txt, suffixe, texte = m_verset.groups()
            numero = int(numero_txt)
            # Un nouveau verset efface la cible de suite.
            verset_cible = None
            # Lignes avant le premier verset : suite du titre
            # si le verset 1 suit, verset 1 sans numéro si le
            # verset 2 suit.
            if not chapitre['versets'] and tampon_titre:
                if numero == 1:
                    chapitre['titre'] = coller(
                        chapitre['titre'],
                        joindre_fragments(tampon_titre))
                elif numero == 2:
                    # Le tampon contient la suite du titre (lignes
                    # en minuscule initiale) puis le verset 1 sans
                    # numéro. La suite rejoint le titre, le reste
                    # est le verset 1.
                    suite_titre = []
                    reste = list(tampon_titre)
                    while reste and reste[0] and reste[0][0].islower():
                        suite_titre.append(reste.pop(0))
                    if suite_titre:
                        chapitre['titre'] = coller(
                            chapitre['titre'],
                            joindre_fragments(suite_titre))
                    chapitre['versets'].append(
                        (1, joindre_fragments(reste)))
                    vus.add(1)
                else:
                    raise SystemExit(
                        'Premier verset inattendu %d, ch %d'
                        % (numero, chapitre['numero']))
                tampon_titre = []
            # Sans point, on n'accepte que le numéro attendu.
            premier_token = ligne.split(' ', 1)[0]
            if '.' not in premier_token and not crochet:
                attendu = (chapitre['versets'][-1][0] + 1
                           if chapitre['versets'] else 1)
                if numero != attendu:
                    tampon.append(ligne)
                    continue
            if suffixe == 'b':
                # Ch 74 : 14b est la suite du 14a, joint au 14.
                if chapitre['numero'] != 74:
                    raise SystemExit(
                        'Suffixe b inattendu, ch %d'
                        % chapitre['numero'])
                joindre_au_verset(14, texte)
                verset_cible = 14
                continue
            if chapitre['numero'] in (22, 65, 74) and numero in vus:
                # Ch 22 : seconde version des 12 et 13, écartée.
                # Ch 65 : second « 5 », suite du v6, joint au v6.
                # Ch 74 : second « 14 », suite du v14, joint au
                # v14. Il arrive après le v15, on cherche le 14
                # par son numéro, pas le dernier verset.
                if chapitre['numero'] == 22:
                    tampon = []
                    en_saut = True
                elif chapitre['numero'] == 74:
                    vider_tampon()
                    joindre_au_verset(14, texte)
                    verset_cible = 14
                else:
                    vider_tampon()
                    precedent, texte_precedent = chapitre['versets'][-1]
                    chapitre['versets'][-1] = (
                        precedent,
                        coller(texte_precedent, texte.strip()))
                continue
            if en_saut:
                tampon = []
                en_saut = False
            else:
                vider_tampon()
            vus.add(numero)
            texte_final = ('[' + texte.strip()) if crochet else texte.strip()
            chapitre['versets'].append((numero, texte_final))
            continue
        if en_saut:
            tampon.append(ligne)
            continue
        if not chapitre['versets']:
            tampon_titre.append(ligne)
            continue
        if verset_cible is not None:
            joindre_au_verset(verset_cible, ligne)
            continue
        tampon.append(ligne)
    clore_titre()
    vider_tampon()
    # Scissions des versets fondus (ch 48 et 63).
    for chapitre in chapitres:
        if chapitre['numero'] not in SCISSIONS:
            continue
        debut_second = SCISSIONS[chapitre['numero']]
        nouveaux = []
        scinde = False
        for numero, texte in chapitre['versets']:
            if debut_second in texte:
                avant, apres = texte.split(debut_second, 1)
                nouveaux.append((numero, avant.strip()))
                nouveaux.append((numero, debut_second + apres))
                scinde = True
            else:
                nouveaux.append((numero, texte))
        if not scinde:
            raise SystemExit(
                'Scission introuvable, ch %d' % chapitre['numero'])
        chapitre['versets'] = nouveaux
    # Renumérotation séquentielle dans l'ordre de lecture.
    total = 0
    for chapitre in chapitres:
        chapitre['versets'] = [(i + 1, t)
                               for i, (_, t) in enumerate(
                                   chapitre['versets'])]
        total += len(chapitre['versets'])
    # Contrôles : 105 chapitres, 1 à 105, comptes par chapitre.
    if len(chapitres) != 105:
        raise SystemExit(
            'Attendu 105 chapitres, trouvé %d' % len(chapitres))
    if [c['numero'] for c in chapitres] != list(range(1, 106)):
        raise SystemExit('Chapitres non séquentiels 1 à 105')
    for chapitre in chapitres:
        attendu = VERSETS_ATTENDUS[chapitre['numero']]
        trouve = len(chapitre['versets'])
        if trouve != attendu:
            raise SystemExit(
                'Ch %d : attendu %d versets, trouvé %d'
                % (chapitre['numero'], attendu, trouve))
    if total != 1022:
        raise SystemExit('Attendu 1022 versets, trouvé %d' % total)
    return chapitres, total


def emettre(chapitres, total):
    lignes = []
    lignes.append('// Livre d\u2019Hénoch en français, 6 déc. 2026.')
    lignes.append('// Texte extrait du PDF fourni par Axel, Le livre')
    lignes.append('// d\u2019Hénoch, traduit sur le texte éthiopien par')
    lignes.append('// François Martin, 1906, édition Arbre d\u2019Or,')
    lignes.append('// Genève, 2007. La traduction 1906 est dans le')
    lignes.append('// domaine public. Texte français exact, chapitres')
    lignes.append('// seulement, sans l\u2019introduction ni les notes,')
    lignes.append('// sans rien inventer, sans rien reformuler.')
    lignes.append('// 105 chapitres, Martin exclut 106 à 108,')
    lignes.append('// appendice sans lien avec le livre. Le verset 11')
    lignes.append('// du ch 91 est gardé entre crochets, tel qu\u2019il')
    lignes.append('// est imprimé. Généré par')
    lignes.append('// tools/extraire_enoch_fr.py, ne pas retoucher')
    lignes.append('// à la main.')
    lignes.append("import 'modeles_bible.dart';")
    lignes.append('')
    lignes.append('/// Les 105 chapitres d\u2019Hénoch en français,')
    lignes.append('/// Martin 1906, numérotation globale 1 à 105.')
    lignes.append(
        '/// %d versets, chapitres seulement.' % total)
    lignes.append(
        'const List<ChapitreEnoch> chapitresEnochFr = <ChapitreEnoch>[')
    for chapitre in chapitres:
        lignes.append('  ChapitreEnoch(%s, <String>['
                      % dart_str(chapitre['titre']))
        for _, texte in chapitre['versets']:
            lignes.append('      %s,' % dart_str(texte))
        lignes.append('  ]),')
    lignes.append('];')
    lignes.append('')
    lignes.append('/// Les 6 sections d\u2019Hénoch en français :')
    lignes.append('/// l\u2019introduction puis les 5 parties de Martin,')
    lignes.append('/// avec leurs bornes en chapitres.')
    lignes.append(
        'const List<PartieEnochFr> partiesEnochFr = <PartieEnochFr>[')
    for titre, debut, fin in PARTIES:
        lignes.append('  PartieEnochFr(%s, %d, %d),'
                      % (dart_str(titre), debut, fin))
    lignes.append('];')
    lignes.append('')
    lignes.append('/// Correspondance d\u2019un chapitre anglais vers le')
    lignes.append('/// premier chapitre français, 0 quand il n\u2019y en')
    lignes.append('/// a pas. Indice 0 à 24 dans l\u2019ordre des livres.')
    lignes.append('const List<int> enochEnVersFr = <int>[')
    for i in range(0, len(EN_VERS_FR), 7):
        lignes.append('  %s,' % ', '.join(
            str(v) for v in EN_VERS_FR[i:i + 7]))
    lignes.append('];')
    lignes.append('')
    lignes.append('/// Correspondance d\u2019un chapitre français vers')
    lignes.append('/// le chapitre anglais, indice 0 à 24 dans')
    lignes.append('/// l\u2019ordre des livres, -1 quand il n\u2019y en a')
    lignes.append('/// pas. Le chapitre 103 n\u2019a pas d\u2019équivalent')
    lignes.append('/// anglais.')
    fr_vers_en = [-1] * 105
    for index_en, debut_fr in enumerate(EN_VERS_FR):
        if debut_fr == 0:
            continue
        suivants = [v for v in EN_VERS_FR[index_en + 1:] if v != 0]
        fin_fr = (suivants[0] - 1) if suivants else 105
        for chapitre_fr in range(debut_fr, fin_fr + 1):
            fr_vers_en[chapitre_fr - 1] = index_en
    # Le chapitre 103 français n'a pas d'équivalent anglais :
    # Winter passe du ch 102 au ch 108. L'inversion ci-dessus
    # l'attribue à tort au ch anglais 23, on le remet à -1.
    fr_vers_en[102] = -1
    lignes.append('const List<int> enochFrVersEn = <int>[')
    for i in range(0, len(fr_vers_en), 10):
        lignes.append('  %s,' % ', '.join(
            str(v) for v in fr_vers_en[i:i + 10]))
    lignes.append('];')
    return '\n'.join(lignes) + '\n'


def main():
    pdf = sys.argv[1] if len(sys.argv) > 1 else PDF_DEFAUT
    sortie = sys.argv[2] if len(sys.argv) > 2 else SORTIE_DEFAUT
    chapitres, total = extraire(pdf)
    with open(sortie, 'w', encoding='utf-8') as f:
        f.write(emettre(chapitres, total))
    print('%d chapitres, %d versets -> %s'
          % (len(chapitres), total, sortie))


if __name__ == '__main__':
    main()
