// Page du règlement intérieur du Camp Kaïros, 7 déc. 2026.
// Le texte est celui du document officiel d'Axel, règlement
// intérieur des campeurs, fait à Abidjan le 1er octobre
// 2026, repris mot pour mot, sans reformulation. Le texte
// est embarqué dans le code, lisible hors ligne, sans appel
// serveur. La date affichée se met à jour automatiquement,
// elle montre la date du jour, instruction d'Axel du
// 7 décembre 2026, pas la date figée du document.
// La page s'ouvre depuis l'entrée « Règlement intérieur
// du camp » de la page Camps. Sommaire cliquable, sections
// repliables, bouton « Marquer comme lu » mémorisé en
// local, comme dans la maquette validée par Axel.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../i18n.dart';
import '../ux_global.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

/// Mois en français, pour la date du jour.
const _mois = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

/// Date du jour en français, mise à jour automatiquement.
String dateReglementCamp([DateTime? maintenant]) {
  final m = maintenant ?? DateTime.now();
  return '${m.day} ${_mois[m.month - 1]} ${m.year}';
}

/// Une section du règlement, avec son contenu exact.
class _SectionReglement {
  const _SectionReglement(this.titre, this.contenu);
  final String titre;
  final List<Widget> contenu;
}

/// Paragraphe de texte, encre sur fond clair.
Widget _paragraphe(BuildContext context, String texte) => Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Text(
        texte,
        style: TextStyle(
          color: CouleursTheme.encre(context),
          fontSize: 15,
          height: 1.45,
        ),
      ),
    );

/// Sous-titre de partie, encre du thème, gras.
Widget _sousTitre(BuildContext context, String texte) => Padding(
      padding: const EdgeInsets.only(top: 4, bottom: 8),
      child: Text(
        texte,
        style: TextStyle(
          color: CouleursTheme.encre(context),
          fontSize: 15,
          fontWeight: FontWeight.w800,
        ),
      ),
    );

/// Étiquette de liste, or du thème, gras.
Widget _etiquette(BuildContext context, String texte) => Padding(
      padding: const EdgeInsets.only(top: 8, bottom: 4),
      child: Text(
        texte,
        style: TextStyle(
          color: CouleursTheme.orTexte(context),
          fontSize: 14,
          fontWeight: FontWeight.w800,
        ),
      ),
    );

/// Une puce de liste, point or et texte.
Widget _puce(BuildContext context, String texte) => Padding(
      padding: const EdgeInsets.only(left: 8, bottom: 6),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Padding(
            padding: EdgeInsets.only(top: 7),
            child: Icon(
              LucideIcons.circle,
              size: 7,
              color: PaletteNouvelle.or,
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              texte,
              style: TextStyle(
                color: CouleursTheme.encre(context),
                fontSize: 15,
                height: 1.4,
              ),
            ),
          ),
        ],
      ),
    );

