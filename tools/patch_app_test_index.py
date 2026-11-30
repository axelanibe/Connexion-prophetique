#!/usr/bin/env python3
"""Recharge la police MaterialIcons dans la version web, 28 oct. 2026.
La police binaire ne peut pas être déposée dans le dépôt par l'outil
GitHub, qui n'accepte que du texte, donc la version web l'embarque
ici en base64, dans la page elle-même, pour que les icônes
s'affichent comme dans l'originale, même sans le fichier .otf.
À relancer après chaque `flutter build web`, avant la poussée,
car la construction écrase website/index.html.
Depuis le 30 oct. 2026, l'application vit à la racine du domaine,
donc ce script corrige la page racine (le nom historique du fichier
est gardé pour ne rien casser).
"""
import pathlib
import re
import json
p = pathlib.Path(__file__).resolve().parent.parent / 'website/index.html'
s = p.read_text()
marker = '<!-- MaterialIcons web, 28 oct. 2026 -->'
# Fond bleu nuit avant chargement, 28 oct. 2026 : sans lui, la page
# web restait blanche pendant le chargement du moteur Flutter, puis
# passait au bleu nuit de l'écran de démarrage, puis au fond clair
# de l'accueil, ce qui scintillait. Le fond est bleu nuit dès la
# page, comme l'écran de démarrage, pour une transition continue.
bg_marker = '<!-- Fond demarrage bleu nuit, 28 oct. 2026 -->'
if bg_marker not in s:
    s = s.replace('</head>', bg_marker + "\n  <style>html,body{background:#0B1F3A}</style>\n</head>", 1)
    print('Fond bleu nuit ajouté à index.html.')
# Aperçu du lien partagé, 30 oct. 2026 : titre, description et
# balises Open Graph, pour que le partage du lien affiche la
# communauté au lieu des textes par défaut de Flutter. Le titre
# et la description reprennent le texte « Qui sommes-nous »
# déjà vérifié, sans rien inventer. L'image est le logo officiel
# blanc sur fond bleu nuit (website/og-image.png), bien visible sur
# les cartes claires des messageries, 30 oct. 2026.
og_marker = '<!-- Apercu lien partage, 30 oct. 2026 -->'
og_title = 'CONNEXION PROPHETIQUE'
og_desc = "Structure chrétienne créée en 2019 en Côte d'Ivoire : formation spirituelle, lutte contre les grossesses en milieu scolaire, réinsertion des jeunes en dépendance et scolarisation d'enfants défavorisés."
og_image = 'https://www.connexionprophetique.com/og-image.png'
if og_marker not in s:
    s = re.sub(r'<title>[^<]*</title>', '<title>' + og_title + '</title>', s, count=1)
    s = re.sub(r'<meta name="apple-mobile-web-app-title" content="[^"]*">', '<meta name="apple-mobile-web-app-title" content="' + og_title + '">', s, count=1)
    if re.search(r'<meta name="description"[^>]*>', s):
        s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + og_desc + '">', s, count=1)
    else:
        s = s.replace('</head>', '<meta name="description" content="' + og_desc + '">\n</head>', 1)
    og_tags = (
        og_marker + '\n'
        '  <meta property="og:title" content="' + og_title + '">\n'
        '  <meta property="og:description" content="' + og_desc + '">\n'
        '  <meta property="og:type" content="website">\n'
        '  <meta property="og:url" content="https://www.connexionprophetique.com/">\n'
        '  <meta property="og:image" content="' + og_image + '">\n'
    )
    s = s.replace('</head>', og_tags + '</head>', 1)
    print('Titre, description et balises Open Graph ajoutés à index.html.')
# Indicateur de chargement, 31 oct. 2026 : le premier chargement
# prend une trentaine de secondes sans rien afficher, donc la page
# montre dès l'ouverture le nom, un anneau doré animé en CSS et un
# court texte. Le bloc est retiré à la première image de Flutter
# (événement flutter-first-frame, vérifié dans le moteur web de
# Flutter 3.27), jamais avant, donc il ne reste jamais par-dessus
# l'application. Il ne concerne que le premier chargement : les
# navigations internes ne rechargent pas la page, donc il ne
# réapparaît pas. Aucune image externe, aucun texte inventé.
# Depuis le 31 oct. 2026 au soir, le script vit dans chargement.js.
# Carte 164, 23 nov. 2026 : l'indicateur actuel porte une barre de
# progression, son commentaire ne correspond plus au marqueur
# ci-dessous, donc on ne l'ajoute que si la page n'a vraiment aucun
# indicateur. Sans ce garde, chaque passage du script dupliquait
# l'indicateur, deux div id="chargement" et deux chargement.js.
charge_marker = '<!-- Indicateur chargement, 31 oct. 2026 -->'
if charge_marker not in s and 'id="chargement"' not in s:
    charge_style = """<!-- Indicateur chargement, 31 oct. 2026 -->
  <style>
  #chargement{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#0B1F3A;color:#F5F6FA;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center;padding:24px}
  #chargement .nom{color:#D4A72C;font-size:22px;font-weight:700;letter-spacing:2px}
  #chargement .anneau{width:48px;height:48px;border-radius:50%;border:4px solid rgba(212,167,44,.25);border-top-color:#D4A72C;animation:chargement-tourne 1s linear infinite}
  @keyframes chargement-tourne{to{transform:rotate(360deg)}}
  #chargement .texte{font-size:16px}
  </style>
"""
    s = s.replace('</head>', charge_style + '</head>', 1)
    charge_body = """<!-- Indicateur chargement, 31 oct. 2026 -->
  <div id="chargement">
    <div class="nom">CONNEXION PROPHETIQUE</div>
    <div class="anneau" aria-hidden="true"></div>
    <div class="texte" id="chargement-texte">Chargement…</div>
  </div>
  <script src="chargement.js"></script>
"""
    boot = '<script src="flutter_bootstrap.js" async></script>'
    if boot in s:
        s = s.replace(boot, charge_body + '  ' + boot, 1)
    elif '</body>' in s:
        s = s.replace('</body>', charge_body + '</body>', 1)
    print('Indicateur de chargement ajouté à index.html.')
