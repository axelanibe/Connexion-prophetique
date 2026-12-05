#!/usr/bin/env python3
"""Extrait les 20 études bibliques HTML et les 18 versets de la maquette
en données Dart. Aucun texte inventé : tout vient des fichiers sources.
Sorties : donnees_personnages.dart, donnees_versets_memoriser.dart."""
import json
import os
import re
import sys
from html.parser import HTMLParser

ETUDES = "/home/hatch/workspace/your_files/etude-biblique-serie"
MAQUETTE = ("/home/hatch/workspace/your_files/maquette-bible-personnages-"
            "et-versets-a-memoriser/maquette-bible-personnages-et-versets-"
            "a-memoriser.html")
OUT = "/home/hatch/workspace/structure-activites-57a8d42/lib/nouveau"

# Ordre biblique, avec testament, femme, plage de passages (maquette).
META = [
    ("01-noe.html", "Noé", "Genèse 6 à 9", True, False),
    ("02-abraham.html", "Abraham", "Genèse 12 à 25", True, False),
    ("03-jacob.html", "Jacob", "Genèse 25 à 49", True, False),
    ("04-joseph.html", "Joseph", "Genèse 37 à 50", True, False),
    ("01-moise.html", "Moïse", "Exode à Deutéronome", True, False),
    ("06-ruth.html", "Ruth", "Livre de Ruth", True, True),
    ("07-anne.html", "Anne", "1 Samuel 1 et 2", True, True),
    ("08-samuel.html", "Samuel", "1 Samuel 1 à 25", True, False),
    ("09-david.html", "David", "1 Samuel 16 à 1 Rois 2", True, False),
    ("10-salomon.html", "Salomon", "1 Rois 1 à 11", True, False),
    ("11-elie.html", "Élie", "1 Rois 17 à 2 Rois 2", True, False),
    ("12-jonas.html", "Jonas", "Livre de Jonas", True, False),
    ("13-daniel.html", "Daniel", "Livre de Daniel", True, False),
    ("14-esther.html", "Esther", "Livre d'Esther", True, True),
    ("15-marie.html", "Marie", "Luc 1 et 2, Jean 19", False, True),
    ("16-jesus.html", "Jésus", "Matthieu, Marc, Luc, Jean", False, False),
    ("17-marie-de-magdala.html", "Marie de Magdala", "Luc 8, Jean 19 et 20",
     False, True),
    ("18-pierre.html", "Pierre", "Évangiles et Actes 1 à 12", False, False),
    ("19-paul.html", "Paul", "Actes 9 à 28 et ses lettres", False, False),
    ("20-jean.html", "Jean", "Évangile de Jean et Apocalypse", False, False),
]


class Node:
    def __init__(self, tag, attrs):
        self.tag = tag
        self.attrs = dict(attrs)
        self.children = []
        self.text = ""
        # Segments dans l'ordre du document : ('t', texte) ou ('n', enfant).
        self.parts = []

    def full_text(self):
        out = ""
        for kind, val in self.parts:
            out += val if kind == "t" else val.full_text()
        return out


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", [])
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].children.append(n)
        self.stack[-1].parts.append(("n", n))
        if tag not in ("br", "meta", "link", "hr", "img"):
            self.stack.append(n)

    def handle_endtag(self, tag):
        if len(self.stack) > 1 and self.stack[-1].tag == tag:
            self.stack.pop()

    def handle_data(self, data):
        self.stack[-1].text += data
        self.stack[-1].parts.append(("t", data))


def clean(s):
    return re.sub(r"\s+", " ", s or "").strip()


def find_all(node, tag=None, cls=None):
    out = []
    for c in node.children:
        if (tag is None or c.tag == tag) and (
                cls is None or c.attrs.get("class") == cls):
            out.append(c)
        out += find_all(c, tag, cls)
    return out


def para_parts(p):
    """Un <p> : titre gras éventuel, texte, référence éventuelle,
    dans l'ordre du document."""
    titre = ""
    ref = ""
    texte = ""
    for kind, val in p.parts:
        if kind == "t":
            texte += val
        elif val.tag == "b":
            titre = clean(val.full_text())
        elif val.tag == "span" and val.attrs.get("class") == "ref":
            ref = clean(val.full_text())
        else:
            texte += val.full_text()
    return titre.rstrip("."), clean(texte), ref