/// Les trois sections du règlement, texte exact du document.
List<_SectionReglement> _sectionsReglement(BuildContext context) => [
      _SectionReglement(
        'I. Les dispositions générales',
        [
          _sousTitre(context, 'A. Les règles relatives aux campeurs'),
          _sousTitre(
              context, '1. Les règles s’appliquant aux effets personnels'),
          _paragraphe(
            context,
            'Le téléphone de chaque campeur est confisqué durant toute '
            'la période du camp. A savoir cinq jours. A cela s’ajoute '
            'les casques, jeux portables ou tout autres effets pouvant '
            'servir de distraction durant cette période. Chaque campeur '
            'est tenu de bien garder ses effets afin d’éviter toute '
            'situation de vol, perte ou détérioration du bien concerné. '
            'Les effets personnels doivent rester personnel. Tout '
            'échange est formellement interdit sauf autorisation exprès '
            'd’un responsable après justificatif valable.',
          ),
          _sousTitre(
              context, '2. Les règles s’appliquant aux tenues vestimentaires'),
          _paragraphe(
            context,
            'Le campeur, homme comme femme, est tenu de s’habiller '
            'convenablement afin d’éviter toute situation gênante et '
            'inconfortable. A cet effet, les tenues ci-dessous sont '
            'formellement interdites :',
          ),
          _etiquette(context, 'Tenue féminine'),
          _puce(context, 'Mini-jupe et culotte'),
          _puce(context, 'Croc top'),
          _puce(context, 'Jupe moulante, pantalon moulant, collant'),
          _puce(context,
              'Les vêtements à dos ouvert, poitrine ouverte, hanche ouverte'),
          _puce(context, 'Les vêtements transparent'),
          _etiquette(context, 'Tenue masculine'),
          _puce(context, 'Les vêtements près du corps'),
          _puce(context, 'Les shorts (culotte ou mini culotte)'),
          _puce(
            context,
            'Les vêtements démembrés, déchirés ou percés, spencers, '
            'bras mines',
          ),
          _paragraphe(
            context,
            'S’agissant des chaussures, les paires non admises sont les '
            'suivantes :',
          ),
          _etiquette(context, 'Pour les filles'),
          _puce(context, 'Talons à aiguilles'),
          _puce(context, 'Les compensés'),
          _puce(context, 'Les chaussures fantaisistes'),
          _puce(
            context,
            'Les sandales zénith ou autres du même genre (pour '
            'déambuler sur le site du camp)',
          ),
          _etiquette(context, 'Pour les hommes'),
          _puce(
            context,
            'Les sandales zénith (pour déambuler sur le site du camp)',
          ),
          _puce(
            context,
            'Les lêquês (autorisé seulement dans le cadre de la '
            'journée sportive)',
          ),
          _paragraphe(
            context,
            'Les chaussures recommandées sont les suivantes :',
          ),
          _etiquette(context, 'Pour les filles'),
          _puce(context, 'Les ballerines'),
          _puce(context, 'Les paires de basquettes'),
          _puce(context, 'Les sandales en cuir'),
          _etiquette(context, 'Pour les hommes'),
          _puce(context, 'Les paires de crêpes (toutes marques)'),
          _puce(context, 'Les crocs non fantaisistes'),
          _puce(context, 'Les sandales en cuir ou caoutchouc'),
          _puce(
            context,
            'Les TOD ou autres du même genre (exception faite des '
            'mocassins)',
          ),
          _paragraphe(
            context,
            'NB : Un tri des vêtements sera effectué et tout vêtement '
            'interdit sera confisqué et remis aux contrevenants qu’à '
            'la fin du camp.',
          ),
          _sousTitre(context, 'B. Les règles de conduite générale'),
          _paragraphe(
            context,
            'Chaque campeur est dans l’obligation de faire preuve de '
            'politesse et de courtoisie envers les autres campeurs. Le '
            'campeur est dans l’obligation de respecter les '
            'responsables du camp. Les campeurs et campeuses n’ont pas '
            'le droit de se pavaner dans les dortoirs de l’un et de '
            'l’autre. Il est formellement interdit de déambuler dans '
            'les couloirs ou autres lieux que ce soit aux heures de '
            'repos, nourriture, les formations et prière. Il est '
            'formellement interdit de se mettre volontairement à '
            'l’écart de tous et ce peu importe la raison. Le campeur '
            'est tenu de respecter scrupuleusement le chronogramme '
            'établi et communiqué à tous. NB : Tout campeur agira '
            'contrairement aux règles établies sera sanctionné.',
          ),
          _sousTitre(
            context,
            '1. Les règles de conduite lors des activités (la prière, '
            'les ateliers, prédications et formations)',
          ),
          _paragraphe(
            context,
            'Le campeur a l’obligation de participer à tous les temps '
            'de prière, formations et atelier sauf situation urgente. '
            'Le campeur à l’obligation de bien se tenir durant le '
            'temps de prière, de formation et d’atelier. Il s’agit '
            'd’éviter de : dormir, bavarder, grignoter ou être oisif '
            'et pensif. Le campeur doit éviter d’être une source de '
            'distraction. Le campeur doit se munir d’un cahier de 200 '
            'pages, de stylos bleu et rouge et de sa Bible. Le campeur '
            'a l’obligation de prendre des notes et d’en faire part à '
            'ses confrères et aux responsables.',
          ),
        ],
      ),
      _SectionReglement(
        'II. Les dispositions disciplinaires',
        [
          _paragraphe(
            context,
            'Tout campeur qui contreviendrait aux mesures proscrites '
            'susmentionnées, s’expose à :',
          ),
          _puce(context, 'Un conseil de discipline'),
          _puce(context, 'L’interdiction d’assister à des activités'),
          _puce(context, 'Un isolement pour une période déterminée'),
          _puce(context, 'Un jeûne sec avec un programme bien défini'),
          _paragraphe(
            context,
            'NB : les mesures disciplinaires s’appliqueront en fonction '
            'de la faute commise par le campeur concerné.',
          ),
        ],
      ),
      _SectionReglement(
        'III. Les dispositions finales',
        [
          _paragraphe(
            context,
            'Le règlement intérieur devra être lu obligatoirement par '
            'tout campeur avant le camp ou pendant le camp, a l’entame '
            'de celui par tout responsable désigné pour en faire la '
            'lecture. L’acquiescement au dit règlement se fera par '
            'tout moyen (exprès ou tacite). Le règlement intérieur '
            'prend effet à compter du jour ou le campeur se trouve sur '
            'le site du camp.',
          ),
        ],
      ),
    ];

/// Page du règlement intérieur du Camp Kaïros.
class PageReglementCamp extends StatefulWidget {
  const PageReglementCamp({super.key});

