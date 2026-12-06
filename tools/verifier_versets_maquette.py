# Vérification mot à mot de la maquette Versets à mémoriser contre bible.json.
# Source de vérité : assets/bible.json (FR Louis Segond 1910, EN King James).
# Usage : python3 tools/verifier_versets_maquette.py [--corriger]
# Sans --corriger : rapporte les écarts. Avec --corriger : réécrit dans la
# maquette les textes exacts de bible.json et les références EN attendues.
import json
import re
import sys

MAQUETTE = ('/home/hatch/workspace/ts-spaces/'
            'versets-a-memoriser-maquette-avant-et-apres/index.html')
BIBLE = 'assets/bible.json'

# Nom d'affichage au singulier dans la maquette -> nom dans bible.json.
LIVRE_FR = {'Psaume': 'Psaumes'}
LIVRE_EN = {'Psalm': 'Psalms'}


def norm(s):
    return re.sub(r'\s+', ' ', s.replace('\u00a0', ' ')).strip()


def extraire_data(html):
    m = re.search(r'var DATA = \[(.*?)\n      \];', html, re.S)
    if not m:
        raise SystemExit('Bloc DATA introuvable dans la maquette')
    bloc = m.group(1)
    chaines = re.findall(r'"((?:[^"\\]|\\.)*)"', bloc)
    chaines = [json.loads('"%s"' % c) for c in chaines]
    # Séquence attendue : fr, en, puis par verset refFR, refEN, txtFR, txtEN.
    sujets = []
    i = 0
    # On découpe par sujet en repérant les marqueurs '{ fr: "..."'.
    marques = [m.start() for m in re.finditer(r'\{ fr: "', bloc)]
    if len(marques) != 106:
        print(f'ATTENTION : {len(marques)} sujets trouvés, 106 attendus')
    # Approche par jetons : on consomme les chaînes dans l'ordre.
    # Chaque sujet commence par 2 chaînes (fr, en) puis des groupes de 4.
    # Le nombre de versets par sujet est inconnu a priori : on le déduit
    # en comptant les groupes de 4 entre deux noms de sujet. Les noms de
    # sujet sont les chaînes qui suivent un '{ fr: ' dans le texte brut.
    # Plus simple : on rejoue la structure avec une regex par sujet.
    pat_sujet = re.compile(
        r'\{ fr: "((?:[^"\\]|\\.)*)", en: "((?:[^"\\]|\\.)*)", v: \[(.*?)\]\},?',
        re.S)
    for ms in pat_sujet.finditer(bloc):
        fr_nom = json.loads('"%s"' % ms.group(1))
        en_nom = json.loads('"%s"' % ms.group(2))
        corps = ms.group(3)
        versets = []
        pat_v = re.compile(
            r'\[\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)"\s*\]',
            re.S)
        for mv in pat_v.finditer(corps):
            versets.append(tuple(json.loads('"%s"' % g) for g in mv.groups()))
        sujets.append({'fr': fr_nom, 'en': en_nom, 'v': versets})
    return sujets


def parse_ref(ref):
    m = re.match(r'^(.*?) (\d+):(\d+)(?:-(\d+))?$', ref.strip())
    if not m:
        raise ValueError('Référence illisible : %r' % ref)
    return m.group(1), int(m.group(2)), int(m.group(3)), (
        int(m.group(4)) if m.group(4) else None)


def texte_bible(bible, langue, livre, chap, debut, fin):
    livres = bible[langue]['books']
    idx = next(i for i, b in enumerate(livres) if b['name'] == livre)
    chapitre = livres[idx]['chapters'][chap - 1]
    if fin is None:
        return chapitre[debut - 1]
    return ' '.join(chapitre[debut - 1:fin])


def decalage_psaume(bible, chap):
    """Décalage LSG/KJV dans ce Psaume : la LSG compte la suscription
    comme un ou deux versets, la KJV non. Psaume 51 : suscription sur
    deux versets, décalage 2. Dérivé des longueurs de chapitre."""
    fr = bible['fr']['books'][18]['chapters'][chap - 1]
    en = bible['en']['books'][18]['chapters'][chap - 1]
    diff = len(fr) - len(en)
    return diff if 0 <= diff <= 2 else 0


