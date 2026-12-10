#!/usr/bin/env python3
"""Génère server-production/src/dictionnaire_seed.js.

Sources, jamais recopiées à la main :
- mots : ~/workspace/connexion-prophetique-flutter/lib/dictionary.dart,
  kBibleDictionary (48) et kBibleBookWords (76). Fusion sur
  (mot, Strong) : 8 doublons exacts fusionnent, la référence
  du livre est gardée quand elle existe. 12 mots existent en
  hébreu et en grec sous le même libellé français, ils restent
  deux lignes distinctes, la clé unique est donc (mot, strong).
  Langue : Hébreu quand le Strong commence par H, Grec par G.
- personnages : lib/nouveau/donnees_personnages.dart (20) et
  lib/nouveau/donnees_personnages_78.dart (83). Leçon principale
  égale au titre de la première leçon quand elle existe, vide
  sinon, jamais inventée. Période vide, la fiche ne la donne
  pas. Livre principal : premier livre cité dans reference.

Usage : python3 tools/generer_seed_dictionnaire.py
Le fichier généré ne se modifie pas à la main : on relance
ce script après toute correction des sources.
"""

import json
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ANCIEN = Path.home() / "workspace" / "connexion-prophetique-flutter" / "lib" / "dictionary.dart"
SORTIE = RACINE / "server-production" / "src" / "dictionnaire_seed.js"


# --- Analyseur minimal de littéraux Dart -------------------------------
# Il ne couvre que ce que les fichiers sources utilisent : chaînes
# brutes r'''...''', nombres, booléens, listes typées ou non,
# appels de constructeurs avec arguments nommés ou positionnels.

class Analyseur:
    def __init__(self, texte):
        self.texte = texte
        self.i = 0

    def erreur(self, message):
        raise ValueError(f"{message} à {self.i}: {self.texte[max(0, self.i - 40):self.i + 40]!r}")

    def sauter(self):
        while self.i < len(self.texte):
            c = self.texte[self.i]
            if c.isspace():
                self.i += 1
            elif self.texte.startswith("//", self.i):
                j = self.texte.find("\n", self.i)
                self.i = len(self.texte) if j < 0 else j + 1
            else:
                return

    def attend(self, attendu):
        self.sauter()
        if not self.texte.startswith(attendu, self.i):
            self.erreur(f"attendu {attendu!r}")
        self.i += len(attendu)

    def peek(self, s):
        self.sauter()
        return self.texte.startswith(s, self.i)

    def identifiant(self):
        self.sauter()
        m = re.match(r"[A-Za-z_][A-Za-z0-9_]*", self.texte[self.i:])
        if not m:
            self.erreur("identifiant attendu")
        self.i += len(m.group(0))
        return m.group(0)

    def chaine(self):
        self.sauter()
        brut = self.texte.startswith("r", self.i) and self.texte[self.i + 1:self.i + 2] in ("'", '"')
        if brut:
            self.i += 1
        if self.texte.startswith("'''", self.i) or self.texte.startswith('"""', self.i):
            marque = self.texte[self.i:self.i + 3]
            j = self.texte.find(marque, self.i + 3)
            if j < 0:
                self.erreur("chaîne non terminée")
            valeur = self.texte[self.i + 3:j]
            self.i = j + 3
            return valeur
        marque = self.texte[self.i]
        if marque not in ("'", '"'):
            self.erreur("chaîne attendue")
        j = self.i + 1
        morceaux = []
        while j < len(self.texte):
            c = self.texte[j]
            if c == "\\" and not brut:
                morceaux.append(self.texte[j:j + 2])
                j += 2
            elif c == marque:
                self.i = j + 1
                return "".join(morceaux)
            else:
                morceaux.append(c)
                j += 1
        self.erreur("chaîne non terminée")

    def nombre(self):
        self.sauter()
        m = re.match(r"-?\d+(\.\d+)?", self.texte[self.i:])
        if not m:
            self.erreur("nombre attendu")
        self.i += len(m.group(0))
        return float(m.group(0)) if "." in m.group(0) else int(m.group(0))

    def valeur(self):
        self.sauter()
        if self.i >= len(self.texte):
            self.erreur("fin de texte")
        c = self.texte[self.i]
        if c == "[":
            return self.liste()
        if c == "<":
            self.i += 1
            nom = self.identifiant()
            self.attend(">")
            self.sauter()
            return {"__type__": nom, "__valeur__": self.liste()}
        if c == "'" or c == '"' or (c == "r" and self.texte[self.i + 1:self.i + 2] in ("'", '"')):
            return self.chaine()
        if c == "-" or c.isdigit():
            return self.nombre()
        nom = self.identifiant()
        if nom == "true":
            return True
        if nom == "false":
            return False
        if nom == "null":
            return None
        self.sauter()
        if self.peek("<"):
            self.i += 1
            self.identifiant()
            self.attend(">")
            self.sauter()
        if self.peek("["):
            return {"__type__": nom, "__valeur__": self.liste()}
        if self.peek("("):
            return self.appel(nom)
        return nom

    def liste(self):
        self.attend("[")
        elements = []
        while True:
            self.sauter()
            if self.peek("]"):
                self.i += 1
                return elements
            elements.append(self.valeur())
            self.sauter()
            if self.peek(","):
                self.i += 1
            elif self.peek("]"):
                pass
            else:
                self.erreur("virgule ou ] attendue")

    def appel(self, nom):
        self.attend("(")
        positionnels = []
        nommes = {}
        while True:
            self.sauter()
            if self.peek(")"):
                self.i += 1
                return {"__type__": nom, "__args__": positionnels, "__nommes__": nommes}
            sauvegarde = self.i
            try:
                cle = self.identifiant()
                self.sauter()
                if self.peek(":"):
                    self.i += 1
                    nommes[cle] = self.valeur()
                else:
                    self.i = sauvegarde
                    positionnels.append(self.valeur())
            except ValueError:
                self.i = sauvegarde
                positionnels.append(self.valeur())
            self.sauter()
            if self.peek(","):
                self.i += 1
            elif self.peek(")"):
                pass
            else:
                self.erreur("virgule ou ) attendue")