  @override
  State<PageReglementCamp> createState() => _PageReglementCampState();
}

class _PageReglementCampState extends State<PageReglementCamp> {
  /// Lecture mémorisée en local, jamais envoyée au serveur.
  static const _cleLu = 'reglement_camp_lu';

  final _defilement = ScrollController();
  final _clesSections = <GlobalKey>[];
  final _controleursSections = <ExpansionTileController>[];
  final _ouvertes = <int>{0};
  bool _lu = false;

  @override
  void initState() {
    super.initState();
    _chargerLu();
  }

  @override
  void dispose() {
    _defilement.dispose();
    super.dispose();
  }

  Future<void> _chargerLu() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (mounted) setState(() => _lu = prefs.getBool(_cleLu) ?? false);
    } catch (_) {}
  }

  Future<void> _basculerLu() async {
    final lu = !_lu;
    setState(() => _lu = lu);
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_cleLu, lu);
    } catch (_) {}
  }

  /// Ouvre la section depuis le sommaire, puis y défile.
  /// Le contrôleur ouvre la tuile, initialementExpanded ne
  /// suffit pas : il n'est lu qu'à la création de la tuile.
  void _allerSection(int index) {
    _controleursSections[index].expand();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final cle = _clesSections[index];
      final contexte = cle.currentContext;
      if (contexte != null) {
        Scrollable.ensureVisible(
          contexte,
          duration: const Duration(milliseconds: 300),
          alignment: 0.05,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final sections = _sectionsReglement(context);
    while (_clesSections.length < sections.length) {
      _clesSections.add(GlobalKey());
      _controleursSections.add(ExpansionTileController());
    }
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text(tr('Règlement intérieur')),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
      ),
      // SingleChildScrollView et non ListView : le document
      // entier est construit, les sections sous la ligne de
      // flottaison existent, le sommaire peut y défiler.
      body: SingleChildScrollView(
        controller: _defilement,
        padding: EdgeInsets.fromLTRB(
          16,
          12,
          16,
          24 + MediaQuery.paddingOf(context).bottom,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'CONNEXION PROPHÉTIQUE',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 13,
                      fontWeight: FontWeight.w800,
                      letterSpacing: 1.2,
                    ),
                  ),
                  const SizedBox(height: 4),
                  const Text(
                    'CAMP KAÏROS',
                    style: TextStyle(
                      color: PaletteNouvelle.surSombre,
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    tr('Règlement intérieur des campeurs'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 15,
                      height: 1.35,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Fait à Abidjan, le ${dateReglementCamp()}',
                    style: TextStyle(
                      color: Colors.white.withValues(alpha: 0.85),
                      fontSize: 13,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            Text(
              tr('Sommaire'),
              style: TextStyle(
                color: CouleursTheme.encre(context),
                fontSize: 17,
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 6),
            Container(
              width: 28,
              height: 3,
              decoration: BoxDecoration(
                color: PaletteNouvelle.or,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
            const SizedBox(height: 8),
            Card(
              color: CouleursTheme.carte(context),
              margin: EdgeInsets.zero,
              child: Column(
                children: [
                  for (var i = 0; i < sections.length; i++)
                    ListTile(
                      leading: Icon(
                        LucideIcons.bookOpen,
                        size: 18,
                        color: CouleursTheme.encre(context),
                      ),
                      title: Text(sections[i].titre),
                      trailing: const Icon(
                        LucideIcons.chevronDown,
                        size: 18,
                      ),
                      onTap: () => _allerSection(i),
                    ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            for (var i = 0; i < sections.length; i++) ...[
              Card(
                key: _clesSections[i],
                color: CouleursTheme.carte(context),
                margin: EdgeInsets.zero,
                child: ExpansionTile(
                  key: ValueKey('section_$i'),
                  controller: _controleursSections[i],
                  initiallyExpanded: _ouvertes.contains(i),
                  onExpansionChanged: (ouvert) {
                    setState(() {
                      if (ouvert) {
                        _ouvertes.add(i);
                      } else {
                        _ouvertes.remove(i);
                      }
                    });
                  },
                  title: Text(
                    sections[i].titre,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  children: sections[i].contenu,
                ),
              ),
              const SizedBox(height: 12),
            ],
            SizedBox(
              width: double.infinity,
              height: 52,
              child: FilledButton.icon(
                onPressed: _basculerLu,
                style: FilledButton.styleFrom(
                  backgroundColor:
                      _lu ? PaletteNouvelle.bleuNuit : PaletteNouvelle.or,
                  foregroundColor:
                      _lu ? Colors.white : PaletteNouvelle.bleuNuit,
                ),
                icon: Icon(
                  _lu ? LucideIcons.check : LucideIcons.bookOpenCheck,
                  size: 18,
                ),
                label: Text(
                  _lu ? tr('Règlement lu') : tr('Marquer comme lu'),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