def main():
    corriger = '--corriger' in sys.argv
    with open(BIBLE, encoding='utf-8') as f:
        bible = json.load(f)
    livres_fr = [b['name'] for b in bible['fr']['books']]
    livres_en = [b['name'] for b in bible['en']['books']]
    with open(MAQUETTE, encoding='utf-8') as f:
        html = f.read()
    sujets = extraire_data(html)
    erreurs = []
    total_fr = total_en = 0
    corrections = []  # (sujet_idx, verset_idx, champ, avant, apres)
    for si, s in enumerate(sujets):
        for vi, (ref_fr, ref_en, txt_fr, txt_en) in enumerate(s['v']):
            total_fr += 1
            total_en += 1
            try:
                livre_fr, chap, deb_fr, fin_fr = parse_ref(ref_fr)
            except ValueError as e:
                erreurs.append((si, vi, 'refFR', ref_fr, str(e)))
                continue
            try:
                livre_en, chap_en, deb_en, fin_en = parse_ref(ref_en)
            except ValueError as e:
                erreurs.append((si, vi, 'refEN', ref_en, str(e)))
                continue
            livre_bible_fr = LIVRE_FR.get(livre_fr, livre_fr)
            livre_bible_en = LIVRE_EN.get(livre_en, livre_en)
            # Cohérence livre / chapitre entre FR et EN.
            if livres_fr.index(livre_bible_fr) != livres_en.index(livre_bible_en):
                erreurs.append((si, vi, 'livre',
                                f'{ref_fr} / {ref_en}',
                                'livres FR et EN différents'))
            if chap != chap_en:
                erreurs.append((si, vi, 'chapitre',
                                f'{ref_fr} / {ref_en}',
                                'chapitres FR et EN différents'))
            # Décalage LSG/KJV attendu dans les Psaumes.
            if livre_bible_fr == 'Psaumes':
                dec = decalage_psaume(bible, chap)
                att_en = deb_fr - dec
                att_fin_en = (fin_fr - dec) if fin_fr else None
                if deb_en != att_en or fin_en != att_fin_en:
                    erreurs.append((si, vi, 'refEN-decalage',
                                    f'{ref_fr} / {ref_en}',
                                    f'EN attendu {att_en}'
                                    + (f'-{att_fin_en}'
                                       if att_fin_en else '')))
            # Texte FR au numéro FR.
            try:
                attendu_fr = texte_bible(bible, 'fr', livre_bible_fr,
                                         chap, deb_fr, fin_fr)
            except (IndexError, StopIteration) as e:
                erreurs.append((si, vi, 'refFR-hors-bible', ref_fr, str(e)))
                continue
            if norm(txt_fr) != norm(attendu_fr):
                erreurs.append((si, vi, 'texteFR', ref_fr,
                                f'maquette : {txt_fr}\nbible    : {attendu_fr}'))
                corrections.append((si, vi, 2, txt_fr, attendu_fr))
            # Texte EN au numéro EN.
            try:
                attendu_en = texte_bible(bible, 'en', livre_bible_en,
                                         chap_en, deb_en, fin_en)
            except (IndexError, StopIteration) as e:
                erreurs.append((si, vi, 'refEN-hors-bible', ref_en, str(e)))
                continue
            if norm(txt_en) != norm(attendu_en):
                erreurs.append((si, vi, 'texteEN', ref_en,
                                f'maquette : {txt_en}\nbible    : {attendu_en}'))
                corrections.append((si, vi, 3, txt_en, attendu_en))
    print(f'Sujets : {len(sujets)}, versets FR : {total_fr}, '
          f'versets EN : {total_en}')
    print(f'Écarts : {len(erreurs)}')
    for si, vi, kind, ref, detail in erreurs:
        s = sujets[si]
        print(f'\n[{si}/{vi}] {s["fr"]} / {s["en"]} — {kind} — {ref}')
        print(f'  {detail}')
    if corriger and corrections:
        html2 = html
        for si, vi, champ, avant, apres in corrections:
            if avant not in html2:
                print(f'CORRECTION IMPOSSIBLE (texte absent) : {avant[:60]}')
                continue
            html2 = html2.replace(avant, apres, 1)
        with open(MAQUETTE, 'w', encoding='utf-8') as f:
            f.write(html2)
        print(f'\n{len(corrections)} textes remplacés par le texte exact '
              f'de bible.json.')
    return 0 if not erreurs else 1


if __name__ == '__main__':
    sys.exit(main())
