// Visite guidée, maquette validée par Axel le 10 déc. 2026.
// Règle d'Axel : la visite se fait une seule fois, à la première
// ouverture, puis elle est terminée. Aucune relance manuelle dans
// l'application, pas d'option Revoir dans Paramètres. Le drapeau
// est local, en SharedPreferences, comme les autres états
// individuels de l'appareil, jamais synchronisé au compte.
// Sept écrans : bienvenue, puis Accueil, Bible, Chaîne de
// prière, Camps, Carte de membre et Assistant CP. Passer la
// visite est présent sur chaque écran. Le choix Ne plus afficher
// est sur l'écran de bienvenue. Passer, Ne plus afficher et
// Terminer marquent le drapeau comme vu, puis mènent à la suite
// normale du démarrage, sans rien changer d'autre.
// Palette bleu nuit #1463CC et or #1877F2, comme la maquette.
// Aucune donnée réelle n'est affichée, seulement le rôle de
// chaque espace, en une phrase courte.
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'i18n.dart';

// Drapeau local, une seule fois, première ouverture seulement.
const String kVisiteGuideeFlag = 'visite_guidee_vue';

/// Lecture du drapeau, faux en cas d'erreur, comme la
/// présentation de première installation.
Future<bool> visiteGuideeDejaVue() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(kVisiteGuideeFlag) == true;
  } catch (_) {
    return false;
  }
}

/// Marque la visite comme vue sur cet appareil. Après cet appel,
/// elle ne se relance plus, ni d'elle-même, ni à la main.
Future<void> marquerVisiteGuideeVue() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(kVisiteGuideeFlag, true);
  } catch (_) {}
}

// Un écran de la visite : une icône, un titre court et une seule
// phrase courte qui dit le rôle de l'espace.
class VisiteGuideeEtape {
  const VisiteGuideeEtape({
    required this.icone,
    required this.titre,
    required this.texte,
  });
  final IconData icone;
  final String titre;
  final String texte;
}