def extraire_liste(chemin, nom_constante):
    texte = Path(chemin).read_text(encoding="utf-8")
    debut = texte.index(nom_constante)
    i = texte.index("[", debut)
    analyseur = Analyseur(texte[i:])
    return analyseur.liste()


# --- Mots ---------------------------------------------------------------

def langue_depuis_strong(strong):
    if strong.startswith("H"):
        return "Hébreu"
    if strong.startswith("G"):
        return "Grec"
    return ""


def mot_depuis_entree(e):
    return {
        "mot": e["__args__"][0],
        "ecriture_originale": e["__args__"][1],
        "translitteration": e["__args__"][2],
        "definition": e["__args__"][3],
        "strong": e["__args__"][5],
        "livre": e["__nommes__"].get("book", ""),
        "reference": e["__nommes__"].get("reference", ""),
        "langue_origine": langue_depuis_strong(e["__args__"][5]),
        "source": "local",
    }


def fusionner_mots(essentiels, par_livre):
    par_cle = {}
    for mot in essentiels + par_livre:
        cle = (mot["mot"], mot["strong"])
        precedent = par_cle.get(cle)
        if precedent is None:
            par_cle[cle] = dict(mot)
            continue
        if not precedent["livre"] and mot["livre"]:
            precedent["livre"] = mot["livre"]
        if not precedent["reference"] and mot["reference"]:
            precedent["reference"] = mot["reference"]
    return [par_cle[cle] for cle in sorted(par_cle, key=lambda c: (c[0].lower(), c[1]))]


# --- Personnages ---------------------------------------------------------

LIVRE_RE = re.compile(r"^(\d?\s?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\- ]*?)\s*\d")


def premier_livre(reference):
    m = LIVRE_RE.match(reference.strip())
    if m:
        return re.sub(r"\s+", " ", m.group(1)).strip()
    return reference.split(";")[0].strip()


def bloc(b):
    args = b["__args__"]
    return {
        "titre": args[0],
        "texte": args[1],
        "reference": args[2] if len(args) > 2 else "",
    }


def etape(e):
    return bloc(e)


def jour(j):
    return {"jour": j["__args__"][0], "texte": j["__args__"][1]}


