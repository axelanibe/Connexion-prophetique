# Extraction des versets par sujet, depuis assets/bible.json.
# Textes exacts Louis Segond 1910 (fr) et King James (en), jamais inventés.
# Usage : python3 tools/extraire_versets_sujets.py
# Sortie : versets_sujets.json + rapport de contrôle sur stdout.
import json

BIBLE = 'assets/bible.json'

# (livre bible.json, chapitre, début FR, fin FR, début EN, fin EN),
# EN = FR par défaut. Décalage LSG/KJV : la LSG compte la suscription
# comme verset 1 dans certains Psaumes, la KJV non.
# Références choisies pour 106 sujets, 322 versets au total, tous les
# thèmes de la Bible, de Genèse à Apocalypse.
SUJETS = [
    ('Action de Grâce', 'Thanksgiving', [
        ('Psaumes', 100, 4, None),
        ('1 Thessaloniciens', 5, 18, None),
        ('Colossiens', 3, 17, None),
    ]),
    ('Addiction', 'Addiction', [
        ('1 Corinthiens', 6, 12, None),
        ('Galates', 5, 1, None),
        ('Romains', 6, 14, None),
    ]),
    ('Adoration', 'Worship', [
        ('Jean', 4, 24, None),
        ('Psaumes', 95, 6, None),
        ('Psaumes', 29, 2, None),
    ]),
    ('Amitié', 'Friendship', [
        ('Proverbes', 17, 17, None),
        ('Jean', 15, 13, None),
        ('Proverbes', 18, 24, None),
    ]),
    ('Amour', 'Love', [
        ('1 Corinthiens', 13, 4, None),
        ('1 Jean', 4, 19, None),
        ('Jean', 13, 34, None),
    ]),
    ('Anxiété', 'Anxiety', [
        ('1 Pierre', 5, 7, None),
        ('Matthieu', 6, 34, None),
        ('Psaumes', 55, 23, None, 22, None),
    ]),
    ('Argent', 'Money', [
        ('1 Timothée', 6, 10, None),
        ('Matthieu', 6, 21, None),
        ('Proverbes', 22, 7, None),
    ]),
    ('Assurance', 'Assurance', [
        ('1 Jean', 5, 13, None),
        ('Jean', 10, 28, None),
        ('Romains', 8, 38, None),
    ]),
    ('Baptême', 'Baptism', [
        ('Actes', 2, 38, None),
        ('Romains', 6, 4, None),
        ('Marc', 16, 16, None),
    ]),
    ('Bénédiction', 'Blessing', [
        ('Nombres', 6, 24, None),
        ('Éphésiens', 1, 3, None),
        ('Psaumes', 128, 5, None),
    ]),
    ('Bonheur', 'Blessedness', [
        ('Psaumes', 1, 1, None),
        ('Matthieu', 5, 3, None),
        ('Proverbes', 28, 14, None),
    ]),
    ('Charité', 'Giving', [
        ('2 Corinthiens', 9, 7, None),
        ('Luc', 6, 38, None),
        ('Actes', 20, 35, None),
    ]),
    ('Chercher Dieu', 'Seeking God', [
        ('Jérémie', 29, 13, None),
        ('Matthieu', 7, 7, None),
        ('Psaumes', 34, 11, None, 10, None),
    ]),
    ('Ciel', 'Heaven', [
        ('Jean', 14, 2, None),
        ('Apocalypse', 21, 4, None),
        ('Philippiens', 3, 20, None),
    ]),
    ('Colère', 'Anger', [
        ('Éphésiens', 4, 26, None),
        ('Proverbes', 15, 1, None),
        ('Jacques', 1, 19, None),
    ]),
    ('Communication', 'Speech', [
        ('Éphésiens', 4, 29, None),
        ('Proverbes', 18, 21, None),
        ('Colossiens', 4, 6, None),
    ]),
    ('Confiance', 'Trust', [
        ('Psaumes', 23, 1, None),
        ('Proverbes', 3, 5, None),
        ('Psaumes', 119, 105, None),
    ]),
    ('Connaissance', 'Knowledge', [
        ('Osée', 4, 6, None),
        ('Colossiens', 1, 9, None),
        ('Proverbes', 18, 15, None),
    ]),
    ('Consolation', 'Comfort', [
        ('2 Corinthiens', 1, 4, None),
        ('Psaumes', 23, 4, None),
        ('Matthieu', 5, 4, None),
    ]),
    ('Conversion', 'Conversion', [
        ('2 Corinthiens', 5, 17, None),
        ('Ézéchiel', 36, 26, None),
        ('Actes', 26, 18, None),
    ]),
    ('Courage', 'Courage', [
        ('Josué', 1, 9, None),
        ('Philippiens', 4, 13, None),
        ('Deutéronome', 31, 6, None),
    ]),
    ('Création', 'Creation', [
        ('Genèse', 1, 1, None),
        ('Jean', 1, 3, None),
        ('Psaumes', 19, 2, None, 1, None),
    ]),
    ('Croix', 'Cross', [
        ('Galates', 6, 14, None),
        ('1 Corinthiens', 1, 18, None),
        ('Colossiens', 2, 14, None),
    ]),
    ('Découragement', 'Discouragement', [
        ('Psaumes', 34, 19, None, 18, None),
        ('Romains', 15, 13, None),
        ('Psaumes', 42, 12, None, 11, None),
    ]),
    ('Délivrance', 'Deliverance', [
        ('Psaumes', 50, 15, None),
        ('2 Corinthiens', 1, 10, None),
        ('Galates', 1, 4, None),
    ]),
    ('Discernement', 'Discernment', [
        ('1 Jean', 4, 1, None),
        ('Hébreux', 5, 14, None),
        ('Proverbes', 14, 8, None),
    ]),
    ('Discipline', 'Discipline', [
        ('Hébreux', 12, 11, None),
        ('Proverbes', 3, 11, None),
        ('Apocalypse', 3, 19, None),
    ]),
    ('Dons', 'Gifts', [
        ('Romains', 12, 6, None),
        ('Jacques', 1, 17, None),
        ('1 Corinthiens', 12, 4, None),
    ]),
    ('Église', 'Church', [
        ('Matthieu', 16, 18, None),
        ('1 Timothée', 3, 15, None),
        ('Éphésiens', 2, 19, None),
    ]),
    ('Enfants', 'Children', [
        ('Psaumes', 127, 3, None),
        ('Matthieu', 19, 14, None),
        ('Éphésiens', 6, 1, None),
    ]),
    ('Épreuve', 'Trials', [
        ('Jacques', 1, 2, None),
        ('1 Pierre', 4, 12, None),
        ('Romains', 5, 3, None),
    ]),
    ('Espérance', 'Hope', [
        ('Romains', 8, 28, None),
        ('Lamentations', 3, 22, 23),
        ('Jérémie', 29, 11, None),
    ]),
    ('Évangile', 'Gospel', [
        ('Romains', 1, 16, None),
        ('Marc', 16, 15, None),
        ('1 Corinthiens', 15, 3, None),
    ]),
    ('Famille', 'Family', [
        ('Éphésiens', 6, 4, None),
        ('Proverbes', 22, 6, None),
        ('Psaumes', 128, 3, None),
    ]),
    ('Fidélité', 'Faithfulness', [
        ('1 Corinthiens', 1, 9, None),
        ('2 Timothée', 2, 13, None),
        ('Psaumes', 36, 6, None, 5, None),
    ]),
    ('Fin des temps', 'End Times', [
        ('Matthieu', 24, 44, None),
        ('2 Pierre', 3, 10, None),
        ('Apocalypse', 22, 12, None),
    ]),
    ('Foi', 'Faith', [
        ('Jean', 3, 16, None),
        ('Hébreux', 11, 1, None),
        ('Jean', 14, 6, None),
        ('Romains', 10, 17, None),
    ]),
    ('Force', 'Strength', [
        ('Ésaïe', 40, 31, None),
        ('2 Corinthiens', 12, 9, None),
        ('Psaumes', 28, 7, None),
    ]),
    ('Gloire', 'Glory', [
        ('Ésaïe', 6, 3, None),
        ('1 Corinthiens', 10, 31, None),
        ('2 Corinthiens', 3, 18, None),
    ]),
    ('Grâce', 'Grace', [
        ('Tite', 2, 11, None),
        ('Hébreux', 4, 16, None),
        ('Jean', 1, 16, None),
    ]),
    ('Guérison', 'Healing', [
        ('Ésaïe', 53, 5, None),
        ('Psaumes', 103, 3, None),
        ('Jacques', 5, 15, None),
    ]),
    ('Humilité', 'Humility', [
        ('Philippiens', 2, 3, None),
        ('Jacques', 4, 6, None),
        ('1 Pierre', 5, 6, None),
    ]),
    ('Jeûne', 'Fasting', [
        ('Matthieu', 6, 17, None),
        ('Ésaïe', 58, 6, None),
        ('Joël', 2, 12, None),
    ]),
    ('Joie', 'Joy', [
        ('Psaumes', 16, 11, None),
        ('Philippiens', 4, 4, None),
        ('Néhémie', 8, 10, None),
    ]),
    ('Jugement', 'Judgment', [
        ('Hébreux', 9, 27, None),
        ('2 Corinthiens', 5, 10, None),
        ('Romains', 14, 12, None),
    ]),
    ('Justice', 'Justice', [
        ('Michée', 6, 8, None),
        ('Amos', 5, 24, None),
        ('Proverbes', 21, 3, None),
    ]),
    ('Liberté', 'Freedom', [
        ('Jean', 8, 32, None),
        ('2 Corinthiens', 3, 17, None),
        ('Romains', 8, 2, None),
    ]),
    ('Louange', 'Praise', [
        ('Psaumes', 150, 6, None),
        ('Hébreux', 13, 15, None),
        ('Psaumes', 34, 2, None, 1, None),
    ]),
    ('Lumière', 'Light', [
        ('Jean', 8, 12, None),
        ('1 Jean', 1, 7, None),
        ('Matthieu', 5, 16, None),
    ]),
    ('Mariage', 'Marriage', [
        ('Genèse', 2, 24, None),
        ('Éphésiens', 5, 25, None),
        ('Hébreux', 13, 4, None),
    ]),
    ('Méditation', 'Meditation', [
        ('Psaumes', 1, 2, None),
        ('Josué', 1, 8, None),
        ('Psaumes', 119, 15, None),
    ]),
    ('Miracle', 'Miracles', [
        ('Marc', 10, 27, None),
        ('Luc', 1, 37, None),
        ('Jérémie', 32, 17, None),
    ]),
    ('Mort', 'Death', [
        ('1 Corinthiens', 15, 55, None),
        ('Jean', 11, 25, None),
        ('Philippiens', 1, 21, None),
    ]),
    ('Obéissance', 'Obedience', [
        ('1 Samuel', 15, 22, None),
        ('Jean', 14, 15, None),
        ('Actes', 5, 29, None),
    ]),
    ('Paix', 'Peace', [
        ('Ésaïe', 41, 10, None),
        ('Psaumes', 46, 2, None, 1, None),
        ('Jean', 14, 27, None),
        ('Philippiens', 4, 7, None),
    ]),
    ('Pardon', 'Forgiveness', [
        ('Éphésiens', 4, 32, None),
        ('Matthieu', 6, 14, None),
        ('Colossiens', 3, 13, None),
    ]),
    ('Patience', 'Patience', [
        ('Jacques', 5, 8, None),
        ('Proverbes', 14, 29, None),
        ('Galates', 6, 9, None),
    ]),
    ('Péché', 'Sin', [
        ('Romains', 3, 23, None),
        ('1 Jean', 1, 8, None),
        ('Ésaïe', 59, 2, None),
    ]),
    ('Persécution', 'Persecution', [
        ('Matthieu', 5, 10, None),
        ('2 Timothée', 3, 12, None),
        ('Jean', 15, 20, None),
    ]),
    ('Prière', 'Prayer', [
        ('1 Thessaloniciens', 5, 17, None),
        ('Romains', 12, 12, None),
        ('Matthieu', 6, 6, None),
        ('Philippiens', 4, 6, None),
    ]),
    ('Providence', 'Providence', [
        ('Genèse', 50, 20, None),
        ('Psaumes', 37, 25, None),
        ('Esther', 4, 14, None),
    ]),
    ('Pureté', 'Purity', [
        ('Matthieu', 5, 8, None),
        ('1 Timothée', 4, 12, None),
        ('Philippiens', 4, 8, None),
    ]),
    ('Repentance', 'Repentance', [
        ('Psaumes', 51, 12, None, 10, None),
        ('1 Jean', 1, 9, None),
        ('Actes', 3, 19, None),
        ('2 Chroniques', 7, 14, None),
    ]),
    ('Résurrection', 'Resurrection', [
        ('1 Corinthiens', 15, 20, None),
        ('Romains', 6, 5, None),
        ('Apocalypse', 20, 6, None),
    ]),
    ('Retour du Christ', 'Second Coming', [
        ('Actes', 1, 11, None),
        ('1 Thessaloniciens', 4, 16, None),
        ('Tite', 2, 13, None),
    ]),
    ('Sagesse', 'Wisdom', [
        ('Proverbes', 2, 6, None),
        ('Jacques', 1, 5, None),
        ('Proverbes', 4, 7, None),
    ]),
    ('Saint-Esprit', 'Holy Spirit', [
        ('Actes', 1, 8, None),
        ('Jean', 14, 26, None),
        ('Galates', 5, 22, None),
    ]),
    ('Sainteté', 'Holiness', [
        ('1 Pierre', 1, 16, None),
        ('Hébreux', 12, 14, None),
        ('Lévitique', 19, 2, None),
    ]),
    ('Salut', 'Salvation', [
        ('Actes', 4, 12, None),
        ('Romains', 10, 9, None),
        ('Éphésiens', 2, 8, None),
    ]),
    ('Sanctification', 'Sanctification', [
        ('1 Thessaloniciens', 4, 3, None),
        ('Jean', 17, 17, None),
        ('1 Pierre', 1, 2, None),
    ]),
    ('Secours', 'Help', [
        ('Psaumes', 121, 2, None),
        ('Ésaïe', 41, 13, None),
        ('Psaumes', 121, 1, None),
    ]),
    ('Service', 'Service', [
        ('Galates', 5, 13, None),
        ('Marc', 10, 45, None),
        ('1 Pierre', 4, 10, None),
    ]),
    ('Souffrance', 'Suffering', [
        ('Romains', 8, 18, None),
        ('2 Corinthiens', 4, 17, None),
        ('1 Pierre', 5, 10, None),
    ]),
    ('Tentation', 'Temptation', [
        ('1 Corinthiens', 10, 13, None),
        ('Jacques', 1, 12, None),
        ('Matthieu', 26, 41, None),
    ]),
    ('Travail', 'Work', [
        ('Colossiens', 3, 23, None),
        ('Proverbes', 14, 23, None),
        ('2 Thessaloniciens', 3, 10, None),
    ]),
    ('Unité', 'Unity', [
        ('Psaumes', 133, 1, None),
        ('Jean', 17, 21, None),
        ('Éphésiens', 4, 3, None),
    ]),
    ('Vérité', 'Truth', [
        ('Psaumes', 25, 5, None),
        ('Jean', 16, 13, None),
        ('1 Jean', 3, 18, None),
    ]),
    ('Victoire', 'Victory', [
        ('1 Corinthiens', 15, 57, None),
        ('Romains', 8, 37, None),
        ('1 Jean', 5, 4, None),
    ]),
    ('Vie éternelle', 'Eternal Life', [
        ('Jean', 17, 3, None),
        ('1 Jean', 5, 11, None),
        ('Romains', 6, 23, None),
    ]),
    ('Volonté de Dieu', 'Will of God', [
        ('Romains', 12, 2, None),
        ('Matthieu', 6, 10, None),
        ('1 Jean', 2, 17, None),
    ]),
    ('Chute', 'The Fall', [
        ('Genèse', 3, 6, None),
        ('Genèse', 3, 15, None),
        ('Genèse', 3, 19, None),
    ]),
    ('Alliance', 'Covenant', [
        ('Genèse', 17, 7, None),
        ('Exode', 19, 5, None),
        ('Hébreux', 8, 6, None),
    ]),
    ('Parole de Dieu', 'Word of God', [
        ('2 Timothée', 3, 16, None),
        ('Hébreux', 4, 12, None),
        ('Ésaïe', 40, 8, None),
    ]),
    ('Miséricorde', 'Mercy', [
        ('Psaumes', 103, 8, None),
        ('Luc', 6, 36, None),
        ('Michée', 7, 18, None),
    ]),
    ('Royaume de Dieu', 'Kingdom of God', [
        ('Marc', 1, 15, None),
        ('Matthieu', 6, 33, None),
        ('Romains', 14, 17, None),
    ]),
    ('Mission', 'Mission', [
        ('Matthieu', 28, 19, None),
        ('Ésaïe', 6, 8, None),
        ('2 Corinthiens', 5, 20, None),
    ]),
    ('Combat spirituel', 'Spiritual Warfare', [
        ('Éphésiens', 6, 11, None),
        ('2 Corinthiens', 10, 4, None),
        ('1 Pierre', 5, 8, None),
    ]),
    ('Persévérance', 'Perseverance', [
        ('Hébreux', 12, 1, None),
        ('Hébreux', 10, 36, None),
        ('2 Timothée', 4, 7, None),
    ]),
    ('Crainte de Dieu', 'Fear of God', [
        ('Proverbes', 1, 7, None),
        ('Psaumes', 111, 10, None),
        ('Deutéronome', 10, 12, None),
    ]),
    ('Nouvelle création', 'New Creation', [
        ('Apocalypse', 21, 5, None),
        ('Ésaïe', 65, 17, None),
        ('2 Pierre', 3, 13, None),
    ]),
    ('Prophétie', 'Prophecy', [
        ('2 Pierre', 1, 21, None),
        ('Amos', 3, 7, None),
        ('1 Corinthiens', 14, 3, None),
    ]),
    ('Rédemption', 'Redemption', [
        ('Éphésiens', 1, 7, None),
        ('Galates', 3, 13, None),
        ('Psaumes', 130, 7, None),
    ]),
    ('Repos', 'Rest', [
        ('Matthieu', 11, 28, None),
        ('Exode', 20, 8, None),
        ('Hébreux', 4, 9, None),
    ]),
    ('Contentement', 'Contentment', [
        ('Philippiens', 4, 11, None),
        ('1 Timothée', 6, 6, None),
        ('Hébreux', 13, 5, None),
    ]),
    ('Appel de Dieu', 'Calling', [
        ('Éphésiens', 4, 1, None),
        ('1 Pierre', 2, 9, None),
        ('Romains', 11, 29, None),
    ]),
    ('Idolâtrie', 'Idolatry', [
        ('Exode', 20, 3, None),
        ('1 Corinthiens', 10, 14, None),
        ('1 Jean', 5, 21, None),
    ]),
    ('Onction', 'Anointing', [
        ('Luc', 4, 18, None),
        ('Psaumes', 23, 5, None),
        ('Actes', 10, 38, None),
    ]),
    ('Dîme et offrandes', 'Tithes and Offerings', [
        ('Malachie', 3, 10, None),
        ('Proverbes', 3, 9, None),
        ('Lévitique', 27, 30, None),
    ]),
    ('Nature de Dieu', 'Nature of God', [
        ('Apocalypse', 1, 8, None),
        ('Psaumes', 90, 2, None),
        ('Ésaïe', 40, 28, None),
    ]),
    ('Jésus-Christ', 'Jesus Christ', [
        ('Hébreux', 13, 8, None),
        ('Jean', 1, 14, None),
        ('Matthieu', 1, 21, None),
    ]),
    ('Anges', 'Angels', [
        ('Psaumes', 91, 11, None),
        ('Hébreux', 1, 14, None),
        ('Psaumes', 34, 8, None, 7, None),
    ]),
    ('Réconciliation', 'Reconciliation', [
        ('2 Corinthiens', 5, 18, None),
        ('Romains', 5, 10, None),
        ('Colossiens', 1, 20, None),
    ]),
    ('Bonté', 'Kindness', [
        ('Colossiens', 3, 12, None),
        ('Psaumes', 23, 6, None),
        ('Romains', 2, 4, None),
    ]),
    ('Douceur', 'Gentleness', [
        ('Matthieu', 11, 29, None),
        ('Galates', 6, 1, None),
        ('Tite', 3, 2, None),
    ]),
    ('Enfer', 'Hell', [
        ('Matthieu', 25, 46, None),
        ('Apocalypse', 20, 15, None),
        ('Matthieu', 10, 28, None),
    ]),
    ('Temps', 'Seasons', [
        ('Ecclésiaste', 3, 1, None),
        ('Psaumes', 90, 12, None),
        ('Éphésiens', 5, 16, None),
    ]),
]