# Script de chargement externe, 31 oct. 2026 au soir : le petit script de
# l'indicateur vivait dans la page, ce qui exigeait unsafe-inline dans la
# politique de securite. Il vit desormais dans chargement.js, charge depuis
# la meme origine. Sur une page deja patchee, l'ancien bloc interne est
# remplace par la balise externe ; sur une page neuve, le bloc ci-dessus
# injecte deja la balise externe. Idempotent : apres migration, l'ancien
# texte a disparu.
ancien_script = """  <script>
  (function(){
    var t = document.getElementById('chargement-texte');
    if (t && (navigator.language || '').toLowerCase().indexOf('en') === 0) { t.textContent = 'Loading…'; }
    window.addEventListener('flutter-first-frame', function(){
      var el = document.getElementById('chargement');
      if (el) { el.remove(); }
    });
  })();
  </script>
"""
if ancien_script in s:
    s = s.replace(ancien_script, '  <script src="chargement.js"></script>\n', 1)
    print('Script de chargement deplace vers chargement.js.')
# Référencement, 31 oct. 2026 : la coquille index.html est la seule chose
# que les moteurs de recherche voient (le contenu de l'application est
# rendu sur toile, pas dans le document), donc on y ajoute le lien
# canonique, l'indication robots et des données structurées avec les
# seules données vérifiées, sans page nouvelle ni donnée inventée.
# Placé avant le repli police : sinon, sur une page déjà patchée, le
# repli sortirait avant l'injection et le référencement manquerait.
seo_marker = '<!-- Referencement, 31 oct. 2026 -->'
if seo_marker not in s:
    seo_data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "name": "CONNEXION PROPHETIQUE",
                "url": "https://www.connexionprophetique.com/",
                "logo": "https://www.connexionprophetique.com/logo.png",
                "description": og_desc,
            },
            {
                "@type": "WebSite",
                "name": "CONNEXION PROPHETIQUE",
                "url": "https://www.connexionprophetique.com/",
            },
        ],
    }
    seo_tags = (
        seo_marker + '\n'
        '  <link rel="canonical" href="https://www.connexionprophetique.com/">\n'
        '  <meta name="robots" content="index, follow">\n'
        '  <script type="application/ld+json">\n'
        + json.dumps(seo_data, ensure_ascii=False, indent=2) + '\n'
        '  </script>\n'
    )
    s = s.replace('</head>', seo_tags + '</head>', 1)
    print('Référencement ajouté à index.html.')