def parse_etude(path):
    with open(path, encoding="utf-8") as f:
        src = f.read()
    p = Parser()
    p.feed(src)
    page = find_all(p.root, "div", "page")[0]
    nom = clean(find_all(page, "h1")[0].full_text())
    header = find_all(page, "header")[0]
    resume = ""
    role = ""
    for c in header.children:
        if c.tag == "p" and c.attrs.get("class") == "ref":
            role = clean(c.full_text())
        elif c.tag == "p" and not resume:
            resume = clean(c.full_text())
    # Sections découpées par <h2>, dans l'ordre du document.
    sections = {}
    ordre = []
    courant = None
    for c in page.children:
        if c.tag == "h2":
            courant = clean(c.full_text())
            sections[courant] = []
            ordre.append(courant)
        elif courant is not None:
            sections[courant].append(c)

    def section(prefix):
        for k in ordre:
            if k.startswith(prefix):
                return sections[k]
        raise ValueError(f"section {prefix} absente dans {path}")

    reperes = []
    signification = ""
    for c in section("Repères"):
        if c.tag != "p":
            continue
        t, txt, ref = para_parts(c)
        if t == "Son nom":
            signification = txt
        reperes.append((t, txt, ref))
    if not signification:
        raise ValueError(f"signification du nom absente dans {path}")

    histoire = []
    titre = ""
    textes = []
    refs = []
    for c in section("L'histoire"):
        if c.tag == "h3":
            if titre:
                histoire.append((titre, " ".join(textes), " ; ".join(refs)))
            titre = clean(re.sub(r"^\d+\.\s*", "", c.full_text()))
            textes, refs = [], []
        elif c.tag == "p":
            t, txt, ref = para_parts(c)
            textes.append(txt)
            if ref:
                refs.append(ref)
    if titre:
        histoire.append((titre, " ".join(textes), " ; ".join(refs)))

    retient_titre = None
    retient = []
    for k in ordre:
        if k.startswith("Ce que le récit") or k.startswith("Son œuvre"):
            retient_titre = ("Son œuvre" if k.startswith("Son") else
                             "Ce que le récit retient")
            for c in sections[k]:
                for pp in find_all(c, "p"):
                    t, txt, ref = para_parts(pp)
                    retient.append((t, txt, ref))
    lecons = []
    for c in section("Cinq leçons"):
        for li in find_all(c, "li"):
            t, txt, ref = para_parts(li)
            lecons.append((t, txt, ref))
    questions = []
    for c in section("Questions"):
        for li in find_all(c, "li"):
            questions.append(clean(li.full_text()))
    plan = []
    for c in section("Plan de lecture"):
        jours = [c] if c.tag == "div" and c.attrs.get("class") == "day" \
            else find_all(c, "div", "day")
        for d in jours:
            jour = 0
            txt = ""
            for ch in d.children:
                if ch.tag == "b":
                    jour = int(re.search(r"\d+", ch.full_text()).group())
                elif ch.tag == "span":
                    txt = clean(ch.full_text())
            plan.append((jour, txt))
    verset = ""
    verset_ref = ""
    for c in section("Verset à mémoriser"):
        if c.tag == "p" and c.attrs.get("class") == "verse":
            verset = clean(c.full_text()).strip("« »")
        elif c.tag == "p" and c.attrs.get("class") == "ref":
            verset_ref = clean(c.full_text()).replace(", Louis Segond", "")
    priere = ""
    for c in section("Prière courte"):
        if c.tag == "p":
            priere = clean(c.full_text())
    return {
        "nom": nom, "resume": resume, "role": role,
        "reperes": reperes, "signification": signification,
        "histoire": histoire, "retient": retient,
        "retientTitre": retient_titre, "lecons": lecons,
        "questions": questions, "plan": plan,
        "verset": verset, "versetRef": verset_ref, "priere": priere,
    }


def dart_str(s):
    if "'''" in s or s.endswith("'"):
        raise ValueError(f"chaîne non émissible en r'''...''': {s[:60]}")
    return "r'''" + s + "'''"


def dart_bloc(t, txt, ref):
    return ("    BlocEtude(%s, %s, %s),"
            % (dart_str(t), dart_str(txt), dart_str(ref)))


