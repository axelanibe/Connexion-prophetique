// Aide et contact, refonte smart finale, 17 déc. 2026.
// Aide cherchable : questions fréquentes filtrées en
// direct, contacts de la structure gardés, visite guidée
// gardée. Aucune donnée inventée.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:url_launcher/url_launcher.dart';

import '../i18n.dart';
import '../visite_guidee.dart';
import 'palette.dart';
import 'smart.dart';

class _QuestionAide {
  const _QuestionAide(this.question, this.reponse, this.icone);
  final String question;
  final String reponse;
  final IconData icone;
}

final _questions = <_QuestionAide>[
  _QuestionAide(
    'Comment reprendre ma lecture de la Bible ?',
    'Accueil, Reprendre la Bible, ou onglet Bible, carte Reprendre. Le verset de reprise est surligné.',
    LucideIcons.bookOpen,
  ),
  _QuestionAide(
    'Comment changer la version de la Bible ?',
    'Onglet Bible, toucher la version en haut. Louis Segond 1910 en français, King James en anglais.',
    LucideIcons.bookOpen,
  ),
  _QuestionAide(
    'Comment payer ma cotisation ?',
    'Plus, Cotisations. La cotisation mensuelle est de 1 000 FCFA, sans blocage en cas de retard.',
    LucideIcons.circleDollarSign,
  ),
  _QuestionAide(
    'Comment présenter ma carte membre ?',
    'Plus, Ma carte. La carte numérique et le QR sont gratuits et immédiats.',
    LucideIcons.idCard,
  ),
  _QuestionAide(
    'Comment m’inscrire à un camp ?',
    'Onglet Camps, ouvrir le camp, puis inscription. Le pass arrive quand le total est payé.',
    LucideIcons.tent,
  ),
  _QuestionAide(
    'Que faire sans connexion internet ?',
    'Plus, Hors ligne. Bible, prière, carte et camp déjà chargés restent disponibles.',
    LucideIcons.wifiOff,
  ),
  _QuestionAide(
    'Comment régler les notifications ?',
    'Cloche en haut, roue des réglages, ou Paramètres, onglet Notifications.',
    LucideIcons.bell,
  ),
  _QuestionAide(
    'Comment agrandir les textes ?',
    'Plus, Accessibilité. Gros textes, contraste renforcé et grandes touches sont immédiats.',
    LucideIcons.accessibility,
  ),
  _QuestionAide(
    'Où sont mes documents ?',
    'Plus, Mes documents. Attestations, reçus et fichiers officiels y sont rangés.',
    LucideIcons.folderDown,
  ),
  _QuestionAide(
    'Comment contacter la structure ?',
    'Appel au secrétariat ou courrier à support@connexionprophetique.com, ci-dessous.',
    LucideIcons.helpCircle,
  ),
];

class PageAideContact extends StatefulWidget {
  const PageAideContact({super.key});

  @override
  State<PageAideContact> createState() => _PageAideContactState();
}

class _PageAideContactState extends State<PageAideContact> {
  String _requete = '';

  String _sansAccents(String texte) {
    const avec = 'àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ';
    const sans = 'aaaeeeeiioouuucAAAEEEEIIOOUUUC';
    var sortie = texte.toLowerCase();
    for (var i = 0; i < avec.length; i++) {
      sortie = sortie.replaceAll(avec[i], sans[i]);
    }
    return sortie;
  }

  @override
  Widget build(BuildContext context) {
    final q = _sansAccents(_requete.trim());
    final questions = [
      for (final question in _questions)
        if (q.isEmpty ||
            _sansAccents('${question.question} ${question.reponse}')
                .contains(q))
          question,
    ];
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Text(
          tr('Aide et contact'),
          style: TextStyle(
            fontSize: 26,
            fontWeight: FontWeight.w900,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          onChanged: (v) => setState(() => _requete = v),
          decoration: InputDecoration(
            hintText: tr('Rechercher dans l’aide'),
            prefixIcon: Icon(LucideIcons.search,
                color: CouleursTheme.accentIcone(context)),
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(999),
              borderSide: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(999),
              borderSide: BorderSide(color: CouleursTheme.ligne(context)),
            ),
          ),
        ),
        const SizedBox(height: 16),
        if (questions.isEmpty)
          CarteSmart(
            child: Text(
              tr('Aucune réponse trouvée. Contacte la structure ci-dessous.'),
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
          )
        else
          for (var i = 0; i < questions.length; i++) ...[
            if (i > 0) const SizedBox(height: 10),
            Cascade(
              rang: i,
              child: CarteSmart(
                padding: EdgeInsets.zero,
                child: ExpansionTile(
                  leading: IconeDouce(questions[i].icone, taille: 40),
                  title: Text(
                    tr(questions[i].question),
                    style: TextStyle(
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                      child: Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                          tr(questions[i].reponse),
                          style: TextStyle(
                            color: CouleursTheme.doux(context),
                            height: 1.45,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        const SizedBox(height: 22),
        TitreSmart(tr('Contact')),
        const SizedBox(height: 10),
        CarteSmart(
          padding: EdgeInsets.zero,
          child: Column(children: [
            ListTile(
              leading: const IconeDouce(LucideIcons.phone, taille: 40),
              title: const Text('+225 07 87 40 63 87'),
              subtitle: Text(tr('Secrétariat et Appels, Côte d’Ivoire')),
              trailing: Icon(LucideIcons.chevronRight,
                  color: CouleursTheme.doux(context)),
              onTap: () => launchUrl(Uri.parse('tel:+2250787406387')),
            ),
            Divider(height: 1, indent: 68, color: CouleursTheme.ligne(context)),
            ListTile(
              leading: const IconeDouce(LucideIcons.mail, taille: 40),
              title: const Text(
                'support@connexionprophetique.com',
                style: TextStyle(fontSize: 14),
              ),
              subtitle: Text(tr('Courrier électronique')),
              trailing: Icon(LucideIcons.chevronRight,
                  color: CouleursTheme.doux(context)),
              onTap: () => launchUrl(
                Uri.parse('mailto:support@connexionprophetique.com'),
              ),
            ),
            Divider(height: 1, indent: 68, color: CouleursTheme.ligne(context)),
            ListTile(
              leading: const IconeDouce(LucideIcons.compass, taille: 40),
              title: Text(tr('Visite guidée')),
              subtitle: Text(tr('Revoir les sept étapes')),
              trailing: Icon(LucideIcons.chevronRight,
                  color: CouleursTheme.doux(context)),
              onTap: () => Navigator.of(context).push(
                MaterialPageRoute(
                  builder: (_) => VisiteGuideePage(
                    suite: Scaffold(
                      body: Center(
                        child: FilledButton(
                          onPressed: () => Navigator.of(context).pop(),
                          child: Text(tr('Retour')),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ]),
        ),
      ],
    );
  }
}
