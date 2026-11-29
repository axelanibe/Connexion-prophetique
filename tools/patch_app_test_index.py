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
style = marker + "\n  <style>@font-face { font-family: 'MaterialIcons'; src: url(data:font/otf;base64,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AADkfAAA5H0AAACcAADkiAAA5IgAAACfAADkkQAA5JEAAACjAADklwAA5JcAAACkAADkywAA5MsAAACqAADkzAAA5M0AAACsAADk0gAA5NIAAACvAADk/AAA5PwAAACzAADlVgAA5VYAAAC3AADlYQAA5WEAAAC6AADlZwAA5WcAAAC7AADlkwAA5ZMAAAC/AADlvQAA5b4AAADEAADlxgAA5cYAAADGAADl+QAA5fkAAADHAADmBgAA5gYAAADJAADmCAAA5ggAAADMAADmKwAA5isAAADNAADmmQAA5pkAAADSAADmmgAA5poAAADUAADmqAAA5qkAAADVAADmxQAA5sUAAADaAADm9AAA5vQAAADbAADnkgAA55IAAAAQAADnkwAA55MAAAATAADnmgAA55oAAAAaAADnmwAA55sAAAAdAADplQAA6ZUAAABjAADplgAA6ZYAAABnAADqRwAA6kcAAAB2AADq+gAA6voAAACOAADq/QAA6v0AAACSAADsiwAA7IsAAADCAADuMgAA7jIAAAADAADuRwAA7kcAAAAGAADuUwAA7lMAAAAHAADuZwAA7mcAAAAJAADudAAA7nQAAAAKAADuhAAA7oQAAAAOAADuhQAA7oUAAAARAADujAAA7owAAAAYAADujQAA7o0AAAAbAADukwAA7pMAAAAgAADumAAA7pgAAAAhAADurwAA7q8AAAAlAADutgAA7rYAAAAmAADuuAAA7rgAAAAoAADu0QAA7tEAAAApAADu3wAA7t8AAAAqAADu/wAA7v8AAAArAADvDwAA7w8AAAAsAADvEQAA7xEAAAAvAADvGgAA7xoAAAAyAADvJwAA7ycAAAAzAADvKAAA7ygAAAA1AADvSAAA70kAAAA4AADvTgAA708AAAA8AADvWAAA71gAAABAAADvWgAA71oAAABCAADvXwAA718AAABDAADvYgAA72IAAABEAADvfwAA738AAABFAADvqAAA76gAAABHAADvqgAA76oAAABJAADvrgAA764AAABKAADvuwAA77sAAABLAADv8gAA7/IAAABOAADwDQAA8A0AAABRAADwGAAA8BgAAABSAADwGgAA8BoAAABTAADwLQAA8C0AAABWAADwLwAA8C8AAABXAADwNwAA8DcAAABZAADwRgAA8EYAAABaAADwWwAA8FsAAABdAADwXQAA8F0AAABeAADwewAA8HsAAABfAADwhwAA8IcAAABhAADwiAAA8IgAAABlAADwkQAA8JEAAABpAADw2QAA8NkAAABqAADw2wAA8NsAAABrAADw7QAA8O0AAABsAADw/wAA8P8AAABtAADxAgAA8QIAAABuAADxBwAA8QcAAABvAADxEQAA8REAAABwAADxGAAA8RgAAABxAADxIAAA8SAAAAByAADxOAAA8TgAAAB0AADxPQAA8T0AAAB4AADxRAAA8UQAAAB6AADxTQAA8U0AAAB7AADxZAAA8WQAAAB9AADxaQAA8WkAAAB+AADxkwAA8ZMAAAB/AADxlwAA8ZcAAACCAADxqgAA8aoAAACEAADxwgAA8cIAAACGAADxygAA8csAAACJAADx5wAA8ecAAACMAADx6gAA8eoAAACQAADx+wAA8fsAAACVAADyFAAA8hQAAACXAADyMAAA8jAAAACYAADyNwAA8jcAAACZAADyPAAA8jwAAACaAADyQgAA8kIAAACbAADyZgAA8mYAAACeAADybAAA8mwAAACgAADycgAA8nIAAAChAADyeAAA8ngAAACiAADyewAA8nsAAAClAADykAAA8pAAAACmAADymwAA8psAAACnAADynQAA8p4AAACoAADyrgAA8q4AAACrAADysQAA8rEAAACuAADyzgAA8s4AAACwAADy1QAA8tUAAACxAADy2gAA8toAAACyAADy7wAA8vAAAAC0AADy9wAA8vcAAAC2AADzOQAA8zkAAAC4AADzPAAA8zwAAAC5AADzSwAA80sAAAC8AADzVQAA81UAAAC9AADzbgAA824AAAC+AADzeAAA83gAAADAAADzeQAA83kAAADDAADz4AAA8+AAAADIAADz6QAA8+oAAADKAAD0GgAA9BoAAADOAAD0LAAA9CwAAADPAAD0eAAA9HkAAADQAAD0fAAA9HwAAADTAAD0iwAA9IsAAADXAAD0oAAA9KEAAADYAAD1cAAA9XAAAAANAAD1cQAA9XEAAAAPAAD1cgAA9XIAAAASAAD1eQAA9XkAAAAZAAD1egAA9XoAAAAcAAD3dAAA93QAAABiAAD3dQAA93UAAABmAAD4JgAA+CYAAAB1AAD42QAA+NkAAACNAAD43AAA+NwAAACRAA8BagAPAWoAAADBAA8FHwAPBR8AAAAtAA8FvwAPBb8AAAAjAA8FyAAPBcgAAAA+AA8GOAAPBjgAAACTAA8GOQAPBjkAAACWAA8GoQAPBqEAAADcAAQF7AAAAWgBAAAHAGgAIOA64EfgUOB24JPgmOCc4J7goOCx4LfgyOEi4SfhOeFW4VnhX+Fo4Wrhn+G74fbiAeIG4hriOOJG4lzinOKk403jU+NW43jjruOw47Lj3OPh4+XkAuQE5BXkfeSI5JHkl+TN5NLk/OVW5WHlZ+WT5b7lxuX55gbmCOYr5prmqebF5vTnk+eb6ZbqR+r66v3si+4y7kfuU+5n7nTuhe6N7pPumO6v7rbuuO7R7t/u/+8P7xHvGu8o70nvT+9Y71rvX+9i73/vqO+q767vu+/y8A3wGPAa8C3wL/A38EbwW/Bd8HvwiPCR8Nnw2/Dt8P/xAvEH8RHxGPEg8TjxPfFE8U3xZPFp8ZPxl/Gq8cLxy/Hn8erx+/IU8jDyN/I88kLyZvJs8nLyePJ78pDym/Ke8q7ysfLO8tXy2vLw8vfzOfM880vzVfNu83nz4PPq9Br0LPR59Hz0i/Sh9XL1evd1+Cb42fjc//8AAAAg4DrgR+BQ4HbgkuCY4JrgnuCg4LHgt+DI4SLhJuE54VbhWeFe4WjhauGf4bvh9uIB4gbiGuI34kbiW+Kb4qTjTeNT41bjeOOu47DjsuPc4+Hj5eQC5ATkFeR85IjkkeSX5Mvk0uT85VblYeVn5ZPlveXG5fnmBuYI5ivmmeao5sXm9OeS55rplepH6vrq/eyL7jLuR+5T7mfudO6E7ozuk+6Y7q/utu647tHu3+7/7w/vEe8a7yfvSO9O71jvWu9f72Lvf++o76rvru+77/LwDfAY8BrwLfAv8DfwRvBb8F3we/CH8JHw2fDb8O3w//EC8QfxEfEY8SDxOPE98UTxTfFk8Wnxk/GX8arxwvHK8efx6vH78hTyMPI38jzyQvJm8mzycvJ48nvykPKb8p3yrvKx8s7y1fLa8u/y9/M58zzzS/NV827zePPg8+n0GvQs9Hj0fPSL9KD1cPV593T4JvjZ+Nz////hH8gfvR+1H5IfeR98H3sfgB9/H3EfbR9fHwwfCh77HuAe3h7cHtce1x6nHo0eVh5MHkkeNh4dHhIeAAAAHcQdJh0kHSMdBBzSHNEc0RypHKYcoxyJHIscfxwgHBccEhwNAAAb3Ru3G2EbWRtUGywbBxsAGs4awxrEGqIAABotGhUZ5wAAAAAAABYvFZQVlRQ3EdERvxG0EaIRlgAAAAARjRGJEXYRcBFwEVgRSxEsER0RHhEYAAAQ8BDuEOgQ6BDkEOIQxhCfEJ8QnBCQEFwQRBA6EDkQKRAoECIQFBACEAEP5AAAD9gPkQ+QD38Pbg9sD2gPXw9ZD1IPPA87DzYPLg8ZDxUO7A7rDtoOxA6/DqUOpg6aDoMOaA5iDl4OWQ44DjQOLw4qDioOFg4MDgsN/Q39DeIN3A3YDcUNvw1/DX0NcQ1oDVAAAAzoDOEMtAyjDFgMVwxMDDgAAAAAAAAITwe0B7UAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9gAAAAAAAADyAPQA9gAAAAAAAAAAAAAAAAAAAAAAAADmAOgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASgAAAAAAAAAAAAAAAAAAAAAAPABAAEIAAAAAAAAAAABgAGQAqgCsAK0A0gDUABAAEwAaAB0AYwBnAA4AEQAYABsAMwA1AGEAZQDAAMMADQAPABIAGQAcAGIAZgEABAQAAQEBE0FsbDNQSWNvbnMtUmVndWxhcgABAQE1HAGHAh6gAZUxJf+Lix6gAZUxJf+LiwwHi4v4lPiUBR0AABH6DxwAAB0AAAAAEh0AABH+EQDdAgABABMAGgAuAEYAUgBtAHkAlgCkALIAxADXAO4BCAEfATUBSQFcAW4BfgGWAawBwgHcAfYCDwImAjwCUQJkAngCjQKdArACxALXAuwDAQMQAx4DLAM6A0cDXANpA4ADlwOuA7sDzAPZA+oD+QQIBBYEKwRABE4EYwR5BI8EogSxBL8EzQTbBOkE/AUKBR8FMwVKBWEFcAWEBZQFoQWyBcMF1wXkBfEF/wYUBiIGOAZLBlkGbQZ9BpUGpga+BtQG6Ab1BxEHLQdIB2EHeQeRB6gHvQfRB+AH7gf9CBAIIggyCD8IVwhrCHkIiwidCK4IvQjZCPUJDwkgCS4JRAlWCWMJdwmECZYJowmxCb4JywndCekJ+QoJChUKKAo7Ck0KXQpvCoEKkgqhCrEKxArXCukK/AsJCx8LNgtKC1gLbQt+C5ULpAu3C8oL2QvwC/8MDQwiDDgMRgxZDGwMgAybDK8MxAzSDOIM+g0ODSMNMw1DDVQNZQ10DYkNmA2nDbQNxQ3TDeEN7g35DggOGg4wDkMOUA5dDmoOfg6LDqUOuw7RDuUO+Q8IDxkPKg9AD1EPZg97D5IPpQ+3D8wP5kFsbDNQSWNvbnMtUmVndWxhcnVuaTAwMjBhY2Nlc3NfdGltZV9iYXNlbGluZWFjY291bnRfYmFsYW5jZV9vdXRsaW5lZGFkZF9iYXNlbGluZWFkZF9jaXJjbGVfb3V0bGluZV9iYXNlbGluZWFkZF9vdXRsaW5lZGFkbWluX3BhbmVsX3NldHRpbmdzX291dGxpbmVkYWxidW1fYmFzZWxpbmVhbGJ1bV9vdXRsaW5lZGFuYWx5dGljc19vdXRsaW5lZGFycm93X2JhY2tfYmFzZWxpbmVhcnJvd19iYWNrX2lvc19iYXNlbGluZWFycm93X2JhY2tfaW9zX25ld19yb3VuZGVkYXJyb3dfYmFja19pb3Nfb3V0bGluZWRhcnJvd19iYWNrX2lvc19yb3VuZGVkYXJyb3dfYmFja19pb3Nfc2hhcnBhcnJvd19iYWNrX291dGxpbmVkYXJyb3dfYmFja19yb3VuZGVkYXJyb3dfYmFja19zaGFycGFycm93X2Ryb3BfZG93bl9iYXNlbGluZWFycm93X2Ryb3BfdXBfYmFzZWxpbmVhcnJvd19mb3J3YXJkX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9pb3NfYmFzZWxpbmVhcnJvd19mb3J3YXJkX2lvc19vdXRsaW5lZGFycm93X2ZvcndhcmRfaW9zX3JvdW5kZWRhcnJvd19mb3J3YXJkX2lvc19zaGFycGFycm93X2ZvcndhcmRfb3V0bGluZWRhcnJvd19mb3J3YXJkX3JvdW5kZWRhcnJvd19mb3J3YXJkX3NoYXJwYXJyb3dfcmlnaHRfYmFzZWxpbmVhcnJvd191cHdhcmRfYmFzZWxpbmVhcnRpY2xlX291dGxpbmVkYXNzaWdubWVudF9vdXRsaW5lZGF0dGFjaF9maWxlX2Jhc2VsaW5lYXVkaW9fZmlsZV9vdXRsaW5lZGF1dG9fYXdlc29tZV9iYXNlbGluZWF1dG9fc3Rvcmllc19vdXRsaW5lZGJhY2t1cF9vdXRsaW5lZGJhZGdlX2Jhc2VsaW5lYmFkZ2Vfb3V0bGluZWRibG9ja19vdXRsaW5lZGJvb2tfb3V0bGluZWRicm9rZW5faW1hZ2Vfb3V0bGluZWRjYWtlX291dGxpbmVkY2FsZW5kYXJfbW9udGhfb3V0bGluZWRjYWxlbmRhcl90b2RheV9iYXNlbGluZWNhbGVuZGFyX3RvZGF5X291dGxpbmVkY2FsbF9iYXNlbGluZWNhbGxfZW5kX2Jhc2VsaW5lY2FsbF9vdXRsaW5lZGNhbXBhaWduX291dGxpbmVkY2FuY2VsX2Jhc2VsaW5lY2FuY2VsX291dGxpbmVkY2hlY2tfYmFzZWxpbmVjaGVja19jaXJjbGVfYmFzZWxpbmVjaGVja19jaXJjbGVfb3V0bGluZWRjaGVja19vdXRsaW5lZGNoZXZyb25fbGVmdF9iYXNlbGluZWNoZXZyb25fcmlnaHRfYmFzZWxpbmVjaGV2cm9uX3JpZ2h0X291dGxpbmVkY2hpbGRfY2FyZV9vdXRsaW5lZGNodXJjaF9vdXRsaW5lZGNsZWFyX2Jhc2VsaW5lY2xlYXJfb3V0bGluZWRjbG9zZV9iYXNlbGluZWNsb3NlX291dGxpbmVkY2xvdWRfZG9uZV9vdXRsaW5lZGNsb3VkX291dGxpbmVkY29udGVudF9jb3B5X291dGxpbmVkY3JlZGl0X2NhcmRfYmFzZWxpbmVkZWxldGVfZm9yZXZlcl9vdXRsaW5lZGRlbGV0ZV9vdXRsaW5lX2Jhc2VsaW5lZGVsZXRlX291dGxpbmVkZGVzY3JpcHRpb25fb3V0bGluZWRkZXZpY2VzX291dGxpbmVkZG9uZV9iYXNlbGluZWRvd25sb2FkX2Jhc2VsaW5lZG93bmxvYWRfb3V0bGluZWRkcmFnX2hhbmRsZV9iYXNlbGluZWVkaXRfYmFzZWxpbmVlZGl0X291dGxpbmVkZW1haWxfb3V0bGluZWRlbW9qaV9ldmVudHNfb3V0bGluZWRlcnJvcl9iYXNlbGluZWVycm9yX291dGxpbmVfYmFzZWxpbmVldmVudF9idXN5X291dGxpbmVkZXZlbnRfb3V0bGluZWRleHBhbmRfbW9yZV9iYXNlbGluZWV4cGxvcmVfb3V0bGluZWRmYW1pbHlfcmVzdHJvb21fb3V0bGluZWRmYXZvcml0ZV9iYXNlbGluZWZhdm9yaXRlX2JvcmRlcl9iYXNlbGluZWZpbGVfZG93bmxvYWRfb3V0bGluZWRmaWxlX3VwbG9hZF9vdXRsaW5lZGZsYWdfb3V0bGluZWRmbGlwX2NhbWVyYV9hbmRyb2lkX2Jhc2VsaW5lZmxpcF9jYW1lcmFfYW5kcm9pZF9vdXRsaW5lZGZsaXBfY2FtZXJhX2FuZHJvaWRfcm91bmRlZGZsaXBfY2FtZXJhX2FuZHJvaWRfc2hhcnBmbGlwX2NhbWVyYV9pb3NfYmFzZWxpbmVmbGlwX2NhbWVyYV9pb3Nfb3V0bGluZWRmbGlwX2NhbWVyYV9pb3Nfcm91bmRlZGZsaXBfY2FtZXJhX2lvc19zaGFycGZvbGRlcl9vcGVuX2Jhc2VsaW5lZm9sZGVyX291dGxpbmVkZ3JvdXBfb3V0bGluZWRncm91cHNfb3V0bGluZWRoZWFkcGhvbmVzX291dGxpbmVkaGlnaGxpZ2h0X291dGxpbmVkaGlzdG9yeV9vdXRsaW5lZGhvbWVfb3V0bGluZWRob3VyZ2xhc3NfZW1wdHlfb3V0bGluZWRob3dfdG9fdm90ZV9vdXRsaW5lZGltYWdlX291dGxpbmVkaW9zX3NoYXJlX2Jhc2VsaW5laW9zX3NoYXJlX291dGxpbmVkaW9zX3NoYXJlX3JvdW5kZWRpb3Nfc2hhcmVfc2hhcnBrZXlib2FyZF9hcnJvd19kb3duX2Jhc2VsaW5la2V5Ym9hcmRfYXJyb3dfZG93bl9vdXRsaW5lZGtleWJvYXJkX2Fycm93X3VwX2Jhc2VsaW5la2V5Ym9hcmRfb3V0bGluZWRsYWJlbF9vdXRsaW5lZGxpYnJhcnlfbXVzaWNfYmFzZWxpbmVsaWdodGJ1bGJfb3V0bGluZWRsaW5rX291dGxpbmVkbG9jYXRpb25fb25fb3V0bGluZWRsb2NrX2Jhc2VsaW5lbG9ja19vcGVuX2Jhc2VsaW5lbG9ja19vdXRsaW5lZGxvZ2luX2Jhc2VsaW5lbWFpbF9vdXRsaW5lZG1lbnVfYmFzZWxpbmVtZW51X2Jvb2tfb3V0bGluZWRtaWNfYmFzZWxpbmVtaWNfb2ZmX2Jhc2VsaW5lbWljX29mZl9vdXRsaW5lZG1pY19vdXRsaW5lZG1vcmVfaG9yaXpfYmFzZWxpbmVtb3JlX2hvcml6X291dGxpbmVkbW9yZV9ob3Jpel9yb3VuZGVkbW9yZV9ob3Jpel9zaGFycG1vcmVfdmVydF9iYXNlbGluZW1vcmVfdmVydF9vdXRsaW5lZG1vcmVfdmVydF9yb3VuZGVkbW9yZV92ZXJ0X3NoYXJwbW92ZV91cF9vdXRsaW5lZG11c2ljX25vdGVfYmFzZWxpbmVtdXNpY19ub3RlX291dGxpbmVkbmV3c3BhcGVyX291dGxpbmVkbmlnaHRsaWdodF9vdXRsaW5lZG5vdGVfb3V0bGluZWRub3RpZmljYXRpb25zX291dGxpbmVkb25kZW1hbmRfdmlkZW9fb3V0bGluZWRvcGVuX2luX25ld19vdXRsaW5lZHBhdXNlX2Jhc2VsaW5lcGF1c2VfY2lyY2xlX2Jhc2VsaW5lcGF5bWVudHNfb3V0bGluZWRwZW9wbGVfb3V0bGluZV9iYXNlbGluZXBlb3BsZV9vdXRsaW5lZHBlcm1fbWVkaWFfb3V0bGluZWRwZXJzb25fYWRkX291dGxpbmVkcGVyc29uX2Jhc2VsaW5lcGVyc29uX291dGxpbmVfYmFzZWxpbmVwZXJzb25fb3V0bGluZWRwaG9uZV9vdXRsaW5lZHBob3RvX2NhbWVyYV9vdXRsaW5lZHBob3RvX2xpYnJhcnlfb3V0bGluZWRwaG90b19vdXRsaW5lZHBsYXlfYXJyb3dfYmFzZWxpbmVwbGF5X2Fycm93X291dGxpbmVkcGxheV9jaXJjbGVfYmFzZWxpbmVwbGF5X2NpcmNsZV9maWxsZWRfYmFzZWxpbmVwbGF5X2NpcmNsZV9vdXRsaW5lZHBsYXlsaXN0X2FkZF9iYXNlbGluZXByaW50X291dGxpbmVkcHVibGlzaF9vdXRsaW5lZHFyX2NvZGVfc2Nhbm5lcl9vdXRsaW5lZHF1ZXVlX211c2ljX2Jhc2VsaW5lcmVjZWlwdF9sb25nX291dGxpbmVkcmVjZWlwdF9vdXRsaW5lZHJlZnJlc2hfb3V0bGluZWRzY2hlZHVsZV9iYXNlbGluZXNjaGVkdWxlX291dGxpbmVkc2Nob29sX291dGxpbmVkc2NyZWVuX3NoYXJlX2Jhc2VsaW5lc2VhcmNoX2Jhc2VsaW5lc2VhcmNoX291dGxpbmVkc2VuZF9vdXRsaW5lZHNldHRpbmdzX291dGxpbmVkc2hhcmVfYmFzZWxpbmVzaGFyZV9vdXRsaW5lZHNoYXJlX3JvdW5kZWRzaGFyZV9zaGFycHNoaWVsZF9vdXRsaW5lZHNraXBfbmV4dF9iYXNlbGluZXNraXBfcHJldmlvdXNfYmFzZWxpbmVzbWFydHBob25lX2Jhc2VsaW5lc3Rhcl9iYXNlbGluZXN0YXJfb3V0bGluZWRzdG9wX2Jhc2VsaW5lc3RvcF9jaXJjbGVfb3V0bGluZWRzdG9wX291dGxpbmVkc3RvcF9zY3JlZW5fc2hhcmVfYmFzZWxpbmVzd2l0Y2hfY2FtZXJhX2Jhc2VsaW5lc3lzdGVtX3VwZGF0ZV9vdXRsaW5lZHRleHRfZmllbGRzX291dGxpbmVkdXBsb2FkX2ZpbGVfb3V0bGluZWR1cGxvYWRfb3V0bGluZWR2ZXJpZmllZF9iYXNlbGluZXZlcmlmaWVkX291dGxpbmVkdmVyaWZpZWRfdXNlcl9iYXNlbGluZXZpZGVvY2FtX2Jhc2VsaW5ldmlkZW9jYW1fb2ZmX2Jhc2VsaW5ldmlkZW9jYW1fb2ZmX291dGxpbmVkdmlzaWJpbGl0eV9vZmZfb3V0bGluZWR2aXNpYmlsaXR5X291dGxpbmVkdm9sdW1lX3VwX2Jhc2VsaW5ld29ya19vdXRsaW5lX2Jhc2VsaW5ld29ya3NwYWNlX3ByZW1pdW1fb3V0bGluZWQAAAEBiNsA3QIAAQAEAAcATwCdALoA/wEcAboCAwJgArkC3QL6AzQDUQOLA6gDzAQRBDUERQRVBHkElQSxBOoFBgUqBW4FkgWiBcUGFgazBwoHYQetCEwIuQkxCdMKKQp3CsgLaAvdDBkMXwyrDR8NnQ46DngOyg7lDxsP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) format('opentype'); }</style>\n"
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