def main():
    fiches = []
    for fname, nom, ref, at, femme in META:
        d = parse_etude(os.path.join(ETUDES, fname))
        assert d["nom"] == nom, (fname, d["nom"], nom)
        assert len(d["lecons"]) == 5, (fname, len(d["lecons"]))
        assert len(d["questions"]) == 5, (fname, len(d["questions"]))
        assert len(d["plan"]) == 7, (fname, len(d["plan"]))
        assert d["verset"] and d["versetRef"] and d["priere"], fname
        assert d["histoire"], fname
        fiches.append((d, ref, at, femme))

    lignes = []
    lignes.append("// Données des 20 fiches personnages, 5 déc. 2026.")
    lignes.append("// Extraites des études de ~/workspace/your_files/")
    lignes.append("// etude-biblique-serie/ par tools/extraire_etudes.py,")
    lignes.append("// jamais recopiées à la main. Textes bibliques :")
    lignes.append("// Louis Segond 1910, citations exactes, chaque fait")
    lignes.append("// avec sa référence. Aucune rubrique succès ou erreur")
    lignes.append("// forcée : quand le récit ne rapporte pas de chute,")
    lignes.append("// la fiche le dit par l'absence de la rubrique, et")
    lignes.append("// pour Jésus le titre est Son œuvre.")
    lignes.append("import 'modeles_bible.dart';")
    lignes.append("")
    lignes.append("/// Les 20 fiches, dans l'ordre biblique, Genèse à Apocalypse.")
    lignes.append("const fichesPersonnages = <FichePersonnage>[")
    for d, ref, at, femme in fiches:
        lignes.append("  FichePersonnage(")
        lignes.append("    nom: %s," % dart_str(d["nom"]))
        lignes.append("    role: %s," % dart_str(d["role"]))
        lignes.append("    reference: %s," % dart_str(ref))
        lignes.append("    ancienTestament: %s," % ("true" if at else "false"))
        lignes.append("    femme: %s," % ("true" if femme else "false"))
        lignes.append("    resume: %s," % dart_str(d["resume"]))
        lignes.append("    significationNom: %s," % dart_str(d["signification"]))
        lignes.append("    reperes: <BlocEtude>[")
        for t, txt, r in d["reperes"]:
            lignes.append(dart_bloc(t, txt, r))
        lignes.append("    ],")
        lignes.append("    histoire: <EtapeHistoire>[")
        for t, txt, r in d["histoire"]:
            lignes.append("      EtapeHistoire(%s, %s, %s),"
                          % (dart_str(t), dart_str(txt), dart_str(r)))
        lignes.append("    ],")
        lignes.append("    titreRetient: %s," % dart_str(d["retientTitre"]))
        lignes.append("    retient: <BlocEtude>[")
        for t, txt, r in d["retient"]:
            lignes.append(dart_bloc(t, txt, r))
        lignes.append("    ],")
        lignes.append("    lecons: <BlocEtude>[")
        for t, txt, r in d["lecons"]:
            lignes.append(dart_bloc(t, txt, r))
        lignes.append("    ],")
        lignes.append("    questions: <String>[")
        for q in d["questions"]:
            lignes.append("      %s," % dart_str(q))
        lignes.append("    ],")
        lignes.append("    planLecture: <JourLecture>[")
        for j, txt in d["plan"]:
            lignes.append("      JourLecture(%d, %s)," % (j, dart_str(txt)))
        lignes.append("    ],")
        lignes.append("    verset: %s," % dart_str(d["verset"]))
        lignes.append("    referenceVerset: %s," % dart_str(d["versetRef"]))
        lignes.append("    priere: %s," % dart_str(d["priere"]))
        lignes.append("  ),")
    lignes.append("];")
    with open(os.path.join(OUT, "donnees_personnages.dart"),
              "w", encoding="utf-8") as f:
        f.write("\n".join(lignes) + "\n")

    # Versets à mémoriser, extraits du tableau VERSETS de la maquette.
    with open(MAQUETTE, encoding="utf-8") as f:
        mq = f.read()
    m = re.search(r"var VERSETS = \[(.*?)\];", mq, re.S)
    assert m, "VERSETS introuvable dans la maquette"
    versets = json.loads("[" + m.group(1).replace(
        "ref:", '"ref":').replace("theme:", '"theme":').replace(
        "texte:", '"texte":') + "]")
    assert len(versets) == 18, len(versets)
    vl = []
    vl.append("// Les 18 versets à mémoriser, 5 déc. 2026.")
    vl.append("// Extraits du tableau VERSETS de la maquette validée,")
    vl.append("// textes Louis Segond 1910, citations exactes.")
    vl.append("import 'modeles_bible.dart';")
    vl.append("")
    vl.append("/// Les 18 versets, thèmes Foi, Courage, Paix, Prière,")
    vl.append("/// Confiance, Amour, Espérance, Repentance.")
    vl.append("const versetsMemoriser = <VersetMemoriser>[")
    for v in versets:
        vl.append("  VersetMemoriser(%s, %s, %s),"
                  % (dart_str(v["ref"]), dart_str(v["theme"]),
                     dart_str(v["texte"])))
    vl.append("];")
    with open(os.path.join(OUT, "donnees_versets_memoriser.dart"),
              "w", encoding="utf-8") as f:
        f.write("\n".join(vl) + "\n")
    print("OK : %d fiches, %d versets" % (len(fiches), len(versets)))


if __name__ == "__main__":
    sys.exit(main())
