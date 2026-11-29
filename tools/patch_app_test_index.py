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
style = marker + "\n  <style>@font-face { font-family: 'MaterialIcons'; src: url(data:font/otf;base64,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AADkFQAAAJYAAOR8AADkfQAAAJ4AAOSIAADkiAAAAKEAAOSRAADkkQAAAKUAAOSXAADklwAAAKYAAOTLAADkywAAAKwAAOTMAADkzQAAAK4AAOTSAADk0gAAALEAAOT8AADk/AAAALYAAOVWAADlVgAAALoAAOVhAADlYQAAAL0AAOVnAADlZwAAAL4AAOWTAADlkwAAAMIAAOW9AADlvgAAAMcAAOXGAADlxgAAAMkAAOX5AADl+QAAAMoAAOYGAADmBgAAAMwAAOYIAADmCAAAAM8AAOYrAADmKwAAANAAAOaZAADmmQAAANUAAOaaAADmmgAAANcAAOaoAADmqQAAANgAAObFAADmxQAAAN0AAOb0AADm9AAAAN4AAOeSAADnkgAAABAAAOeTAADnkwAAABMAAOeaAADnmgAAABoAAOebAADnmwAAAB0AAOmVAADplQAAAGUAAOmWAADplgAAAGkAAOpHAADqRwAAAHgAAOr6AADq+gAAAJAAAOr9AADq/QAAAJQAAOyLAADsiwAAAMUAAO4yAADuMgAAAAMAAO5HAADuRwAAAAYAAO5TAADuUwAAAAcAAO5nAADuZwAAAAkAAO50AADudAAAAAoAAO6EAADuhAAAAA4AAO6FAADuhQAAABEAAO6MAADujAAAABgAAO6NAADujQAAABsAAO6TAADukwAAACAAAO6YAADumAAAACEAAO6mAADupgAAACQAAO6vAADurwAAACYAAO62AADutgAAACcAAO64AADuuAAAACkAAO7RAADu0QAAACoAAO7fAADu3wAAACsAAO7/AADu/wAAACwAAO8LAADvCwAAAC0AAO8PAADvDwAAAC4AAO8RAADvEQAAADEAAO8aAADvGgAAADQAAO8nAADvJwAAADUAAO8oAADvKAAAADcAAO9IAADvSQAAADoAAO9OAADvTwAAAD4AAO9YAADvWAAAAEIAAO9aAADvWgAAAEQAAO9fAADvXwAAAEUAAO9iAADvYgAAAEYAAO9/AADvfwAAAEcAAO+oAADvqAAAAEkAAO+qAADvqgAAAEsAAO+uAADvrgAAAEwAAO+7AADvuwAAAE0AAO/yAADv8gAAAFAAAPANAADwDQAAAFMAAPAYAADwGAAAAFQAAPAaAADwGgAAAFUAAPAtAADwLQAAAFgAAPAvAADwLwAAAFkAAPA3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sALEAtcC6gL/AxQDIwMxAz8DTQNaA28DgAONA6QDuwPSA98D8AP9BA4EHQQsBDoETwRkBHIEhwSdBLMExgTVBOME8QT/BQ0FIAUuBUMFVwVuBYUFlAWoBbgFxQXWBecF+wYIBhUGIwY4BkYGXAZvBn0GkQahBrkGygbiBvgHDAcZBzUHUQdsB4UHnQe1B8wH4Qf1CAQIEgghCDQIRghWCGMIewiPCJ0IrwjBCNII4Qj9CRkJMwlECVIJaAl6CYcJmwmoCboJxwnVCeIJ7woBCg0KHQotCjkKTApfCnEKgQqTCqUKtgrFCtUK6Ar7Cw0LIAstC0MLWgtuC3wLkQuiC7kLyAvbC+4L/QwUDCMMMQxGDFwMagx9DJAMpAy/DNMM6Az5DQcNFw0vDUMNWA1oDXgNiQ2aDakNvg3NDdwN6Q36DggOFg4jDi4OPQ5PDmUOeA6FDpIOnw6zDsAO2g7wDwYPGg8uDz0PTg9fD3UPhg+bD7APxw/aD+wQARAbQWxsM1BJY29ucy1SZWd1bGFydW5pMDAyMGFjY2Vzc190aW1lX2Jhc2VsaW5lYWNjb3VudF9iYWxhbmNlX291dGxpbmVkYWRkX2Jhc2VsaW5lYWRkX2NpcmNsZV9vdXRsaW5lX2Jhc2VsaW5lYWRkX291dGxpbmVkYWRtaW5fcGFuZWxfc2V0dGluZ3Nfb3V0bGluZWRhbGJ1bV9iYXNlbGluZWFsYnVtX291dGxpbmVkYW5hbHl0aWNzX291dGxpbmVkYXJyb3dfYmFja19iYXNlbGluZWFycm93X2JhY2tfaW9zX2Jhc2VsaW5lYXJyb3dfYmFja19pb3NfbmV3X3JvdW5kZWRhcnJvd19iYWNrX2lvc19vdXRsaW5lZGFycm93X2JhY2tfaW9zX3JvdW5kZWRhcnJvd19iYWNrX2lvc19zaGFycGFycm93X2JhY2tfb3V0bGluZWRhcnJvd19iYWNrX3JvdW5kZWRhcnJvd19iYWNrX3NoYXJwYXJyb3dfZHJvcF9kb3duX2Jhc2VsaW5lYXJyb3dfZHJvcF91cF9iYXNlbGluZWFycm93X2ZvcndhcmRfYmFzZWxpbmVhcnJvd19mb3J3YXJkX2lvc19iYXNlbGluZWFycm93X2ZvcndhcmRfaW9zX291dGxpbmVkYXJyb3dfZm9yd2FyZF9pb3Nfcm91bmRlZGFycm93X2ZvcndhcmRfaW9zX3NoYXJwYXJyb3dfZm9yd2FyZF9vdXRsaW5lZGFycm93X2ZvcndhcmRfcm91bmRlZGFycm93X2ZvcndhcmRfc2hhcnBhcnJvd19yaWdodF9iYXNlbGluZWFycm93X3Vwd2FyZF9iYXNlbGluZWFydGljbGVfb3V0bGluZWRhc3NpZ25tZW50X291dGxpbmVkYXR0YWNoX2ZpbGVfYmFzZWxpbmVhdWRpb19maWxlX291dGxpbmVkYXVkaW90cmFja19vdXRsaW5lZGF1dG9fYXdlc29tZV9iYXNlbGluZWF1dG9fc3Rvcmllc19vdXRsaW5lZGJhY2t1cF9vdXRsaW5lZGJhZGdlX2Jhc2VsaW5lYmFkZ2Vfb3V0bGluZWRibG9ja19vdXRsaW5lZGJvb2tfb3V0bGluZWRicm9rZW5faW1hZ2Vfb3V0bGluZWRidXNpbmVzc19vdXRsaW5lZGNha2Vfb3V0bGluZWRjYWxlbmRhcl9tb250aF9vdXRsaW5lZGNhbGVuZGFyX3RvZGF5X2Jhc2VsaW5lY2FsZW5kYXJfdG9kYXlfb3V0bGluZWRjYWxsX2Jhc2VsaW5lY2FsbF9lbmRfYmFzZWxpbmVjYWxsX291dGxpbmVkY2FtcGFpZ25fb3V0bGluZWRjYW5jZWxfYmFzZWxpbmVjYW5jZWxfb3V0bGluZWRjaGVja19iYXNlbGluZWNoZWNrX2NpcmNsZV9iYXNlbGluZWNoZWNrX2NpcmNsZV9vdXRsaW5lZGNoZWNrX291dGxpbmVkY2hldnJvbl9sZWZ0X2Jhc2VsaW5lY2hldnJvbl9yaWdodF9iYXNlbGluZWNoZXZyb25fcmlnaHRfb3V0bGluZWRjaGlsZF9jYXJlX291dGxpbmVkY2h1cmNoX291dGxpbmVkY2xlYXJfYmFzZWxpbmVjbGVhcl9vdXRsaW5lZGNsb3NlX2Jhc2VsaW5lY2xvc2Vfb3V0bGluZWRjbG91ZF9kb25lX291dGxpbmVkY2xvdWRfb3V0bGluZWRjb250ZW50X2NvcHlfb3V0bGluZWRjcmVkaXRfY2FyZF9iYXNlbGluZWRlbGV0ZV9mb3JldmVyX291dGxpbmVkZGVsZXRlX291dGxpbmVfYmFzZWxpbmVkZWxldGVfb3V0bGluZWRkZXNjcmlwdGlvbl9vdXRsaW5lZGRldmljZXNfb3V0bGluZWRkb25lX2Jhc2VsaW5lZG93bmxvYWRfYmFzZWxpbmVkb3dubG9hZF9vdXRsaW5lZGRyYWdfaGFuZGxlX2Jhc2VsaW5lZWRpdF9iYXNlbGluZWVkaXRfb3V0bGluZWRlbWFpbF9vdXRsaW5lZGVtb2ppX2V2ZW50c19vdXRsaW5lZGVycm9yX2Jhc2VsaW5lZXJyb3Jfb3V0bGluZV9iYXNlbGluZWV2ZW50X2J1c3lfb3V0bGluZWRldmVudF9vdXRsaW5lZGV4cGFuZF9tb3JlX2Jhc2VsaW5lZXhwbG9yZV9vdXRsaW5lZGZhbWlseV9yZXN0cm9vbV9vdXRsaW5lZGZhdm9yaXRlX2Jhc2VsaW5lZmF2b3JpdGVfYm9yZGVyX2Jhc2VsaW5lZmlsZV9kb3dubG9hZF9vdXRsaW5lZGZpbGVfdXBsb2FkX291dGxpbmVkZmxhZ19vdXRsaW5lZGZsaXBfY2FtZXJhX2FuZHJvaWRfYmFzZWxpbmVmbGlwX2NhbWVyYV9hbmRyb2lkX291dGxpbmVkZmxpcF9jYW1lcmFfYW5kcm9pZF9yb3VuZGVkZmxpcF9jYW1lcmFfYW5kcm9pZF9zaGFycGZsaXBfY2FtZXJhX2lvc19iYXNlbGluZWZsaXBfY2FtZXJhX2lvc19vdXRsaW5lZGZsaXBfY2FtZXJhX2lvc19yb3VuZGVkZmxpcF9jYW1lcmFfaW9zX3NoYXJwZm9sZGVyX29wZW5fYmFzZWxpbmVmb2xkZXJfb3V0bGluZWRncm91cF9vdXRsaW5lZGdyb3Vwc19vdXRsaW5lZGhlYWRwaG9uZXNfb3V0bGluZWRoaWdobGlnaHRfb3V0bGluZWRoaXN0b3J5X291dGxpbmVkaG9tZV9vdXRsaW5lZGhvdXJnbGFzc19lbXB0eV9vdXRsaW5lZGhvd190b192b3RlX291dGxpbmVkaW1hZ2Vfb3V0bGluZWRpb3Nfc2hhcmVfYmFzZWxpbmVpb3Nfc2hhcmVfb3V0bGluZWRpb3Nfc2hhcmVfcm91bmRlZGlvc19zaGFyZV9zaGFycGtleWJvYXJkX2Fycm93X2Rvd25fYmFzZWxpbmVrZXlib2FyZF9hcnJvd19kb3duX291dGxpbmVka2V5Ym9hcmRfYXJyb3dfdXBfYmFzZWxpbmVrZXlib2FyZF9vdXRsaW5lZGxhYmVsX291dGxpbmVkbGlicmFyeV9tdXNpY19iYXNlbGluZWxpZ2h0YnVsYl9vdXRsaW5lZGxpbmtfb3V0bGluZWRsb2NhdGlvbl9vbl9vdXRsaW5lZGxvY2tfYmFzZWxpbmVsb2NrX29wZW5fYmFzZWxpbmVsb2NrX291dGxpbmVkbG9naW5fYmFzZWxpbmVtYWlsX291dGxpbmVkbWVudV9iYXNlbGluZW1lbnVfYm9va19vdXRsaW5lZG1pY19iYXNlbGluZW1pY19vZmZfYmFzZWxpbmVtaWNfb2ZmX291dGxpbmVkbWljX291dGxpbmVkbW9yZV9ob3Jpel9iYXNlbGluZW1vcmVfaG9yaXpfb3V0bGluZWRtb3JlX2hvcml6X3JvdW5kZWRtb3JlX2hvcml6X3NoYXJwbW9yZV92ZXJ0X2Jhc2VsaW5lbW9yZV92ZXJ0X291dGxpbmVkbW9yZV92ZXJ0X3JvdW5kZWRtb3JlX3ZlcnRfc2hhcnBtb3ZlX3VwX291dGxpbmVkbXVzaWNfbm90ZV9iYXNlbGluZW11c2ljX25vdGVfb3V0bGluZWRuZXdzcGFwZXJfb3V0bGluZWRuaWdodGxpZ2h0X291dGxpbmVkbm90ZV9vdXRsaW5lZG5vdGlmaWNhdGlvbnNfb3V0bGluZWRvbmRlbWFuZF92aWRlb19vdXRsaW5lZG9wZW5faW5fbmV3X291dGxpbmVkcGF1c2VfYmFzZWxpbmVwYXVzZV9jaXJjbGVfYmFzZWxpbmVwYXltZW50c19vdXRsaW5lZHBlb3BsZV9vdXRsaW5lX2Jhc2VsaW5lcGVvcGxlX291dGxpbmVkcGVybV9tZWRpYV9vdXRsaW5lZHBlcnNvbl9hZGRfb3V0bGluZWRwZXJzb25fYmFzZWxpbmVwZXJzb25fb3V0bGluZV9iYXNlbGluZXBlcnNvbl9vdXRsaW5lZHBob25lX291dGxpbmVkcGhvdG9fY2FtZXJhX291dGxpbmVkcGhvdG9fbGlicmFyeV9vdXRsaW5lZHBob3RvX291dGxpbmVkcGxheV9hcnJvd19iYXNlbGluZXBsYXlfYXJyb3dfb3V0bGluZWRwbGF5X2NpcmNsZV9iYXNlbGluZXBsYXlfY2lyY2xlX2ZpbGxlZF9iYXNlbGluZXBsYXlfY2lyY2xlX291dGxpbmVkcGxheWxpc3RfYWRkX2Jhc2VsaW5lcG9zdF9hZGRfb3V0bGluZWRwcmludF9vdXRsaW5lZHB1Ymxpc2hfb3V0bGluZWRxcl9jb2RlX3NjYW5uZXJfb3V0bGluZWRxdWV1ZV9tdXNpY19iYXNlbGluZXJlY2VpcHRfbG9uZ19vdXRsaW5lZHJlY2VpcHRfb3V0bGluZWRyZWZyZXNoX291dGxpbmVkc2NoZWR1bGVfYmFzZWxpbmVzY2hlZHVsZV9vdXRsaW5lZHNjaG9vbF9vdXRsaW5lZHNjcmVlbl9zaGFyZV9iYXNlbGluZXNlYXJjaF9iYXNlbGluZXNlYXJjaF9vdXRsaW5lZHNlbmRfb3V0bGluZWRzZXR0aW5nc19vdXRsaW5lZHNoYXJlX2Jhc2VsaW5lc2hhcmVfb3V0bGluZWRzaGFyZV9yb3VuZGVkc2hhcmVfc2hhcnBzaGllbGRfb3V0bGluZWRza2lwX25leHRfYmFzZWxpbmVza2lwX3ByZXZpb3VzX2Jhc2VsaW5lc21hcnRwaG9uZV9iYXNlbGluZXN0YXJfYmFzZWxpbmVzdGFyX291dGxpbmVkc3RvcF9iYXNlbGluZXN0b3BfY2lyY2xlX291dGxpbmVkc3RvcF9vdXRsaW5lZHN0b3Bfc2NyZWVuX3NoYXJlX2Jhc2VsaW5lc3dpdGNoX2NhbWVyYV9iYXNlbGluZXN5c3RlbV91cGRhdGVfb3V0bGluZWR0ZXh0X2ZpZWxkc19vdXRsaW5lZHVwbG9hZF9maWxlX291dGxpbmVkdXBsb2FkX291dGxpbmVkdmVyaWZpZWRfYmFzZWxpbmV2ZXJpZmllZF9vdXRsaW5lZHZlcmlmaWVkX3VzZXJfYmFzZWxpbmV2aWRlb2NhbV9iYXNlbGluZXZpZGVvY2FtX29mZl9iYXNlbGluZXZpZGVvY2FtX29mZl9vdXRsaW5lZHZpc2liaWxpdHlfb2ZmX291dGxpbmVkdmlzaWJpbGl0eV9vdXRsaW5lZHZvbHVtZV91cF9iYXNlbGluZXdvcmtfb3V0bGluZV9iYXNlbGluZXdvcmtzcGFjZV9wcmVtaXVtX291dGxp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) format('opentype'); }</style>\n"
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
