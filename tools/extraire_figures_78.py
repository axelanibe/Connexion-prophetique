#!/usr/bin/env python3
"""Extrait les 78 études de figures bibliques du fichier d'Axel
en données Dart, volumes 2 à 5. Aucun texte inventé : tout vient
du fichier source, sauf le texte des versets à mémoriser, repris
tel quel de assets/bible.json (Louis Segond 1910) pour la
référence clé de chaque fiche. Les deux fiches
deutérocanoniques (Tobit et Tobie, Judith) n'ont pas de texte
de verset dans bible.json (66 livres) : le verset reste vide,
seule la référence est gardée, avec le drapeau
deuterocanonique. Les fiches groupées restent une seule fiche
par entrée, comme Axel les a écrites, sans les scinder.
Sortie : lib/nouveau/donnees_personnages_78.dart."""
import json
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
SRC = "/home/hatch/workspace/user/files/E_tude_des_figures_bibliques.md"
BIBLE = os.path.join(RACINE, "assets", "bible.json")
OUT = os.path.join(RACINE, "lib", "nouveau",
                    "donnees_personnages_78.dart")

# Nouveau Testament : numéros des fiches dont les références
# sont au Nouveau Testament. Tout le reste est Ancien Testament,
# Tobit et Judith compris (deutérocanoniques, époque ancienne).
NT = {2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 22, 23, 24, 29, 30,
      52, 53, 57, 60, 65, 76}
# Fiches de femmes seulement (les fiches groupées mixtes ne
# comptent pas : le filtre Femmes montre les femmes seules).
FEMMES = {1, 7, 17, 22, 25, 27, 42, 48}
# Fiches deutérocanoniques : livres hors des 66.
DEUTERO = {47, 48}


# Avertissements relevés pendant l'extraction : des références
# absentes dans le fichier d'Axel, jamais complétées ici.
AVERTISSEMENTS = []


def charger_bible():
    with open(BIBLE, encoding="utf-8") as f:
        b = json.load(f)
    livres = {}
    for livre in b["fr"]["books"]:
        livres[livre["name"]] = livre["chapters"]
    return livres


LIVRES = charger_bible()
NOMS_LIVRES = sorted(list(LIVRES.keys()) + ["Tobie", "Judith"],
                     key=len, reverse=True)
MOT_LIVRE = "(?:" + "|".join(re.escape(n) for n in NOMS_LIVRES) + ")"


def est_liste_refs(s):
    """Vrai si s est une pure liste de références bibliques :
    livre chapitre[:verset[-verset][, verset][ et chapitre:verset]
    [ à chapitre:verset]], chapitres en liste ou en plage,
    séparées par ;, avec reprises abrégées."""
    s = s.strip().rstrip(".")
    if not s:
        return False
    chapitres = r" \d+(?:(?:,| à| et) \d+)*"
    verset = (r":\d+(?:-\d+| à \d+:\d+)?"
              r"(?:, \d+(?:-\d+)?)?(?: et \d+:\d+(?:-\d+)?)?")
    for part in s.split(";"):
        p = part.strip()
        if re.fullmatch(
                r"(livre (de\s+|d'))?" + MOT_LIVRE +
                r"(?:" + chapitres + r")?(?:" + verset + r")?", p):
            continue
        if re.fullmatch(r"\d+" + verset, p):
            continue
        if re.fullmatch(r"\d+(?:(?:,| à| et) \d+)*", p):
            continue
        return False
    return True


def separer_ref_finale(texte):
    """Coupe la liste de références finale d'un texte, après la
    première virgule dont la suite est une pure liste de
    références. Retourne (texte sans la liste, liste)."""
    t = texte.strip().rstrip(".")
    for m in re.finditer(r", ", t):
        suite = t[m.end():]
        if est_liste_refs(suite):
            return t[:m.start()], suite
    return t, ""


def enlever_italiques(s):
    return re.sub(r"\*([^*]+)\*", r"\1", s)


def clean(s):
    return re.sub(r"\s+", " ", s or "").strip()


def parse_sections():
    with open(SRC, encoding="utf-8") as f:
        lignes = f.read().split("\n")
    sections = []
    courant = None
    for ln in lignes:
        m = re.match(r"^## (\d+)\. (.+)$", ln)
        if m:
            courant = {"n": int(m.group(1)), "titre": m.group(2),
                       "lignes": []}
            sections.append(courant)
        elif courant is not None:
            courant["lignes"].append(ln)
    return sections