def personnage_depuis_fiche(f):
    n = f["__nommes__"]
    lecons = [bloc(b) for b in n.get("lecons", {}).get("__valeur__", [])]
    detail = {
        "role": n.get("role", ""),
        "significationNom": n.get("significationNom", ""),
        "reperes": [bloc(b) for b in n.get("reperes", {}).get("__valeur__", [])],
        "histoire": [etape(e) for e in n.get("histoire", {}).get("__valeur__", [])],
        "titreRetient": n.get("titreRetient", ""),
        "retient": [bloc(b) for b in n.get("retient", {}).get("__valeur__", [])],
        "lecons": lecons,
        "questions": n.get("questions", {}).get("__valeur__", []),
        "planLecture": [jour(j) for j in n.get("planLecture", {}).get("__valeur__", [])],
        "verset": n.get("verset", ""),
        "referenceVerset": n.get("referenceVerset", ""),
        "priere": n.get("priere", ""),
        "volume": n.get("volume", 1),
        "deuterocanonique": n.get("deuterocanonique", False),
    }
    return {
        "nom": n["nom"],
        "periode": "",
        "livre_principal": premier_livre(n.get("reference", "")),
        "resume": n.get("resume", ""),
        "lecon": lecons[0]["titre"] if lecons else "",
        "reference": n.get("reference", ""),
        "ancien_testament": n.get("ancienTestament", True),
        "femme": n.get("femme", False),
        "detail": detail,
        "source": "local",
    }


def main():
    dictionnaire = ANCIEN.read_text(encoding="utf-8")
    essentiels = [mot_depuis_entree(e) for e in extraire_liste_dictionnaire(dictionnaire, "kBibleDictionary")]
    par_livre = [mot_depuis_entree(e) for e in extraire_liste_dictionnaire(dictionnaire, "kBibleBookWords")]
    mots = fusionner_mots(essentiels, par_livre)

    fiches = []
    for fichier, constante in [
        ("lib/nouveau/donnees_personnages.dart", "fichesPersonnages"),
        ("lib/nouveau/donnees_personnages_78.dart", "fichesPersonnages78"),
    ]:
        fiches.extend(extraire_liste(RACINE / fichier, constante))
    personnages = [personnage_depuis_fiche(f) for f in fiches]

    noms = [p["nom"] for p in personnages]
    assert len(noms) == len(set(noms)), "noms de personnages en double"
    assert all(m["langue_origine"] in ("Hébreu", "Grec") for m in mots)
    assert all(m["strong"] for m in mots)
    assert all(p["nom"] and p["resume"] for p in personnages)

    lignes = [
        "// Généré par tools/generer_seed_dictionnaire.py, ne pas modifier à la main.",
        "// Sources : lib/dictionary.dart de l'ancien checkout (48 + 76 mots),",
        "// lib/nouveau/donnees_personnages.dart (20 fiches) et",
        "// lib/nouveau/donnees_personnages_78.dart (83 fiches).",
        "// Aucun texte inventé : leçon égale au titre de la première leçon,",
        "// période vide, exemples de la maquette jamais recopiés.",
        "",
        "export const MOTS_SEED = [",
    ]
    for mot in mots:
        lignes.append("  " + json.dumps(mot, ensure_ascii=False, separators=(",", ":")) + ",")
    lignes.append("];")
    lignes.append("")
    lignes.append("export const PERSONNAGES_SEED = [")
    for personnage in personnages:
        lignes.append("  " + json.dumps(personnage, ensure_ascii=False, separators=(",", ":")) + ",")
    lignes.append("];")
    lignes.append("")
    SORTIE.write_text("\n".join(lignes), encoding="utf-8")

    sans_lecon = sum(1 for p in personnages if not p["lecon"])
    print(f"mots : {len(essentiels)} + {len(par_livre)} -> {len(mots)} lignes fusionnées")
    print(f"personnages : {len(personnages)} fiches, {sans_lecon} sans leçon")
    print(f"écrit : {SORTIE} ({SORTIE.stat().st_size} octets)")


def extraire_liste_dictionnaire(texte, nom_constante):
    debut = texte.index(nom_constante)
    i = texte.index("[", debut)
    analyseur = Analyseur(texte[i:])
    return analyseur.liste()


if __name__ == "__main__":
    main()
