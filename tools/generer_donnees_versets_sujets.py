# Génère lib/nouveau/donnees_versets_sujets.dart depuis versets_sujets.json.
# Textes exacts Louis Segond 1910 (fr) et King James (en), jamais recopiés
# à la main. Usage : python3 tools/generer_donnees_versets_sujets.py
# Sortie : lib/nouveau/donnees_versets_sujets.dart + rapport sur stdout.
import json

ENTREE = 'versets_sujets.json'
SORTIE = 'lib/nouveau/donnees_versets_sujets.dart'


def dart(texte):
    # Chaîne brute, jamais d'interpolation : le texte biblique
    # peut contenir $ ou des antislashs sans conséquence.
    assert "'''" not in texte, f"texte avec triple apostrophe : {texte[:60]}"
    assert not texte.endswith('\\'), f"texte fini par antislash : {texte[:60]}"
    return "r'''" + texte + "'''"


def main():
    with open(ENTREE, encoding='utf-8') as f:
        donnees = json.load(f)
    sujets = donnees['sujets']
    sections = donnees['sections']
    total = sum(len(s['versets']) for s in sujets)
    refs = [v['reference'] for s in sujets for v in s['versets']]
    assert len(sujets) == 106, len(sujets)
    assert total == 322, total
    assert len(sections) == 9, len(sections)
    assert len(set(refs)) == 322, 'références en double'
    vus = []
    for section in sections:
        vus += section['sujets']
    assert sorted(vus) == list(range(106)), 'sujet manquant ou en double'
    for s in sujets:
        assert s['versets'], s['sujet_fr']
        for v in s['versets']:
            assert v['texte_fr'].strip() and v['texte_en'].strip(), v

    lignes = []
    lignes.append('// Données des versets à mémoriser par sujet, 5 déc. 2026.')
    lignes.append('// Généré depuis versets_sujets.json par')
    lignes.append('// tools/generer_donnees_versets_sujets.py, jamais recopié')
    lignes.append('// à la main. Textes exacts Louis Segond 1910 (fr) et')
    lignes.append('// King James (en), modèle Bible Promise, 9 sections,')
    lignes.append('// 106 sujets, 322 versets, chaque sujet une seule fois.')
    lignes.append("import 'modeles_bible.dart';")
    lignes.append('')
    lignes.append('/// Les 106 sujets, ordre du JSON : les 80 premiers par')
    lignes.append('/// ordre alphabétique FR, puis les 26 sujets ajoutés.')
    lignes.append('/// La vue trie par ordre alphabétique dans la langue')
    lignes.append('/// courante, à l’intérieur de chaque section.')
    lignes.append('const sujetsVersets = <SujetVersets>[')
    for s in sujets:
        lignes.append('  SujetVersets(')
        lignes.append(f'    {dart(s["sujet_fr"])},')
        lignes.append(f'    {dart(s["sujet_en"])},')
        lignes.append('    <VersetMemoriser>[')
        for v in s['versets']:
            lignes.append('      VersetMemoriser(')
            lignes.append(f'        {dart(v["reference"])},')
            lignes.append(f'        {dart(s["sujet_fr"])},')
            lignes.append(f'        {dart(v["texte_fr"])},')
            lignes.append(f'        referenceEn: {dart(v["reference_en"])},')
            lignes.append(f'        texteEn: {dart(v["texte_en"])},')
            lignes.append('      ),')
        lignes.append('    ],')
        lignes.append('  ),')
    lignes.append('];')
    lignes.append('')
    lignes.append('/// Les 9 sections du parcours, de Genèse à Apocalypse.')
    lignes.append('/// Liste finale, pas constante : les sujets sont repris')
    lignes.append('/// par index depuis sujetsVersets, mêmes instances.')
    lignes.append('final sectionsVersets = <SectionVersets>[')
    for section in sections:
        lignes.append('  SectionVersets(')
        lignes.append(f'    {dart(section["section_fr"])},')
        lignes.append(f'    {dart(section["section_en"])},')
        lignes.append(f'    {dart(section["parcours_fr"])},')
        lignes.append(f'    {dart(section["parcours_en"])},')
        lignes.append('    <SujetVersets>[')
        for i in section['sujets']:
            lignes.append(f'      sujetsVersets[{i}],')
        lignes.append('    ],')
        lignes.append('  ),')
    lignes.append('];')
    lignes.append('')
    lignes.append('/// Les 322 versets à plat, dans l’ordre du JSON : index')
    lignes.append('/// global unique de chaque verset, pour la progression')
    lignes.append('/// en SharedPreferences et le verset du jour.')
    lignes.append('final tousVersetsMemoriser = <VersetMemoriser>[')
    lignes.append('  for (final sujet in sujetsVersets) ...sujet.versets,')
    lignes.append('];')
    with open(SORTIE, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lignes) + '\n')
    print(f'Sujets : {len(sujets)}, versets : {total}, '
          f'sections : {len(sections)}')
    print(f'Écrit : {SORTIE}')


if __name__ == '__main__':
    main()