def parse_fiche(s):
    corps = [x for x in s["lignes"] if x.strip() and x.strip() != "---"]
    intro, puces, lecons, questions, verset, priere = [], [], [], [], [], []
    etat = "intro"
    for x in corps:
        if x.startswith("**Leçons**"):
            etat = "lecons"
            continue
        if x.startswith("**Verset à mémoriser**"):
            etat = "verset"
            continue
        if x.startswith("**Prière courte**"):
            etat = "priere"
            continue
        if etat == "intro":
            if x.startswith("* "):
                etat = "puces"
                puces.append(x)
            else:
                intro.append(x)
        elif etat == "puces":
            if re.match(r"^\d+\. ", x):
                etat = "lecons"
                lecons.append(x)
            else:
                puces.append(x)
        elif etat == "lecons":
            if re.match(r"^\d+\. ", x):
                lecons.append(x)
            else:
                etat = "questions"
                questions.append(x)
        elif etat == "questions":
            questions.append(x)
        elif etat == "verset":
            verset.append(x)
        elif etat == "priere":
            priere.append(x)
    assert len(intro) == 1, (s["n"], "intro")
    assert 2 <= len(puces) <= 3, (s["n"], "puces")
    assert len(lecons) == 3, (s["n"], "leçons")
    assert len(questions) == 2, (s["n"], "questions")
    assert len(verset) == 1, (s["n"], "verset")
    assert len(priere) == 1, (s["n"], "prière")

    def puce(x):
        m = re.match(r"^\* \*\*(.+?)\*\* (.*)$", x)
        assert m, (s["n"], x[:60])
        return m.group(1).rstrip("."), enlever_italiques(clean(m.group(2)))

    titre_nom, signification = puce(puces[0])
    assert "nom" in titre_nom.lower() or "titre" in titre_nom.lower(), \
        (s["n"], titre_nom)
    histoire = []
    for x in puces[1:]:
        titre, texte = puce(x)
        texte, ref = separer_ref_finale(texte)
        histoire.append((titre, texte, ref))

    resume, reference = separer_ref_finale(enlever_italiques(intro[0]))
    assert reference, (s["n"], "référence intro absente")
    reference = reference[0].upper() + reference[1:]

    lecons_out = []
    for i, x in enumerate(lecons, 1):
        txt = clean(re.sub(r"^\d+\. ", "", x))
        txt, ref = separer_ref_finale(txt)
        if not ref:
            AVERTISSEMENTS.append(
                (s["n"], f"leçon {i} sans référence"))
        lecons_out.append((f"Leçon {i}", txt, ref))

    questions_out = [clean(re.sub(r"^\* ", "", q)) for q in questions]

    m = re.search(r"Référence clé : (.+)$", verset[0])
    assert m, (s["n"], "référence clé")
    mv = re.search(MOT_LIVRE + r" (\d+):(\d+)(?:-(\d+))?", m.group(1))
    assert mv, (s["n"], "verset clé", m.group(1)[:60])
    mm = re.match(r"(.+?) (\d+):(\d+)(?:-(\d+))?$",
                  mv.group(0))
    assert mm, (s["n"], "verset clé", mv.group(0))
    livre, chap = mm.group(1), int(mm.group(2))
    v1, v2 = int(mm.group(3)), int(mm.group(4)) if mm.group(4) else None
    ref_verset = f"{livre} {chap}:{v1}" + (f"-{v2}" if v2 else "")
    if livre in LIVRES:
        chapitres = LIVRES[livre]
        assert 1 <= chap <= len(chapitres), (s["n"], ref_verset)
        fin = v2 if v2 else v1
        assert 1 <= v1 <= fin <= len(chapitres[chap - 1]), \
            (s["n"], ref_verset)
        texte_verset = " ".join(chapitres[chap - 1][v - 1]
                                for v in range(v1, fin + 1))
    else:
        texte_verset = ""

    nom = s["titre"]
    nom = re.sub(r" \(livres? deutérocanoniques? / apocryphes?\)$",
                 "", nom)
    return {
        "n": s["n"], "nom": nom, "resume": resume,
        "reference": reference,
        "role": "Personnage : " + reference,
        "signification": signification, "histoire": histoire,
        "lecons": lecons_out, "questions": questions_out,
        "verset": texte_verset, "referenceVerset": ref_verset,
        "priere": enlever_italiques(clean(priere[0])),
        "ancienTestament": s["n"] not in NT,
        "femme": s["n"] in FEMMES,
        "deuterocanonique": s["n"] in DEUTERO,
        "volume": 2 if s["n"] <= 20 else 3 if s["n"] <= 40
                  else 4 if s["n"] <= 60 else 5,
    }


def dart_str(s):
    if "'''" in s or s.endswith("'"):
        raise ValueError(f"chaîne non émissible en r'''...''': {s[:60]}")
    return "r'''" + s + "'''"


def dart_bloc(t, txt, ref):
    return ("    BlocEtude(%s, %s, %s),"
            % (dart_str(t), dart_str(txt), dart_str(ref)))