# Six sections du parcours, de Genèse à Apocalypse. Les index sont ceux
# de SUJETS (0 à 105), chaque sujet apparaît exactement une fois.
SECTIONS = [
    ('Dieu, la création et la chute', 'God, creation and the fall',
     'Genèse', 'Genesis', [98, 21, 80, 100]),
    ('Alliance, loi et peuple de Dieu', "Covenant, law and God's people",
     'Exode à Malachie', 'Exodus to Malachi',
     [81, 82, 90, 88, 92, 97, 95, 60, 9]),
    ('Jésus-Christ et l\'Évangile', 'Jesus Christ and the Gospel',
     'Évangiles', 'Gospels', [99, 22, 91, 32, 84, 19, 8, 62]),
    ('L\'Église et la mission', 'The Church and mission',
     'Actes et lettres', 'Acts and letters',
     [66, 28, 85, 27, 96, 71, 75, 94, 101]),
    ('La vie du croyant', "The believer's life",
     'Psaumes, Proverbes et lettres', 'Psalms, Proverbs and letters',
     [0, 1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 14, 15, 16, 17, 18, 93, 20,
      23, 24, 25, 26, 103, 29, 30, 31, 33, 34, 36, 37, 38, 39, 40, 41,
      42, 43, 45, 46, 47, 48, 49, 50, 83, 51, 53, 54, 55, 56, 57, 87,
      59, 61, 65, 67, 68, 69, 70, 72, 73, 105, 74, 76, 77, 78, 79, 102]),
    ('Combat, jugement et nouvelle création',
     'Warfare, judgment and new creation',
     'Apocalypse', 'Revelation',
     [86, 58, 104, 44, 35, 64, 63, 52, 13, 89]),
]

