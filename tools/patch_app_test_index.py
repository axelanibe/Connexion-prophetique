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
style = marker + "\n  <style>@font-face { font-family: 'MaterialIcons'; src: url(data:font/otf;base64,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AAAAwQAPBR8ADwUfAAAALQAPBb8ADwW/AAAAIwAPBcgADwXIAAAAPwAPBjgADwY4AAAAlAAPBjkADwY5AAAAlwAPBqEADwahAAAA3gAEBfQAAAFqAQAABwBqACDgOuBH4FDgduCT4JjgnOCe4KDgseC34MjhIuEn4TnhVuFZ4V/haOFq4Z/hu+H24gHiBuIa4jjiRuJc4pzipONN41PjVuN4467jsOOy49zj4ePl5ALkBOQV5H3kiOSR5JfkzeTS5PzlVuVh5Wflk+W+5cbl+eYG5gjmK+aa5qnmxeb055Pnm+mW6kfq+ur97IvuMu5H7lPuZ+507oXuje6T7pjur+627rju0e7f7v/vD+8R7xrvKO9J70/vU+9Y71rvX+9i73/vqO+q767vu+/y8A3wGPAa8C/wN/BG8FvwXfB78IjwkfDZ8Nvw7fD/8QLxB/ER8RjxIPE48T3xRPFN8WTxafGT8ZfxqvHC8cvx5/Hq8fvyFPIw8jfyPPJC8mbybPJy8njye/KQ8pvynvKu8rHyzvLa8vDy9/MK8znzPPNL81XzbvN58+Dz6vQa9Cz0efR89Iz0ofSp9XL1evd1+Cb42fjc//8AAAAg4DrgR+BQ4HbgkuCY4JrgnuCg4LHgt+DI4SLhJuE54VXhWeFe4WjhauGf4bvh9uIB4gbiGuI34kbiW+Kb4qTjTeNT41bjeOOu47DjsuPc4+Hj5eQC5ATkFeR85IjkkeSX5Mvk0uT85VblYeVn5ZPlveXG5fnmBuYI5ivmmeao5sXm9OeS55rplepH6vrq/eyL7jLuR+5T7mfudO6E7ozuk+6Y7q/utu647tHu3+7/7w/vEe8a7yfvSO9O71PvWO9a71/vYu9/76jvqu+u77vv8vAN8BjwGvAv8DfwRvBb8F3we/CH8JHw2fDb8O3w//EC8QfxEfEY8SDxOPE98UTxTfFk8Wnxk/GX8arxwvHK8efx6vH78hTyMPI38jzyQvJm8mzycvJ48nvykPKb8p3yrvKx8s7y2vLw8vfzCvM58zzzS/NV827zePPg8+n0GvQs9Hj0fPSL9KD0qfVw9Xn3dPgm+Nn43P///+EfyB+9H7Ufkh95H3wfex+AH38fcR9tH18fDB8KHvse4R7fHt0e2R7ZHqkejx5YHk4eSx44Hh8eEx4BAAAdxR0nHSUdJB0FHNMc0hzSHKocpxykHIocjByAHCEcGBwTHA4AABveG7cbYRtZG1QbLBsHGwAazhrDGsQaogAAGi0aFhnpAAAAAAAAFjAVlRWWFDcR0RG/EbQRohGWAAAAABGNEYkRdhFwEXARWBFLESwRHREeERgAABDxEO8Q7RDqEOoQ5hDkEMgQoRChEJ4QkhBeEEYQPBA7ECkQIxAVEAMQAg/lAAAP2Q+SD5EPgA9vD20PaQ9gD1oPUw89DzwPNw8vDxoPFg7tDuwO2w7FDsAOpg6nDpsOhA5pDmMOXw5aDjkONQ4wDisOKw4XDg0ODA3+Df4N4w3YDcQNvg2sDX8NfQ1xDWgNUAAADOgM4Qy0DKMMWAxXDEwMOQwzAAAAAAAACFAHtQe2AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABLgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAA9AD2APgAAAAAAAAAAAAAAAAAAAAAAAAA6ADqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEwAAAAAAAAAAAAAAAAAAAAAAAAAPABAAEIAAAAAAAAAAABhAGUAqwCtAK4A0gDUABAAEwAaAB0AZABoAA4AEQAYABsAMwA1AGIAZgDAAMMADQAPABIAGQAcAGMAZwEABAQAAQEBE0FsbDNQSWNvbnMtUmVndWxhcgABAQE1HAGHAh6gAZUxJf+Lix6gAZUxJf+LiwwHi4v4lPiUBR0AABIsDxwAAB0AAAAAEh0AABIwEQDfAgABABMAGgAuAEYAUgBtAHkAlgCkALIAxADXAO4BCAEfATUBSQFcAW4BfgGWAawBwgHcAfYCDwImAjwCUQJkAngCjQKdArACxALXAuwDAQMQAx4DLAM6A0cDXANpA4ADlwOuA7sDzAPZA+oD+QQIBCQEMgRHBFwEagR/BJUEqwS+BM0E3ATqBPgFBgUUBScFNQVKBV4FdQWMBZsFrwW/BcwF3QXuBgIGDwYcBioGPwZNBmMGcQaFBpUGrQa+BtYG7AcABw0HKQdFB2AHeQeRB6kHwAfVB+kH+AgGCBUIKAg6CEoIVwhvCIMIkQijCLUIxgjVCPEJDQknCTgJRglcCW4JewmPCZwJrgm7CckJ1gnjCfUKAQoRCiEKLQpAClMKZQp1CocKmQqqCrkKyQrcCu8LAQsUCyELNwtOC2ILcAuFC5YLrQu8C88L4gvxDAgMFwwlDDoMUAxeDHEMhAyYDLMMxwzcDOoNAg0WDSYNNg1FDVYNZw12DYsNmg2pDbYNxw3VDeMN8A37DgoOHA4yDkUOUg5fDmwOgA6NDqcOvQ7TDucO+w8KDxsPLA9CD1MPaA99D44PpQ+4D8oP5Q/6EBRBbGwzUEljb25zLVJlZ3VsYXJ1bmkwMDIwYWNjZXNzX3RpbWVfYmFzZWxpbmVhY2NvdW50X2JhbGFuY2Vfb3V0bGluZWRhZGRfYmFzZWxpbmVhZGRfY2lyY2xlX291dGxpbmVfYmFzZWxpbmVhZGRfb3V0bGluZWRhZG1pbl9wYW5lbF9zZXR0aW5nc19vdXRsaW5lZGFsYnVtX2Jhc2VsaW5lYWxidW1fb3V0bGluZWRhbmFseXRpY3Nfb3V0bGluZWRhcnJvd19iYWNrX2Jhc2VsaW5lYXJyb3dfYmFja19pb3NfYmFzZWxpbmVhcnJvd19iYWNrX2lvc19uZXdfcm91bmRlZGFycm93X2JhY2tfaW9zX291dGxpbmVkYXJyb3dfYmFja19pb3Nfcm91bmRlZGFycm93X2JhY2tfaW9zX3NoYXJwYXJyb3dfYmFja19vdXRsaW5lZGFycm93X2JhY2tfcm91bmRlZGFycm93X2JhY2tfc2hhcnBhcnJvd19kcm9wX2Rvd25fYmFzZWxpbmVhcnJvd19kcm9wX3VwX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9iYXNlbGluZWFycm93X2ZvcndhcmRfaW9zX2Jhc2VsaW5lYXJyb3dfZm9yd2FyZF9pb3Nfb3V0bGluZWRhcnJvd19mb3J3YXJkX2lvc19yb3VuZGVkYXJyb3dfZm9yd2FyZF9pb3Nfc2hhcnBhcnJvd19mb3J3YXJkX291dGxpbmVkYXJyb3dfZm9yd2FyZF9yb3VuZGVkYXJyb3dfZm9yd2FyZF9zaGFycGFycm93X3JpZ2h0X2Jhc2VsaW5lYXJyb3dfdXB3YXJkX2Jhc2VsaW5lYXJ0aWNsZV9vdXRsaW5lZGFzc2lnbm1lbnRfb3V0bGluZWRhdHRhY2hfZmlsZV9iYXNlbGluZWF1ZGlvX2ZpbGVfb3V0bGluZWRhdXRvX2F3ZXNvbWVfYmFzZWxpbmVhdXRvX3N0b3JpZXNfb3V0bGluZWRiYWNrdXBfb3V0bGluZWRiYWRnZV9iYXNlbGluZWJhZGdlX291dGxpbmVkYmxvY2tfb3V0bGluZWRib29rX291dGxpbmVkYnJva2VuX2ltYWdlX291dGxpbmVkY2FrZV9vdXRsaW5lZGNhbGVuZGFyX21vbnRoX291dGxpbmVkY2FsZW5kYXJfdG9kYXlfYmFzZWxpbmVjYWxlbmRhcl90b2RheV9vdXRsaW5lZGNhbGxfYmFzZWxpbmVjYWxsX2VuZF9iYXNlbGluZWNhbGxfb3V0bGluZWRjYW1wYWlnbl9vdXRsaW5lZGNhbmNlbF9iYXNlbGluZWNhbmNlbF9vdXRsaW5lZGNoYXRfYnViYmxlX291dGxpbmVfYmFzZWxpbmVjaGVja19iYXNlbGluZWNoZWNrX2NpcmNsZV9iYXNlbGluZWNoZWNrX2NpcmNsZV9vdXRsaW5lZGNoZWNrX291dGxpbmVkY2hldnJvbl9sZWZ0X2Jhc2VsaW5lY2hldnJvbl9yaWdodF9iYXNlbGluZWNoZXZyb25fcmlnaHRfb3V0bGluZWRjaGlsZF9jYXJlX291dGxpbmVkY2h1cmNoX291dGxpbmVkY2lyY2xlX291dGxpbmVkY2xlYXJfYmFzZWxpbmVjbGVhcl9vdXRsaW5lZGNsb3NlX2Jhc2VsaW5lY2xvc2Vfb3V0bGluZWRjbG91ZF9kb25lX291dGxpbmVkY2xvdWRfb3V0bGluZWRjb250ZW50X2NvcHlfb3V0bGluZWRjcmVkaXRfY2FyZF9iYXNlbGluZWRlbGV0ZV9mb3JldmVyX291dGxpbmVkZGVsZXRlX291dGxpbmVfYmFzZWxpbmVkZWxldGVfb3V0bGluZWRkZXNjcmlwdGlvbl9vdXRsaW5lZGRldmljZXNfb3V0bGluZWRkb25lX2Jhc2VsaW5lZG93bmxvYWRfYmFzZWxpbmVkb3dubG9hZF9vdXRsaW5lZGRyYWdfaGFuZGxlX2Jhc2VsaW5lZWRpdF9iYXNlbGluZWVkaXRfb3V0bGluZWRlbWFpbF9vdXRsaW5lZGVtb2ppX2V2ZW50c19vdXRsaW5lZGVycm9yX2Jhc2VsaW5lZXJyb3Jfb3V0bGluZV9iYXNlbGluZWV2ZW50X291dGxpbmVkZXhwYW5kX21vcmVfYmFzZWxpbmVleHBsb3JlX291dGxpbmVkZmFtaWx5X3Jlc3Ryb29tX291dGxpbmVkZmF2b3JpdGVfYmFzZWxpbmVmYXZvcml0ZV9ib3JkZXJfYmFzZWxpbmVmaWxlX2Rvd25sb2FkX291dGxpbmVkZmlsZV91cGxvYWRfb3V0bGluZWRmbGFnX291dGxpbmVkZmxpcF9jYW1lcmFfYW5kcm9pZF9iYXNlbGluZWZsaXBfY2FtZXJhX2FuZHJvaWRfb3V0bGluZWRmbGlwX2NhbWVyYV9hbmRyb2lkX3JvdW5kZWRmbGlwX2NhbWVyYV9hbmRyb2lkX3NoYXJwZmxpcF9jYW1lcmFfaW9zX2Jhc2VsaW5lZmxpcF9jYW1lcmFfaW9zX291dGxpbmVkZmxpcF9jYW1lcmFfaW9zX3JvdW5kZWRmbGlwX2NhbWVyYV9pb3Nfc2hhcnBmb2xkZXJfb3Blbl9iYXNlbGluZWZvbGRlcl9vdXRsaW5lZGdyb3VwX291dGxpbmVkZ3JvdXBzX291dGxpbmVkaGVhZHBob25lc19vdXRsaW5lZGhpZ2hsaWdodF9vdXRsaW5lZGhpc3Rvcnlfb3V0bGluZWRob21lX291dGxpbmVkaG91cmdsYXNzX2VtcHR5X291dGxpbmVkaG93X3RvX3ZvdGVfb3V0bGluZWRpbWFnZV9vdXRsaW5lZGlvc19zaGFyZV9iYXNlbGluZWlvc19zaGFyZV9vdXRsaW5lZGlvc19zaGFyZV9yb3VuZGVkaW9zX3NoYXJlX3NoYXJwa2V5Ym9hcmRfYXJyb3dfZG93bl9iYXNlbGluZWtleWJvYXJkX2Fycm93X2Rvd25fb3V0bGluZWRrZXlib2FyZF9hcnJvd191cF9iYXNlbGluZWtleWJvYXJkX291dGxpbmVkbGFiZWxfb3V0bGluZWRsaWJyYXJ5X211c2ljX2Jhc2VsaW5lbGlnaHRidWxiX291dGxpbmVkbGlua19vdXRsaW5lZGxvY2F0aW9uX29uX291dGxpbmVkbG9ja19iYXNlbGluZWxvY2tfb3Blbl9iYXNlbGluZWxvY2tfb3V0bGluZWRsb2dpbl9iYXNlbGluZW1haWxfb3V0bGluZWRtZW51X2Jhc2VsaW5lbWVudV9ib29rX291dGxpbmVkbWljX2Jhc2VsaW5lbWljX29mZl9iYXNlbGluZW1pY19vZmZfb3V0bGluZWRtaWNfb3V0bGluZWRtb3JlX2hvcml6X2Jhc2VsaW5lbW9yZV9ob3Jpel9vdXRsaW5lZG1vcmVfaG9yaXpfcm91bmRlZG1vcmVfaG9yaXpfc2hhcnBtb3JlX3ZlcnRfYmFzZWxpbmVtb3JlX3ZlcnRfb3V0bGluZWRtb3JlX3ZlcnRfcm91bmRlZG1vcmVfdmVydF9zaGFycG1vdmVfdXBfb3V0bGluZWRtdXNpY19ub3RlX2Jhc2VsaW5lbXVzaWNfbm90ZV9vdXRsaW5lZG5ld3NwYXBlcl9vdXRsaW5lZG5pZ2h0bGlnaHRfb3V0bGluZWRub3RlX291dGxpbmVkbm90aWZpY2F0aW9uc19vdXRsaW5lZG9uZGVtYW5kX3ZpZGVvX291dGxpbmVkb3Blbl9pbl9uZXdfb3V0bGluZWRwYXVzZV9iYXNlbGluZXBhdXNlX2NpcmNsZV9iYXNlbGluZXBheW1lbnRzX291dGxpbmVkcGVvcGxlX291dGxpbmVfYmFzZWxpbmVwZW9wbGVfb3V0bGluZWRwZXJtX21lZGlhX291dGxpbmVkcGVyc29uX2FkZF9vdXRsaW5lZHBlcnNvbl9iYXNlbGluZXBlcnNvbl9vdXRsaW5lX2Jhc2VsaW5lcGVyc29uX291dGxpbmVkcGhvbmVfb3V0bGluZWRwaG90b19jYW1lcmFfb3V0bGluZWRwaG90b19saWJyYXJ5X291dGxpbmVkcGhvdG9fb3V0bGluZWRwbGF5X2Fycm93X2Jhc2VsaW5lcGxheV9hcnJvd19vdXRsaW5lZHBsYXlfY2lyY2xlX2Jhc2VsaW5lcGxheV9jaXJjbGVfZmlsbGVkX2Jhc2VsaW5lcGxheV9jaXJjbGVfb3V0bGluZWRwbGF5bGlzdF9hZGRfYmFzZWxpbmVwcmludF9vdXRsaW5lZHFyX2NvZGVfc2Nhbm5lcl9vdXRsaW5lZHF1ZXVlX211c2ljX2Jhc2VsaW5lcmVjZWlwdF9vdXRsaW5lZHJlZnJlc2hfb3V0bGluZWRyZXBsYXlfb3V0bGluZWRzY2hlZHVsZV9iYXNlbGluZXNjaGVkdWxlX291dGxpbmVkc2Nob29sX291dGxpbmVkc2NyZWVuX3NoYXJlX2Jhc2VsaW5lc2VhcmNoX2Jhc2VsaW5lc2VhcmNoX291dGxpbmVkc2VuZF9vdXRsaW5lZHNldHRpbmdzX291dGxpbmVkc2hhcmVfYmFzZWxpbmVzaGFyZV9vdXRsaW5lZHNoYXJlX3JvdW5kZWRzaGFyZV9zaGFycHNoaWVsZF9vdXRsaW5lZHNraXBfbmV4dF9iYXNlbGluZXNraXBfcHJldmlvdXNfYmFzZWxpbmVzbWFydHBob25lX2Jhc2VsaW5lc3Rhcl9iYXNlbGluZXN0YXJfb3V0bGluZWRzdG9wX2Jhc2VsaW5lc3RvcF9jaXJjbGVfb3V0bGluZWRzdG9wX291dGxpbmVkc3RvcF9zY3JlZW5fc2hhcmVfYmFzZWxpbmVzd2l0Y2hfY2FtZXJhX2Jhc2VsaW5lc3lzdGVtX3VwZGF0ZV9vdXRsaW5lZHRleHRfZmllbGRzX291dGxpbmVkdXBsb2FkX2ZpbGVfb3V0bGluZWR1cGxvYWRfb3V0bGluZWR2ZXJpZmllZF9iYXNlbGluZXZlcmlmaWVkX291dGxpbmVkdmVyaWZpZWRfdXNlcl9iYXNlbGluZXZpZGVvY2FtX2Jhc2VsaW5ldmlkZW9jYW1fb2ZmX2Jhc2VsaW5ldmlkZW9jYW1fb2ZmX291dGxpbmVkdmlkZW9jYW1fb3V0bGluZWR2aXNpYmlsaXR5X29mZl9vdXRsaW5lZHZpc2liaWxpdHlfb3V0bGluZWR2b2x1bWVfdXBfYmFzZWxpbmV2b2x1bnRlZXJfYWN0aXZpc21fb3V0bGluZWR3b3JrX291dGxpbmVfYmFzZWxpbmV3b3Jrc3BhY2VfcHJlbWl1bV9vdXRsaW5lZAAAAQGI3QDfAgABAAQABwBPAJ0AugD/ARwBugIDAmACuQLdAvoDNANRA4sDqAPMBBEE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) format('opentype'); }</style>\n"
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