def main():
    sections = parse_sections()
    assert [s["n"] for s in sections] == list(range(1, 79)), "numéros"
    fiches = [parse_fiche(s) for s in sections]
    noms = [f["nom"] for f in fiches]
    assert len(set(noms)) == 78, "noms en double"
    sans_verset = [f["nom"] for f in fiches if not f["verset"]]
    assert sans_verset == ["Tobit et Tobie", "Judith"], sans_verset
    for f in fiches:
        assert f["resume"] and f["signification"] and f["priere"], f["n"]
        assert f["reference"] and f["referenceVerset"], f["n"]
        assert 1 <= len(f["histoire"]) <= 2, (f["n"], len(f["histoire"]))
        assert len(f["lecons"]) == 3 and len(f["questions"]) == 2, f["n"]
        for t, txt, ref in f["histoire"] + f["lecons"]:
            assert t and txt, (f["n"], t)
    vols = {}
    for f in fiches:
        vols[f["volume"]] = vols.get(f["volume"], 0) + 1
    assert vols == {2: 20, 3: 20, 4: 20, 5: 18}, vols
    assert sum(1 for f in fiches if not f["ancienTestament"]) == 21
    assert sum(1 for f in fiches if f["femme"]) == 8

    lignes = []
    lignes.append("// Données des 78 fiches personnages, volumes 2 à 5,")
    lignes.append("// 5 déc. 2026. Extraites du fichier d'Axel")
    lignes.append("// E_tude_des_figures_bibliques.md par")
    lignes.append("// tools/extraire_figures_78.py, jamais recopiées à la")
    lignes.append("// main. Textes des versets à mémoriser : Louis Segond")
    lignes.append("// 1910, repris tels quels de assets/bible.json pour")
    lignes.append("// la référence clé de chaque fiche. Les deux fiches")
    lignes.append("// deutérocanoniques (Tobit et Tobie, Judith) n'ont")
    lignes.append("// pas de texte de verset dans bible.json (66 livres) :")
    lignes.append("// seul le verset de référence est gardé, signalé par")
    lignes.append("// le drapeau deuterocanonique. Aucune rubrique")
    lignes.append("// forcée : 3 leçons, 2 questions, verset et prière,")
    lignes.append("// sans plan de lecture ni repères. Les fiches")
    lignes.append("// groupées restent une seule fiche par entrée.")
    lignes.append("import 'modeles_bible.dart';")
    lignes.append("")
    lignes.append("/// Les 78 fiches, dans l'ordre du fichier d'Axel,")
    lignes.append("/// Bath-Schéba à Amazia et Achaz, volumes 2 à 5.")
    lignes.append("const fichesPersonnages78 = <FichePersonnage>[")
    for f in fiches:
        lignes.append("  FichePersonnage(")
        lignes.append("    nom: %s," % dart_str(f["nom"]))
        lignes.append("    role: %s," % dart_str(f["role"]))
        lignes.append("    reference: %s," % dart_str(f["reference"]))
        lignes.append("    ancienTestament: %s,"
                      % ("true" if f["ancienTestament"] else "false"))
        lignes.append("    femme: %s," % ("true" if f["femme"] else "false"))
        lignes.append("    resume: %s," % dart_str(f["resume"]))
        lignes.append("    significationNom: %s,"
                      % dart_str(f["signification"]))
        lignes.append("    histoire: <EtapeHistoire>[")
        for t, txt, r in f["histoire"]:
            lignes.append("      EtapeHistoire(%s, %s, %s),"
                          % (dart_str(t), dart_str(txt), dart_str(r)))
        lignes.append("    ],")
        lignes.append("    lecons: <BlocEtude>[")
        for t, txt, r in f["lecons"]:
            lignes.append(dart_bloc(t, txt, r))
        lignes.append("    ],")
        lignes.append("    questions: <String>[")
        for q in f["questions"]:
            lignes.append("      %s," % dart_str(q))
        lignes.append("    ],")
        lignes.append("    verset: %s," % dart_str(f["verset"]))
        lignes.append("    referenceVerset: %s,"
                      % dart_str(f["referenceVerset"]))
        lignes.append("    priere: %s," % dart_str(f["priere"]))
        lignes.append("    volume: %d," % f["volume"])
        if f["deuterocanonique"]:
            lignes.append("    deuterocanonique: true,")
        lignes.append("  ),")
    lignes.append("];")
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(lignes) + "\n")

    # Rapport de vérification, pour relecture.
    print("OK : %d fiches, volumes %s" % (len(fiches), vols))
    print("NT : %d, femmes : %d, sans texte de verset : %s"
          % (sum(1 for f in fiches if not f["ancienTestament"]),
             sum(1 for f in fiches if f["femme"]), sans_verset))
    sans_ref_histoire = [(f["n"], t) for f in fiches
                         for t, _, r in f["histoire"] if not r]
    print("étapes d'histoire sans référence finale :",
          len(sans_ref_histoire))
    for n, t in sans_ref_histoire:
        print("  fiche", n, "-", t)
    print("avertissements :", len(AVERTISSEMENTS))
    for a in AVERTISSEMENTS:
        print(" ", a)
    print("noms :", " | ".join(noms))


if __name__ == "__main__":
    sys.exit(main())