# Nom d'affichage en français, Psaume au singulier comme dans l'application.
AFFICHAGE = {'Psaumes': 'Psaume'}
# Nom d'affichage en anglais, Psalm au singulier, indexé comme le français.
AFFICHAGE_EN = {'Psalms': 'Psalm'}


def nom_affiche_en(livre_fr):
    livres_fr = BIBLE_LIVRES_FR
    livres_en = BIBLE_LIVRES_EN
    idx = next(i for i, b in enumerate(livres_fr) if b == livre_fr)
    return AFFICHAGE_EN.get(livres_en[idx], livres_en[idx])


def nom_affiche(livre):
    return AFFICHAGE.get(livre, livre)


def texte(bible, langue, livre, chapitre, debut, fin):
    livres = bible[langue]['books']
    if langue == 'fr':
        idx = next(i for i, b in enumerate(livres) if b['name'] == livre)
    else:
        # Même ordre des 66 livres dans les deux langues, recherche par index.
        idx = next(
            i for i, b in enumerate(bible['fr']['books'])
            if b['name'] == livre)
    chapitre_textes = livres[idx]['chapters'][chapitre - 1]
    if fin is None:
        return chapitre_textes[debut - 1]
    return ' '.join(chapitre_textes[debut - 1:fin])


def main():
    with open(BIBLE, encoding='utf-8') as f:
        bible = json.load(f)
    global BIBLE_LIVRES_FR, BIBLE_LIVRES_EN
    BIBLE_LIVRES_FR = [b['name'] for b in bible['fr']['books']]
    BIBLE_LIVRES_EN = [b['name'] for b in bible['en']['books']]
    sujets_out = []
    total = 0
    for nom_fr, nom_en, refs in SUJETS:
        versets = []
        for ref_tuple in refs:
            livre, chap, debut, fin = ref_tuple[0], ref_tuple[1], ref_tuple[2], ref_tuple[3]
            debut_en = ref_tuple[4] if len(ref_tuple) > 4 else debut
            fin_en = ref_tuple[5] if len(ref_tuple) > 5 else fin
            fr = texte(bible, 'fr', livre, chap, debut, fin)
            en = texte(bible, 'en', livre, chap, debut_en, fin_en)
            if fin is None:
                ref = f'{nom_affiche(livre)} {chap}:{debut}'
                ref_en = f'{nom_affiche_en(livre)} {chap}:{debut_en}'
            else:
                ref = f'{nom_affiche(livre)} {chap}:{debut}-{fin}'
                ref_en = (f'{nom_affiche_en(livre)} {chap}:'
                          f'{debut_en}-{fin_en}')
            versets.append({
                'reference': ref,
                'reference_en': ref_en,
                'texte_fr': fr,
                'texte_en': en,
            })
            total += 1
        sujets_out.append({
            'sujet_fr': nom_fr,
            'sujet_en': nom_en,
            'versets': versets,
        })
    with open('versets_sujets.json', 'w', encoding='utf-8') as f:
        json.dump({'sujets': sujets_out,
                   'sections': [
                       {'section_fr': fr, 'section_en': en,
                        'parcours_fr': pf, 'parcours_en': pe,
                        'sujets': idx}
                       for fr, en, pf, pe, idx in SECTIONS]},
                  f, ensure_ascii=False, indent=2)
    print(f'Sujets : {len(sujets_out)}, versets : {total}, '
          f'sections : {len(SECTIONS)}')
    for s in sujets_out:
        print(f"\n## {s['sujet_fr']} / {s['sujet_en']} ({len(s['versets'])})")
        for v in s['versets']:
            print(f"  {v['reference']}")
            print(f"    FR : {v['texte_fr']}")
            print(f"    EN : {v['texte_en']}")


if __name__ == '__main__':
    main()