# Retouches referencement, 31 oct. 2026 : suite a l'analyse externe
# du site, petits complements sans reconstruction. Titre enrichi
# (le nom reste Connexion Prophetique en premier), description
# courte pour s'afficher en entier dans les resultats, langue fr,
# viewport, couleur theme or, balises Twitter et Open Graph
# manquantes, pays dans les donnees structurees, et bloc noscript
# avec nom, description et liens, pour les lecteurs sans
# JavaScript. Aucune donnee inventee : aucun reseau social, aucune
# adresse, aucun telephone ni e-mail, aucun contact ajoute.
seo2_marker = '<!-- Retouches referencement, 31 oct. 2026 -->'
if seo2_marker not in s:
    new_title = 'Connexion Prophétique, Structure chrétienne en Côte d\'Ivoire'
    short_desc = 'Structure chrétienne en Côte d\'Ivoire depuis 2019 : formation spirituelle, lutte contre les grossesses en milieu scolaire et réinsertion des jeunes.'
    s = s.replace('<html>', '<html lang="fr">', 1)
    if 'name="viewport"' not in s:
        s = s.replace('</head>', '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>', 1)
    if 'name="theme-color"' not in s:
        s = s.replace('</head>', '  <meta name="theme-color" content="#D4A72C">\n</head>', 1)
    s = re.sub(r'<title>[^<]*</title>', '<title>' + new_title + '</title>', s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="' + short_desc + '">', s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="' + new_title + '">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="' + short_desc + '">', s, count=1)
    seo2_tags = (
        seo2_marker + '\n'
        '  <meta property="og:site_name" content="CONNEXION PROPHETIQUE">\n'
        '  <meta property="og:locale" content="fr_FR">\n'
        '  <meta property="og:image:width" content="1200">\n'
        '  <meta property="og:image:height" content="630">\n'
        '  <meta property="og:image:alt" content="Logo CONNEXION PROPHETIQUE">\n'
        '  <meta name="twitter:card" content="summary_large_image">\n'
        '  <meta name="twitter:title" content="' + new_title + '">\n'
        '  <meta name="twitter:description" content="' + short_desc + '">\n'
        '  <meta name="twitter:image" content="' + og_image + '">\n'
    )
    s = s.replace('</head>', seo2_tags + '</head>', 1)
    seo2_data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "name": "CONNEXION PROPHETIQUE",
                "url": "https://www.connexionprophetique.com/",
                "logo": "https://www.connexionprophetique.com/logo.png",
                "description": og_desc,
                "areaServed": {"@type": "Country", "name": "Côte d'Ivoire"},
            },
            {
                "@type": "WebSite",
                "name": "CONNEXION PROPHETIQUE",
                "url": "https://www.connexionprophetique.com/",
            },
        ],
    }
    s = re.sub(r'<script type="application/ld\+json">.*?</script>',
               lambda m: '<script type="application/ld+json">\n' + json.dumps(seo2_data, ensure_ascii=False, indent=2) + '\n  </script>',
               s, count=1, flags=re.DOTALL)
    noscript_body = (
        seo2_marker + '\n'
        '  <noscript>\n'
        '    <h1>CONNEXION PROPHETIQUE</h1>\n'
        '    <p>' + short_desc + '</p>\n'
        '    <p><a href="https://www.connexionprophetique.com/">Ouvrir l\'application CONNEXION PROPHETIQUE</a></p>\n'
        '    <p><a href="https://www.connexionprophetique.com/privacy.html">Confidentialité</a></p>\n'
        '  </noscript>\n'
    )
    if '<body>' in s:
        s = s.replace('<body>', '<body>\n  ' + noscript_body, 1)
    elif '</body>' in s:
        s = s.replace('</body>', noscript_body + '</body>', 1)
    print('Retouches referencement ajoutees a index.html.')
# Contacts dans le bloc noscript, 31 oct. 2026 : contacts publics
# fournis par Axel (secretariat et e-mail de la structure), ajoutes
# au bloc noscript existant, sans toucher aux autres balises. Le
# texte reprend la description courte, defini ici pour que cette
# section fonctionne seule, meme sur une page deja patchee ou la
# section retouches est ignoree.
contact_marker = '<!-- Contacts noscript, 31 oct. 2026 -->'
if contact_marker not in s:
    contact_desc = 'Structure chrétienne en Côte d\'Ivoire depuis 2019 : formation spirituelle, lutte contre les grossesses en milieu scolaire et réinsertion des jeunes.'
    noscript_new = (
        contact_marker + '\n'
        '  <noscript>\n'
        '    <h1>CONNEXION PROPHETIQUE</h1>\n'
        '    <p>' + contact_desc + '</p>\n'
        '    <p>Secrétariat : <a href="tel:+225787406387">0787406387</a></p>\n'
        '    <p>E-mail : <a href="mailto:support@connexionprophetique.com">support@connexionprophetique.com</a></p>\n'
        '    <p><a href="https://www.connexionprophetique.com/">Ouvrir l\'application CONNEXION PROPHETIQUE</a></p>\n'
        '    <p><a href="https://www.connexionprophetique.com/privacy.html">Confidentialité</a></p>\n'
        '  </noscript>'
    )
    s = re.sub(r'<noscript>.*?</noscript>', lambda m: noscript_new, s, count=1, flags=re.DOTALL)
    print('Contacts ajoutes au bloc noscript.')
# Correction contact noscript, 31 oct. 2026 : l'adresse de la
# structure devient support@connexionprophetique.com et remplace
# info@, sur les pages deja patchees comme sur les neuves.
contact2_marker = '<!-- Correction contact noscript, 31 oct. 2026 -->'
if contact2_marker not in s:
    contact2_desc = 'Structure chrétienne en Côte d\'Ivoire depuis 2019 : formation spirituelle, lutte contre les grossesses en milieu scolaire et réinsertion des jeunes.'
    noscript_new2 = (
        contact2_marker + '\n'
        '  <noscript>\n'
        '    <h1>CONNEXION PROPHETIQUE</h1>\n'
        '    <p>' + contact2_desc + '</p>\n'
        '    <p>Secrétariat : <a href="tel:+225787406387">0787406387</a></p>\n'
        '    <p>E-mail : <a href="mailto:support@connexionprophetique.com">support@connexionprophetique.com</a></p>\n'
        '    <p><a href="https://www.connexionprophetique.com/">Ouvrir l\'application CONNEXION PROPHETIQUE</a></p>\n'
        '    <p><a href="https://www.connexionprophetique.com/privacy.html">Confidentialité</a></p>\n'
        '  </noscript>'
    )
    s = re.sub(r'<noscript>.*?</noscript>', lambda m: noscript_new2, s, count=1, flags=re.DOTALL)
    print('Contact noscript corrige vers support@.')
