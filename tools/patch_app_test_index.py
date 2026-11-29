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
style = marker + "\n  <style>@font-face { font-family: 'MaterialIcons'; src: url(data:font/otf;base64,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AADkFQAA5BUAAACXAADkfAAA5H0AAACfAADkiAAA5IgAAACiAADkkQAA5JEAAACmAADklwAA5JcAAACnAADkywAA5MsAAACtAADkzAAA5M0AAACvAADk0gAA5NIAAACyAADk/AAA5PwAAAC3AADlVgAA5VYAAAC7AADlYQAA5WEAAAC+AADlZwAA5WcAAAC/AADlkwAA5ZMAAADDAADlvQAA5b4AAADIAADlxgAA5cYAAADKAADl+QAA5fkAAADLAADmBgAA5gYAAADNAADmCAAA5ggAAADQAADmKwAA5isAAADRAADmmQAA5pkAAADWAADmmgAA5poAAADYAADmqAAA5qkAAADaAADmxQAA5sUAAADgAADm9AAA5vQAAADhAADnkgAA55IAAAAQAADnkwAA55MAAAATAADnmgAA55oAAAAaAADnmwAA55sAAAAdAADplQAA6ZUAAABmAADplgAA6ZYAAABqAADqRwAA6kcAAAB5AADq+gAA6voAAACRAADq/QAA6v0AAACVAADsiwAA7IsAAADGAADuMgAA7jIAAAADAADuRwAA7kcAAAAGAADuUwAA7lMAAAAHAADuZwAA7mcAAAAJAADudAAA7nQAAAAKAADuhAAA7oQAAAAOAADuhQAA7oUAAAARAADujAAA7owAAAAYAADujQAA7o0AAAAbAADukwAA7pMAAAAgAADumAAA7pgAAAAhAADupgAA7qYAAAAkAADurwAA7q8AAAAmAADutgAA7rYAAAAnAADuuAAA7rgAAAApAADu0QAA7tEAAAAqAADu3wAA7t8AAAArAADu/wAA7v8AAAAsAADvCwAA7wsAAAAtAADvDwAA7w8AAAAuAADvEQAA7xEAAAAxAADvGgAA7xoAAAA0AADvJwAA7ycAAAA1AADvKAAA7ygAAAA3AADvSAAA70kAAAA6AADvTgAA708AAAA+AADvWAAA71gAAABCAADvWgAA71oAAABEAADvXwAA718AAABFAADvYgAA72IAAABGAADvfwAA738AAABHAADvqAAA76gAAABJAADvqgAA76oAAABLAADvrgAA764AAABMAADvuwAA77sAAABNAADv8gAA7/IAAABQAADwDQAA8A0AAABTAADwGAAA8BgAAABUAADwGgAA8BoAAABVAADwLQAA8C0AAABYAADwLwAA8C8AAABZAADwNwAA8DcAAABcAADwRgAA8EYAAABdAADwWwAA8FsAAABgAADwXQAA8F0AAABhAADwewAA8HsAAABiAADwhwAA8IcAAABkAADwiAAA8IgAAABoAADwkQAA8JEAAABsAADw2QAA8NkAAABtAADw2wAA8NsAAABuAADw7QAA8O0AAABvAADw/wAA8P8AAABwAADxAgAA8QIAAABxAADxBwAA8QcAAAByAADxEQAA8REAAABzAADxGAAA8RgAAAB0AADxIAAA8SAAAAB1AADxOAAA8TgAAAB3AADxPQAA8T0AAAB7AADxRAAA8UQAAAB9AADxTQAA8U0AAAB+AADxZAAA8WQAAACAAADxaQAA8WkAAACBAADxkwAA8ZMAAACCAADxlwAA8ZcAAACFAADxqgAA8aoAAACHAADxwgAA8cIAAACJAADxygAA8csAAACMAADx5wAA8ecAAACPAADx6gAA8eoAAACTAADx+wAA8fsAAACYAADyFAAA8hQAAACaAADyMAAA8jAAAACbAADyNwAA8jcAAACcAADyPAAA8jwAAACdAADyQgAA8kIAAACeAADyZgAA8mYAAAChAADybAAA8mwAAACjAADycgAA8nIAAACkAADyeAAA8ngAAAClAADyewAA8nsAAACoAADykAAA8pAAAACpAADymwAA8psAAACqAADynQAA8p4AAACrAADyrgAA8q4AAACuAADysQAA8rEAAACxAADywgAA8sIAAACzAADyzgAA8s4AAAC0AADy1QAA8tUAAAC1AADy2gAA8toAAAC2AADy7wAA8vAAAAC4AADy9wAA8vcAAAC6AADzOQAA8zkAAAC8AADzPAAA8zwAAAC9AADzSwAA80sAAADAAADzVQAA81UAAADBAADzbgAA824AAADCAADzeAAA83gAAADEAADzeQAA83kAAADHAADz4AAA8+AAAADMAADz6QAA8+oAAADOAAD0GgAA9BoAAADSAAD0LAAA9CwAAADTAAD0eAAA9HkAAADUAAD0fAAA9HwAAADXAAD0iwAA9IwAAADcAAD0oAAA9KEAAADeAAD1cAAA9XAAAAANAAD1cQAA9XEAAAAPAAD1cgAA9XIAAAASAAD1eQAA9XkAAAAZAAD1egAA9XoAAAAcAAD3dAAA93QAAABlAAD3dQAA93UAAABpAAD4JgAA+CYAAAB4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DwImAjwCUQJkAngCjQKdArACxALXAuoC/wMUAyMDMQM/A00DWgNvA4ADjQOkA7sD0gPfA/AD/QQOBB0ELAQ6BE8EZARyBIcEnQSzBMYE1QTjBPEE/wUNBSAFLgVDBVcFbgWFBZQFqAW4BcUF1gXnBfsGCAYVBiMGOAZGBlwGbwZ9BpEGpQa1Bs0G3gb2BwwHIActB0kHZQeAB5kHsQfJB+AH9QgJCBgIJgg1CEgIWghqCHcIjwijCLEIwwjVCOYI9QkRCS0JRwlYCWYJfAmOCZsJrwm8Cc4J2wnpCfYKAwoVCiEKMQpBCk0KYApzCoUKlQqnCrkKygrZCukK/AsPCyELNAtBC1cLbguCC5ALpQu2C80L3AvvDAIMEQwoDDcMRQxaDHAMfgyRDKQMuAzTDOcM/A0NDRsNKw1DDVcNbA18DYwNnQ2uDb0N0g3hDfAN/Q4ODhwOKg43DkIOUQ5jDnkOjA6ZDqYOsw7HDtQO7g8EDxoPLg9CD1EPYg9zD4kPnA+tD8IP1w/oD/8QEhAkEDkQU0FsbDNQSWNvbnMtUmVndWxhcnVuaTAwMjBhY2Nlc3NfdGltZV9iYXNlbGluZWFjY291bnRfYmFsYW5jZV9vdXRsaW5lZGFkZF9iYXNlbGluZWFkZF9jaXJjbGVfb3V0bGluZV9iYXNlbGluZWFkZF9vdXRsaW5lZGFkbWluX3BhbmVsX3NldHRpbmdzX291dGxpbmVkYWxidW1fYmFzZWxpbmVhbGJ1bV9vdXRsaW5lZGFuYWx5dGljc19vdXRsaW5lZGFycm93X2JhY2tfYmFzZWxpbmVhcnJvd19iYWNrX2lvc19iYXNlbGluZWFycm93X2JhY2tfaW9zX25ld19yb3VuZGVkYXJyb3dfYmFja19pb3Nfb3V0bGluZWRhcnJvd19iYWNrX2lvc19yb3VuZGVkYXJyb3dfYmFja19pb3Nfc2hhcnBhcnJvd19iYWNrX291dGxpbmVkYXJyb3dfYmFja19yb3VuZGVkYXJyb3dfYmFja19zaGFycGFycm93X2Ryb3BfZG93bl9iYXNlbGluZWFycm93X2Ryb3BfdXBfYmFzZWxpbmVhcnJvd19mb3J3YXJkX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9pb3NfYmFzZWxpbmVhcnJvd19mb3J3YXJkX2lvc19vdXRsaW5lZGFycm93X2ZvcndhcmRfaW9zX3JvdW5kZWRhcnJvd19mb3J3YXJkX2lvc19zaGFycGFycm93X2ZvcndhcmRfb3V0bGluZWRhcnJvd19mb3J3YXJkX3JvdW5kZWRhcnJvd19mb3J3YXJkX3NoYXJwYXJyb3dfcmlnaHRfYmFzZWxpbmVhcnJvd191cHdhcmRfYmFzZWxpbmVhcnRpY2xlX291dGxpbmVkYXNzaWdubWVudF9vdXRsaW5lZGF0dGFjaF9maWxlX2Jhc2VsaW5lYXVkaW9fZmlsZV9vdXRsaW5lZGF1ZGlvdHJhY2tfb3V0bGluZWRhdXRvX2F3ZXNvbWVfYmFzZWxpbmVhdXRvX3N0b3JpZXNfb3V0bGluZWRiYWNrdXBfb3V0bGluZWRiYWRnZV9iYXNlbGluZWJhZGdlX291dGxpbmVkYmxvY2tfb3V0bGluZWRib29rX291dGxpbmVkYnJva2VuX2ltYWdlX291dGxpbmVkYnVzaW5lc3Nfb3V0bGluZWRjYWtlX291dGxpbmVkY2FsZW5kYXJfbW9udGhfb3V0bGluZWRjYWxlbmRhcl90b2RheV9iYXNlbGluZWNhbGVuZGFyX3RvZGF5X291dGxpbmVkY2FsbF9iYXNlbGluZWNhbGxfZW5kX2Jhc2VsaW5lY2FsbF9vdXRsaW5lZGNhbXBhaWduX291dGxpbmVkY2FuY2VsX2Jhc2VsaW5lY2FuY2VsX291dGxpbmVkY2hlY2tfYmFzZWxpbmVjaGVja19jaXJjbGVfYmFzZWxpbmVjaGVja19jaXJjbGVfb3V0bGluZWRjaGVja19vdXRsaW5lZGNoZXZyb25fbGVmdF9iYXNlbGluZWNoZXZyb25fcmlnaHRfYmFzZWxpbmVjaGV2cm9uX3JpZ2h0X291dGxpbmVkY2hpbGRfY2FyZV9vdXRsaW5lZGNodXJjaF9vdXRsaW5lZGNsZWFyX2Jhc2VsaW5lY2xlYXJfb3V0bGluZWRjbG9zZV9iYXNlbGluZWNsb3NlX291dGxpbmVkY2xvdWRfZG9uZV9vdXRsaW5lZGNsb3VkX291dGxpbmVkY29udGVudF9jb3B5X291dGxpbmVkY3JlZGl0X2NhcmRfYmFzZWxpbmVkZWxldGVfZm9yZXZlcl9vdXRsaW5lZGRlbGV0ZV9vdXRsaW5lX2Jhc2VsaW5lZGVsZXRlX291dGxpbmVkZGVzY3JpcHRpb25fb3V0bGluZWRkZXZpY2VzX291dGxpbmVkZG9uZV9iYXNlbGluZWRvd25sb2FkX2Jhc2VsaW5lZG93bmxvYWRfb3V0bGluZWRkcmFnX2hhbmRsZV9iYXNlbGluZWVkaXRfYmFzZWxpbmVlZGl0X291dGxpbmVkZW1haWxfb3V0bGluZWRlbW9qaV9ldmVudHNfb3V0bGluZWRlcnJvcl9iYXNlbGluZWVycm9yX291dGxpbmVfYmFzZWxpbmVldmVudF9idXN5X291dGxpbmVkZXZlbnRfb3V0bGluZWRleHBhbmRfbGVzc19iYXNlbGluZWV4cGFuZF9tb3JlX2Jhc2VsaW5lZXhwbG9yZV9vdXRsaW5lZGZhbWlseV9yZXN0cm9vbV9vdXRsaW5lZGZhdm9yaXRlX2Jhc2VsaW5lZmF2b3JpdGVfYm9yZGVyX2Jhc2VsaW5lZmlsZV9kb3dubG9hZF9vdXRsaW5lZGZpbGVfdXBsb2FkX291dGxpbmVkZmxhZ19vdXRsaW5lZGZsaXBfY2FtZXJhX2FuZHJvaWRfYmFzZWxpbmVmbGlwX2NhbWVyYV9hbmRyb2lkX291dGxpbmVkZmxpcF9jYW1lcmFfYW5kcm9pZF9yb3VuZGVkZmxpcF9jYW1lcmFfYW5kcm9pZF9zaGFycGZsaXBfY2FtZXJhX2lvc19iYXNlbGluZWZsaXBfY2FtZXJhX2lvc19vdXRsaW5lZGZsaXBfY2FtZXJhX2lvc19yb3VuZGVkZmxpcF9jYW1lcmFfaW9zX3NoYXJwZm9sZGVyX29wZW5fYmFzZWxpbmVmb2xkZXJfb3V0bGluZWRncm91cF9vdXRsaW5lZGdyb3Vwc19vdXRsaW5lZGhlYWRwaG9uZXNfb3V0bGluZWRoaWdobGlnaHRfb3V0bGluZWRoaXN0b3J5X291dGxpbmVkaG9tZV9vdXRsaW5lZGhvdXJnbGFzc19lbXB0eV9vdXRsaW5lZGhvd190b192b3RlX291dGxpbmVkaW1hZ2Vfb3V0bGluZWRpb3Nfc2hhcmVfYmFzZWxpbmVpb3Nfc2hhcmVfb3V0bGluZWRpb3Nfc2hhcmVfcm91bmRlZGlvc19zaGFyZV9zaGFycGtleWJvYXJkX2Fycm93X2Rvd25fYmFzZWxpbmVrZXlib2FyZF9hcnJvd19kb3duX291dGxpbmVka2V5Ym9hcmRfYXJyb3dfdXBfYmFzZWxpbmVrZXlib2FyZF9vdXRsaW5lZGxhYmVsX291dGxpbmVkbGlicmFyeV9tdXNpY19iYXNlbGluZWxpZ2h0YnVsYl9vdXRsaW5lZGxpbmtfb3V0bGluZWRsb2NhdGlvbl9vbl9vdXRsaW5lZGxvY2tfYmFzZWxpbmVsb2NrX29wZW5fYmFzZWxpbmVsb2NrX291dGxpbmVkbG9naW5fYmFzZWxpbmVtYWlsX291dGxpbmVkbWVudV9iYXNlbGluZW1lbnVfYm9va19vdXRsaW5lZG1pY19iYXNlbGluZW1pY19vZmZfYmFzZWxpbmVtaWNfb2ZmX291dGxpbmVkbWljX291dGxpbmVkbW9yZV9ob3Jpel9iYXNlbGluZW1vcmVfaG9yaXpfb3V0bGluZWRtb3JlX2hvcml6X3JvdW5kZWRtb3JlX2hvcml6X3NoYXJwbW9yZV92ZXJ0X2Jhc2VsaW5lbW9yZV92ZXJ0X291dGxpbmVkbW9yZV92ZXJ0X3JvdW5kZWRtb3JlX3ZlcnRfc2hhcnBtb3ZlX3VwX291dGxpbmVkbXVzaWNfbm90ZV9iYXNlbGluZW11c2ljX25vdGVfb3V0bGluZWRuZXdzcGFwZXJfb3V0bGluZWRuaWdodGxpZ2h0X291dGxpbmVkbm90ZV9vdXRsaW5lZG5vdGlmaWNhdGlvbnNfb3V0bGluZWRvbmRlbWFuZF92aWRlb19vdXRsaW5lZG9wZW5faW5fbmV3X291dGxpbmVkcGF1c2VfYmFzZWxpbmVwYXVzZV9jaXJjbGVfYmFzZWxpbmVwYXltZW50c19vdXRsaW5lZHBlb3BsZV9vdXRsaW5lX2Jhc2VsaW5lcGVvcGxlX291dGxpbmVkcGVybV9tZWRpYV9vdXRsaW5lZHBlcnNvbl9hZGRfb3V0bGluZWRwZXJzb25fYmFzZWxpbmVwZXJzb25fb3V0bGluZV9iYXNlbGluZXBlcnNvbl9vdXRsaW5lZHBob25lX291dGxpbmVkcGhvdG9fY2FtZXJhX291dGxpbmVkcGhvdG9fbGlicmFyeV9vdXRsaW5lZHBob3RvX291dGxpbmVkcGxheV9hcnJvd19iYXNlbGluZXBsYXlfYXJyb3dfb3V0bGluZWRwbGF5X2NpcmNsZV9iYXNlbGluZXBsYXlfY2lyY2xlX2ZpbGxlZF9iYXNlbGluZXBsYXlfY2lyY2xlX291dGxpbmVkcGxheWxpc3RfYWRkX2Jhc2VsaW5lcG9zdF9hZGRfb3V0bGluZWRwcmludF9vdXRsaW5lZHB1Ymxpc2hfb3V0bGluZWRxcl9jb2RlX3NjYW5uZXJfb3V0bGluZWRxdWV1ZV9tdXNpY19iYXNlbGluZXJlY2VpcHRfbG9uZ19vdXRsaW5lZHJlY2VpcHRfb3V0bGluZWRyZWZyZXNoX291dGxpbmVkc2NoZWR1bGVfYmFzZWxpbmVzY2hlZHVsZV9vdXRsaW5lZHNjaG9vbF9vdXRsaW5lZHNjcmVlbl9zaGFyZV9iYXNlbGluZXNlYXJjaF9iYXNlbGluZXNlYXJjaF9vdXRsaW5lZHNlbmRfb3V0bGluZWRzZXR0aW5nc19vdXRsaW5lZHNoYXJlX2Jhc2VsaW5lc2hhcmVfb3V0bGluZWRzaGFyZV9yb3VuZGVkc2hhcmVfc2hhcnBzaGllbGRfb3V0bGluZWRza2lwX25leHRfYmFzZWxpbmVza2lwX3ByZXZpb3VzX2Jhc2VsaW5lc21hcnRwaG9uZV9iYXNlbGluZXN0YXJfYmFzZWxpbmVzdGFyX291dGxpbmVkc3RvcF9iYXNlbGluZXN0b3BfY2lyY2xlX291dGxpbmVkc3RvcF9vdXRsaW5lZHN0b3Bfc2NyZWVuX3NoYXJlX2Jhc2VsaW5lc3dpdGNoX2NhbWVyYV9iYXNlbGluZXN5c3RlbV91cGRhdGVfb3V0bGluZWR0ZXh0X2ZpZWxkc19vdXRsaW5lZHVwbG9hZF9maWxlX291dGxpbmVkdXBsb2FkX291dGxpbmVkdmVyaWZpZWRfYmFzZWxpbmV2ZXJpZmllZF9vdXRsaW5lZHZlcmlmaWVkX3VzZXJfYmFzZWxpbmV2aWRlb19maWxlX291dGxpbmVkdmlkZW9jYW1fYmFzZWxpbmV2aWRlb2NhbV9vZmZfYmFzZWxpbmV2aWRlb2NhbV9vZmZfb3V0bGluZWR2aWRlb2NhbV9vdXRsaW5lZHZpc2liaWxpdHlfb2ZmX291dGxpbmVkdmlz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) format('opentype'); }</style>\n"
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