// Les sept écrans dans l'ordre de la maquette validée, bienvenue
// d'abord, puis les six espaces. L'indicateur compte donc de
// Étape 1 sur 7 à Étape 7 sur 7.
List<VisiteGuideeEtape> etapesVisiteGuidee() {
  return <VisiteGuideeEtape>[
    VisiteGuideeEtape(
      icone: Icons.waving_hand_outlined,
      titre: tr('Bienvenue'),
      texte: tr('Découvrez CONNEXION PROPHÉTIQUE en quelques étapes.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.home_outlined,
      titre: tr('Accueil'),
      texte: tr('Tout commence ici : ta méditation du jour et tes actualités.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.menu_book_outlined,
      titre: tr('Bible'),
      texte: tr('Lis en texte continu, cherche un passage, mets-le en favori.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.volunteer_activism_outlined,
      titre: tr('Chaîne de prière'),
      texte: tr(
          'Prie avec les membres, jour et nuit. Les sujets privés restent par e-mail.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.event_outlined,
      titre: tr('Camps'),
      texte: tr('Inscris-toi : ton pass se crée quand le total est payé.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.badge_outlined,
      titre: tr('Carte de membre'),
      texte: tr('Ta carte, ton matricule et ton QR, rien d’autre.'),
    ),
    VisiteGuideeEtape(
      icone: Icons.chat_bubble_outline,
      titre: tr('Assistant CP'),
      texte: tr(
          'Pose ta question, l’assistant te répond et te guide dans l’application.'),
    ),
  ];
}

/// Page de la visite guidée, première ouverture seulement.
/// [suite] est l'écran normal du démarrage, celui qui aurait été
/// affiché sans la visite. La visite le remplace le temps des
/// sept écrans, puis elle le rend, sans changer son contenu.
class VisiteGuideePage extends StatefulWidget {
  const VisiteGuideePage({super.key, required this.suite});
  final Widget suite;

  @override
  State<VisiteGuideePage> createState() => _VisiteGuideePageState();
}

class _VisiteGuideePageState extends State<VisiteGuideePage> {
  static const _bleuNuit = Color(0xFF0B3D91);
  static const _or = Color(0xFFFFFFFF);

  final _controleur = PageController();
  late final List<VisiteGuideeEtape> _etapes = etapesVisiteGuidee();
  int _index = 0;
  bool _termine = false;

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  // Fin de la visite, par Passer la visite, Ne plus afficher ou
  // Terminer : le drapeau est marqué comme vu dans les trois cas,
  // la visite ne se fera plus, puis la suite normale s'affiche.
  Future<void> _terminer() async {
    if (_termine) return;
    _termine = true;
    await marquerVisiteGuideeVue();
    if (!mounted) return;
    Navigator.of(context).pushReplacement(
      PageRouteBuilder(
        transitionDuration: Duration.zero,
        pageBuilder: (_, __, ___) => widget.suite,
        transitionsBuilder: (_, __, ___, child) => child,
      ),
    );
  }

  void _suivant() {
    if (_index >= _etapes.length - 1) {
      _terminer();
    } else {
      _controleur.nextPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    }
  }

  void _precedent() {
    if (_index <= 0) return;
    _controleur.previousPage(
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeOut,
    );
  }

  Widget _ecran(VisiteGuideeEtape etape) {
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const SizedBox(height: 24),
          Container(
            width: 96,
            height: 96,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              border: Border.all(color: _or, width: 2),
            ),
            child: Icon(etape.icone, size: 44, color: _or),
          ),
          const SizedBox(height: 32),
          Text(
            etape.titre,
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 28,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 16),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 420),
            child: Text(
              etape.texte,
              textAlign: TextAlign.center,
              style: const TextStyle(
                  color: Colors.white, fontSize: 16, height: 1.4),
            ),
          ),
          const SizedBox(height: 24),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dernier = _index >= _etapes.length - 1;
    return PopScope(
      // Pas de retour arrière : Passer la visite, présent sur
      // chaque écran, est la sortie, et il marque le drapeau.
      canPop: false,
      child: Scaffold(
        backgroundColor: _bleuNuit,
        body: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 560),
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(24, 8, 8, 0),
                    child: Row(
                      children: [
                        Text(
                          '${tr('Étape')} ${_index + 1} ${tr('sur')} ${_etapes.length}',
                          style: const TextStyle(
                            color: Colors.white70,
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        const Spacer(),
                        TextButton(
                          onPressed: _terminer,
                          style: TextButton.styleFrom(
                              foregroundColor: Colors.white),
                          child: Text(tr('Passer la visite')),
                        ),
                      ],
                    ),
                  ),
                  Expanded(
                    child: PageView(
                      controller: _controleur,
                      onPageChanged: (i) => setState(() => _index = i),
                      children: [for (final etape in _etapes) _ecran(etape)],
                    ),
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      for (var i = 0; i < _etapes.length; i++)
                        Container(
                          width: i == _index ? 24 : 8,
                          height: 8,
                          margin: const EdgeInsets.symmetric(horizontal: 4),
                          decoration: BoxDecoration(
                            color: i == _index ? _or : Colors.white38,
                            borderRadius: BorderRadius.circular(4),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 24),
                    child: Row(
                      children: [
                        if (_index > 0)
                          TextButton(
                            onPressed: _precedent,
                            style: TextButton.styleFrom(
                                foregroundColor: Colors.white),
                            child: Text(tr('Précédent')),
                          )
                        else
                          const SizedBox(width: 88),
                        const Spacer(),
                        ElevatedButton(
                          onPressed: _suivant,
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.white,
                            foregroundColor: Color(0xFF1463CC),
                            minimumSize: const Size(140, 48),
                          ),
                          child: Text(
                            _index == 0
                                ? tr('Commencer')
                                : dernier
                                    ? tr('Terminer')
                                    : tr('Suivant'),
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                        ),
                      ],
                    ),
                  ),
                  // Choix Ne plus afficher, sur l'écran de
                  // bienvenue seulement, comme la maquette.
                  SizedBox(
                    height: 48,
                    child: _index == 0
                        ? TextButton(
                            onPressed: _terminer,
                            style: TextButton.styleFrom(
                                foregroundColor: Colors.white70),
                            child: Text(tr('Ne plus afficher')),
                          )
                        : null,
                  ),
                  const SizedBox(height: 16),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