style = marker + "\n  <style>@font-face { font-family: 'MaterialIcons'; src: url(data:font/otf;base64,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AADkfAAA5H0AAACcAADkiAAA5IgAAACfAADkkQAA5JEAAACjAADklwAA5JcAAACkAADkywAA5MsAAACqAADkzAAA5M0AAACsAADk0gAA5NIAAACvAADk/AAA5PwAAACzAADlVgAA5VYAAAC2AADlYQAA5WEAAAC5AADlZwAA5WcAAAC6AADlkwAA5ZMAAAC+AADlvQAA5b4AAADDAADlxgAA5cYAAADFAADl+QAA5fkAAADGAADmBgAA5gYAAADIAADmCAAA5ggAAADLAADmKwAA5isAAADMAADmmQAA5pkAAADRAADmmgAA5poAAADTAADmqAAA5qkAAADUAADmxQAA5sUAAADZAADm9AAA5vQAAADaAADnkgAA55IAAAAQAADnkwAA55MAAAATAADnmgAA55oAAAAaAADnmwAA55sAAAAdAADplQAA6ZUAAABjAADplgAA6ZYAAABnAADqRwAA6kcAAAB2AADq+gAA6voAAACOAADq/QAA6v0AAACSAADsiwAA7IsAAADBAADuMgAA7jIAAAADAADuRwAA7kcAAAAGAADuUwAA7lMAAAAHAADuZwAA7mcAAAAJAADudAAA7nQAAAAKAADuhAAA7oQAAAAOAADuhQAA7oUAAAARAADujAAA7owAAAAYAADujQAA7o0AAAAbAADukwAA7pMAAAAgAADumAAA7pgAAAAhAADurwAA7q8AAAAlAADutgAA7rYAAAAmAADuuAAA7rgAAAAoAADu0QAA7tEAAAApAADu3wAA7t8AAAAqAADu/wAA7v8AAAArAADvDwAA7w8AAAAsAADvEQAA7xEAAAAvAADvGgAA7xoAAAAyAADvJwAA7ycAAAAzAADvKAAA7ygAAAA1AADvSAAA70kAAAA4AADvTgAA708AAAA8AADvWAAA71gAAABAAADvWgAA71oAAABCAADvXwAA718AAABDAADvYgAA72IAAABEAADvfwAA738AAABFAADvqAAA76gAAABHAADvqgAA76oAAABJAADvrgAA764AAABKAADvuwAA77sAAABLAADv8gAA7/IAAABOAADwDQAA8A0AAABRAADwGAAA8BgAAABSAADwGgAA8BoAAABTAADwLQAA8C0AAABWAADwLwAA8C8AAABXAADwNwAA8DcAAABZAADwRgAA8EYAAABaAADwWwAA8FsAAABdAADwXQAA8F0AAABeAADwewAA8HsAAABfAADwhwAA8IcAAABhAADwiAAA8IgAAABlAADwkQAA8JEAAABpAADw2QAA8NkAAABqAADw2wAA8NsAAABrAADw7QAA8O0AAABsAADw/wAA8P8AAABtAADxAgAA8QIAAABuAADxBwAA8QcAAABvAADxEQAA8REAAABwAADxGAAA8RgAAABxAADxIAAA8SAAAAByAADxOAAA8TgAAAB0AADxPQAA8T0AAAB4AADxRAAA8UQAAAB6AADxTQAA8U0AAAB7AADxZAAA8WQAAAB9AADxaQAA8WkAAAB+AADxkwAA8ZMAAAB/AADxlwAA8ZcAAACCAADxqgAA8aoAAACEAADxwgAA8cIAAACGAADxygAA8csAAACJAADx5wAA8ecAAACMAADx6gAA8eoAAACQAADx+wAA8fsAAACVAADyFAAA8hQAAACXAADyMAAA8jAAAACYAADyNwAA8jcAAACZAADyPAAA8jwAAACaAADyQgAA8kIAAACbAADyZgAA8mYAAACeAADybAAA8mwAAACgAADycgAA8nIAAAChAADyeAAA8ngAAACiAADyewAA8nsAAAClAADykAAA8pAAAACmAADymwAA8psAAACnAADynQAA8p4AAACoAADyrgAA8q4AAACrAADysQAA8rEAAACuAADyzgAA8s4AAACwAADy1QAA8tUAAACxAADy2gAA8toAAACyAADy8AAA8vAAAAC0AADy9wAA8vcAAAC1AADzOQAA8zkAAAC3AADzPAAA8zwAAAC4AADzSwAA80sAAAC7AADzVQAA81UAAAC8AADzbgAA824AAAC9AADzeAAA83gAAAC/AADzeQAA83kAAADCAADz4AAA8+AAAADHAADz6QAA8+oAAADJAAD0GgAA9BoAAADNAAD0LAAA9CwAAADOAAD0eAAA9HkAAADPAAD0fAAA9HwAAADSAAD0iwAA9IsAAADWAAD0oAAA9KEAAADXAAD1cAAA9XAAAAANAAD1cQAA9XEAAAAPAAD1cgAA9XIAAAASAAD1eQAA9XkAAAAZAAD1egAA9XoAAAAcAAD3dAAA93QAAABiAAD3dQAA93UAAABmAAD4JgAA+CYAAAB1AAD42QAA+NkAAACNAAD43AAA+NwAAACRAA8BagAPAWoAAADAAA8FHwAPBR8AAAAtAA8FvwAPBb8AAAAjAA8FyAAPBcgAAAA+AA8GOAAPBjgAAACTAA8GOQAPBjkAAACWAA8GoQAPBqEAAADbAAQF7AAAAWgBAAAHAGgAIOA64EfgUOB24JPgmOCc4J7goOCx4LfgyOEi4SfhOeFW4VnhX+Fo4Wrhn+G74fbiAeIG4hriOOJG4lzinOKk403jU+NW43jjruOw47Lj3OPh4+XkAuQE5BXkfeSI5JHkl+TN5NLk/OVW5WHlZ+WT5b7lxuX55gbmCOYr5prmqebF5vTnk+eb6ZbqR+r66v3si+4y7kfuU+5n7nTuhe6N7pPumO6v7rbuuO7R7t/u/+8P7xHvGu8o70nvT+9Y71rvX+9i73/vqO+q767vu+/y8A3wGPAa8C3wL/A38EbwW/Bd8HvwiPCR8Nnw2/Dt8P/xAvEH8RHxGPEg8TjxPfFE8U3xZPFp8ZPxl/Gq8cLxy/Hn8erx+/IU8jDyN/I88kLyZvJs8nLyePJ78pDym/Ke8q7ysfLO8tXy2vLw8vfzOfM880vzVfNu83nz4PPq9Br0LPR59Hz0i/Sh9XL1evd1+Cb42fjc//8AAAAg4DrgR+BQ4HbgkuCY4JrgnuCg4LHgt+DI4SLhJuE54VbhWeFe4WjhauGf4bvh9uIB4gbiGuI34kbiW+Kb4qTjTeNT41bjeOOu47DjsuPc4+Hj5eQC5ATkFeR85IjkkeSX5Mvk0uT85VblYeVn5ZPlveXG5fnmBuYI5ivmmeao5sXm9OeS55rplepH6vrq/eyL7jLuR+5T7mfudO6E7ozuk+6Y7q/utu647tHu3+7/7w/vEe8a7yfvSO9O71jvWu9f72Lvf++o76rvru+77/LwDfAY8BrwLfAv8DfwRvBb8F3we/CH8JHw2fDb8O3w//EC8QfxEfEY8SDxOPE98UTxTfFk8Wnxk/GX8arxwvHK8efx6vH78hTyMPI38jzyQvJm8mzycvJ48nvykPKb8p3yrvKx8s7y1fLa8vDy9/M58zzzS/NV827zePPg8+n0GvQs9Hj0fPSL9KD1cPV593T4JvjZ+Nz////hH8gfvR+1H5IfeR98H3sfgB9/H3EfbR9fHwwfCh77HuAe3h7cHtce1x6nHo0eVh5MHkkeNh4dHhIeAAAAHcQdJh0kHSMdBBzSHNEc0RypHKYcoxyJHIscfxwgHBccEhwNAAAb3Ru3G2AbWBtTGysbBhr/Gs0awhrDGqEAABosGhQZ5gAAAAAAABYvFZQVlRQ2EdERvxG0EaIRlgAAAAARjRGJEXYRcBFwEVgRSxEsER0RHhEYAAAQ8BDuEOgQ6BDkEOIQxhCfEJ8QnBCQEFwQRBA6EDkQKRAoECIQFBACEAEP5AAAD9gPkQ+QD38Pbg9sD2gPXw9ZD1IPPA87DzYPLg8ZDxUO7A7rDtoOxA6/DqUOpg6aDoMOaA5iDl4OWQ44DjQOLw4qDioOFg4MDgsN/Q39DeIN3A3YDcQNvg1+DXwNcA1nDU8AAAznDOAMswyiDFcMVgxLDDcAAAAAAAAITwe0B7UAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9gAAAAAAAADyAPQA9gAAAAAAAAAAAAAAAAAAAAAAAADmAOgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASgAAAAAAAAAAAAAAAAAAAAAAPABAAEIAAAAAAAAAAABgAGQAqgCsAK0A0QDTABAAEwAaAB0AYwBnAA4AEQAYABsAMwA1AGEAZQC/AMIADQAPABIAGQAcAGIAZgEABAQAAQEBE0FsbDNQSWNvbnMtUmVndWxhcgABAQE1HAGHAh6gAZUxJf+Lix6gAZUxJf+LiwwHi4v4lPiUBR0AABHjDxwAAB0AAAAAEh0AABHnEQDcAgABABMAGgAuAEYAUgBtAHkAlgCkALIAxADXAO4BCAEfATUBSQFcAW4BfgGWAawBwgHcAfYCDwImAjwCUQJkAngCjQKdArACxALXAuwDAQMQAx4DLAM6A0cDXANpA4ADlwOuA7sDzAPZA+oD+QQIBBYEKwRABE4EYwR5BI8EogSxBL8EzQTbBOkE/AUKBR8FMwVKBWEFcAWEBZQFoQWyBcMF1wXkBfEF/wYUBiIGOAZLBlkGbQZ9BpUGpga+BtQG6Ab1BxEHLQdIB2EHeQeRB6gHvQfRB+AH7gf9CBAIIggyCD8IVwhrCHkIiwidCK4IvQjZCPUJDwkgCS4JRAlWCWMJdwmECZYJowmxCb4JywndCekJ+QoJChUKKAo7Ck0KXQpvCoEKkgqhCrEKxArXCukK/AsJCx8LNgtKC1gLbQt+C5ULpAu3C8oL2QvwC/8MDQwiDDgMRgxZDGwMgAybDK8MxAzSDOIM+g0ODR4NLg0/DVANXw10DYMNkg2fDbANvg3MDdkN5A3zDgUOGw4uDjsOSA5VDmkOdg6QDqYOvA7QDuQO8w8EDxUPKw88D1EPZg99D5APog+3D9FBbGwzUEljb25zLVJlZ3VsYXJ1bmkwMDIwYWNjZXNzX3RpbWVfYmFzZWxpbmVhY2NvdW50X2JhbGFuY2Vfb3V0bGluZWRhZGRfYmFzZWxpbmVhZGRfY2lyY2xlX291dGxpbmVfYmFzZWxpbmVhZGRfb3V0bGluZWRhZG1pbl9wYW5lbF9zZXR0aW5nc19vdXRsaW5lZGFsYnVtX2Jhc2VsaW5lYWxidW1fb3V0bGluZWRhbmFseXRpY3Nfb3V0bGluZWRhcnJvd19iYWNrX2Jhc2VsaW5lYXJyb3dfYmFja19pb3NfYmFzZWxpbmVhcnJvd19iYWNrX2lvc19uZXdfcm91bmRlZGFycm93X2JhY2tfaW9zX291dGxpbmVkYXJyb3dfYmFja19pb3Nfcm91bmRlZGFycm93X2JhY2tfaW9zX3NoYXJwYXJyb3dfYmFja19vdXRsaW5lZGFycm93X2JhY2tfcm91bmRlZGFycm93X2JhY2tfc2hhcnBhcnJvd19kcm9wX2Rvd25fYmFzZWxpbmVhcnJvd19kcm9wX3VwX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9iYXNlbGluZWFycm93X2ZvcndhcmRfaW9zX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9pb3Nfb3V0bGluZWRhcnJvd19mb3J3YXJkX2lvc19yb3VuZGVkYXJyb3dfZm9yd2FyZF9pb3Nfc2hhcnBhcnJvd19mb3J3YXJkX291dGxpbmVkYXJyb3dfZm9yd2FyZF9yb3VuZGVkYXJyb3dfZm9yd2FyZF9zaGFycGFycm93X3JpZ2h0X2Jhc2VsaW5lYXJyb3dfdXB3YXJkX2Jhc2VsaW5lYXJ0aWNsZV9vdXRsaW5lZGFzc2lnbm1lbnRfb3V0bGluZWRhdHRhY2hfZmlsZV9iYXNlbGluZWF1ZGlvX2ZpbGVfb3V0bGluZWRhdXRvX2F3ZXNvbWVfYmFzZWxpbmVhdXRvX3N0b3JpZXNfb3V0bGluZWRiYWNrdXBfb3V0bGluZWRiYWRnZV9iYXNlbGluZWJhZGdlX291dGxpbmVkYmxvY2tfb3V0bGluZWRib29rX291dGxpbmVkYnJva2VuX2ltYWdlX291dGxpbmVkY2FrZV9vdXRsaW5lZGNhbGVuZGFyX21vbnRoX291dGxpbmVkY2FsZW5kYXJfdG9kYXlfYmFzZWxpbmVjYWxlbmRhcl90b2RheV9vdXRsaW5lZGNhbGxfYmFzZWxpbmVjYWxsX2VuZF9iYXNlbGluZWNhbGxfb3V0bGluZWRjYW1wYWlnbl9vdXRsaW5lZGNhbmNlbF9iYXNlbGluZWNhbmNlbF9vdXRsaW5lZGNoZWNrX2Jhc2VsaW5lY2hlY2tfY2lyY2xlX2Jhc2VsaW5lY2hlY2tfY2lyY2xlX291dGxpbmVkY2hlY2tfb3V0bGluZWRjaGV2cm9uX2xlZnRfYmFzZWxpbmVjaGV2cm9uX3JpZ2h0X2Jhc2VsaW5lY2hldnJvbl9yaWdodF9vdXRsaW5lZGNoaWxkX2NhcmVfb3V0bGluZWRjaHVyY2hfb3V0bGluZWRjbGVhcl9iYXNlbGluZWNsZWFyX291dGxpbmVkY2xvc2VfYmFzZWxpbmVjbG9zZV9vdXRsaW5lZGNsb3VkX2RvbmVfb3V0bGluZWRjbG91ZF9vdXRsaW5lZGNvbnRlbnRfY29weV9vdXRsaW5lZGNyZWRpdF9jYXJkX2Jhc2VsaW5lZGVsZXRlX2ZvcmV2ZXJfb3V0bGluZWRkZWxldGVfb3V0bGluZV9iYXNlbGluZWRlbGV0ZV9vdXRsaW5lZGRlc2NyaXB0aW9uX291dGxpbmVkZGV2aWNlc19vdXRsaW5lZGRvbmVfYmFzZWxpbmVkb3dubG9hZF9iYXNlbGluZWRvd25sb2FkX291dGxpbmVkZHJhZ19oYW5kbGVfYmFzZWxpbmVlZGl0X2Jhc2VsaW5lZWRpdF9vdXRsaW5lZGVtYWlsX291dGxpbmVkZW1vamlfZXZlbnRzX291dGxpbmVkZXJyb3JfYmFzZWxpbmVlcnJvcl9vdXRsaW5lX2Jhc2VsaW5lZXZlbnRfYnVzeV9vdXRsaW5lZGV2ZW50X291dGxpbmVkZXhwYW5kX21vcmVfYmFzZWxpbmVleHBsb3JlX291dGxpbmVkZmFtaWx5X3Jlc3Ryb29tX291dGxpbmVkZmF2b3JpdGVfYmFzZWxpbmVmYXZvcml0ZV9ib3JkZXJfYmFzZWxpbmVmaWxlX2Rvd25sb2FkX291dGxpbmVkZmlsZV91cGxvYWRfb3V0bGluZWRmbGFnX291dGxpbmVkZmxpcF9jYW1lcmFfYW5kcm9pZF9iYXNlbGluZWZsaXBfY2FtZXJhX2FuZHJvaWRfb3V0bGluZWRmbGlwX2NhbWVyYV9hbmRyb2lkX3JvdW5kZWRmbGlwX2NhbWVyYV9hbmRyb2lkX3NoYXJwZmxpcF9jYW1lcmFfaW9zX2Jhc2VsaW5lZmxpcF9jYW1lcmFfaW9zX291dGxpbmVkZmxpcF9jYW1lcmFfaW9zX3JvdW5kZWRmbGlwX2NhbWVyYV9pb3Nfc2hhcnBmb2xkZXJfb3Blbl9iYXNlbGluZWZvbGRlcl9vdXRsaW5lZGdyb3VwX291dGxpbmVkZ3JvdXBzX291dGxpbmVkaGVhZHBob25lc19vdXRsaW5lZGhpZ2hsaWdodF9vdXRsaW5lZGhpc3Rvcnlfb3V0bGluZWRob21lX291dGxpbmVkaG91cmdsYXNzX2VtcHR5X291dGxpbmVkaG93X3RvX3ZvdGVfb3V0bGluZWRpbWFnZV9vdXRsaW5lZGlvc19zaGFyZV9iYXNlbGluZWlvc19zaGFyZV9vdXRsaW5lZGlvc19zaGFyZV9yb3VuZGVkaW9zX3NoYXJlX3NoYXJwa2V5Ym9hcmRfYXJyb3dfZG93bl9iYXNlbGluZWtleWJvYXJkX2Fycm93X2Rvd25fb3V0bGluZWRrZXlib2FyZF9hcnJvd191cF9iYXNlbGluZWtleWJvYXJkX291dGxpbmVkbGFiZWxfb3V0bGluZWRsaWJyYXJ5X211c2ljX2Jhc2VsaW5lbGlnaHRidWxiX291dGxpbmVkbGlua19vdXRsaW5lZGxvY2F0aW9uX29uX291dGxpbmVkbG9ja19iYXNlbGluZWxvY2tfb3Blbl9iYXNlbGluZWxvY2tfb3V0bGluZWRsb2dpbl9iYXNlbGluZW1haWxfb3V0bGluZWRtZW51X2Jhc2VsaW5lbWVudV9ib29rX291dGxpbmVkbWljX2Jhc2VsaW5lbWljX29mZl9iYXNlbGluZW1pY19vZmZfb3V0bGluZWRtaWNfb3V0bGluZWRtb3JlX2hvcml6X2Jhc2VsaW5lbW9yZV9ob3Jpel9vdXRsaW5lZG1vcmVfaG9yaXpfcm91bmRlZG1vcmVfaG9yaXpfc2hhcnBtb3JlX3ZlcnRfYmFzZWxpbmVtb3JlX3ZlcnRfb3V0bGluZWRtb3JlX3ZlcnRfcm91bmRlZG1vcmVfdmVydF9zaGFycG1vdmVfdXBfb3V0bGluZWRtdXNpY19ub3RlX2Jhc2VsaW5lbXVzaWNfbm90ZV9vdXRsaW5lZG5ld3NwYXBlcl9vdXRsaW5lZG5pZ2h0bGlnaHRfb3V0bGluZWRub3RlX291dGxpbmVkbm90aWZpY2F0aW9uc19vdXRsaW5lZG9uZGVtYW5kX3ZpZGVvX291dGxpbmVkb3Blbl9pbl9uZXdfb3V0bGluZWRwYXVzZV9iYXNlbGluZXBhdXNlX2NpcmNsZV9iYXNlbGluZXBheW1lbnRzX291dGxpbmVkcGVvcGxlX291dGxpbmVfYmFzZWxpbmVwZW9wbGVfb3V0bGluZWRwZXJtX21lZGlhX291dGxpbmVkcGVyc29uX2FkZF9vdXRsaW5lZHBlcnNvbl9iYXNlbGluZXBlcnNvbl9vdXRsaW5lX2Jhc2VsaW5lcGVyc29uX291dGxpbmVkcGhvbmVfb3V0bGluZWRwaG90b19jYW1lcmFfb3V0bGluZWRwaG90b19saWJyYXJ5X291dGxpbmVkcGhvdG9fb3V0bGluZWRwbGF5X2Fycm93X2Jhc2VsaW5lcGxheV9hcnJvd19vdXRsaW5lZHBsYXlfY2lyY2xlX2Jhc2VsaW5lcGxheV9jaXJjbGVfZmlsbGVkX2Jhc2VsaW5lcGxheV9jaXJjbGVfb3V0bGluZWRwbGF5bGlzdF9hZGRfYmFzZWxpbmVwcmludF9vdXRsaW5lZHB1Ymxpc2hfb3V0bGluZWRxcl9jb2RlX3NjYW5uZXJfb3V0bGluZWRxdWV1ZV9tdXNpY19iYXNlbGluZXJlY2VpcHRfb3V0bGluZWRyZWZyZXNoX291dGxpbmVkc2NoZWR1bGVfYmFzZWxpbmVzY2hlZHVsZV9vdXRsaW5lZHNjaG9vbF9vdXRsaW5lZHNjcmVlbl9zaGFyZV9iYXNlbGluZXNlYXJjaF9iYXNlbGluZXNlYXJjaF9vdXRsaW5lZHNlbmRfb3V0bGluZWRzZXR0aW5nc19vdXRsaW5lZHNoYXJlX2Jhc2VsaW5lc2hhcmVfb3V0bGluZWRzaGFyZV9yb3VuZGVkc2hhcmVfc2hhcnBzaGllbGRfb3V0bGluZWRza2lwX25leHRfYmFzZWxpbmVza2lwX3ByZXZpb3VzX2Jhc2VsaW5lc21hcnRwaG9uZV9iYXNlbGluZXN0YXJfYmFzZWxpbmVzdGFyX291dGxpbmVkc3RvcF9iYXNlbGluZXN0b3BfY2lyY2xlX291dGxpbmVkc3RvcF9vdXRsaW5lZHN0b3Bfc2NyZWVuX3NoYXJlX2Jhc2VsaW5lc3dpdGNoX2NhbWVyYV9iYXNlbGluZXN5c3RlbV91cGRhdGVfb3V0bGluZWR0ZXh0X2ZpZWxkc19vdXRsaW5lZHVwbG9hZF9maWxlX291dGxpbmVkdXBsb2FkX291dGxpbmVkdmVyaWZpZWRfYmFzZWxpbmV2ZXJpZmllZF9vdXRsaW5lZHZlcmlmaWVkX3VzZXJfYmFzZWxpbmV2aWRlb2NhbV9iYXNlbGluZXZpZGVvY2FtX29mZl9iYXNlbGluZXZpZGVvY2FtX29mZl9vdXRsaW5lZHZpc2liaWxpdHlfb2ZmX291dGxpbmVkdmlzaWJpbGl0eV9vdXRsaW5lZHZvbHVtZV91cF9iYXNlbGluZXdvcmtfb3V0bGluZV9iYXNlbGluZXdvcmtzcGFjZV9wcmVtaXVtX291dGxpbmVkAAABAYjaANwCAAEABAAHAE8AnQC6AP8BHAG6AgMCYAK5At0C+gM0A1EDiwOoA8wEEQQ1BEUEVQR5BJUEsQTqBQYFKgVuBZIFogXFBhYGswcKB2EHrQhMCLkJMQnTCikKdwrIC2gL3QwZDF8Mqw0fDZ0OOg54DsoO5Q8bD2UPgA+ZD7IPyxDPEUARcRGiEdMSBBJ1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) format('opentype'); }</style>\n"
if marker in s:
    nouveau_b64 = re.search(r'data:font/otf;base64,([A-Za-z0-9+/=]+)', style).group(1)
    s2 = re.sub(r'data:font/otf;base64,[A-Za-z0-9+/=]+', 'data:font/otf;base64,' + nouveau_b64, s, count=1)
    if s2 != s:
        s = s2
        print('Police MaterialIcons mise à jour dans index.html.')
    else:
        print('Police déjà présente dans index.html.')
    p.write_text(s)
    raise SystemExit(0)
s = s.replace('</head>', style + '</head>', 1)
p.write_text(s)
print('Police MaterialIcons ajoutée à index.html.')
