// Page Don et entraide, lot « tout conforme », 1er déc. 2026,
// maquette b8f783a : 2 onglets, partie Collectes d'entraide,
// carte Faire un don ou cotiser, objectif en « F », demande
// d'aide avec placeholder maquette, lignes Mes dons avec objet
// et date. Les collectes n'ont ni endpoint ni modèle côté code
// ou serveur : la section est construite avec un état vide
// propre, sans collecte ni montant inventés. Le don reprend le
// circuit existant (montant libre, objet, cotisation 1 000 FCFA,
// historique avec statut et reçu, jauge Objectif de don). La
// demande d'aide est privée à la structure, rien de public.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../i18n.dart';
import '../print_doc.dart';
import 'etats_ux.dart';
import 'garde_ios_paiements.dart';
import 'grille.dart';
import 'page_verification_paiement.dart';
import 'paiement_carte.dart'
    show choisirMoyenPaiementFeuille, ouvrirUrlPaiement;
import 'palette.dart';

/// Montant en « F », maquette : « 95 000 F », « 5 000 F ».
/// Espace insécable avant le F, point 9, 8 déc. 2026 : le F
/// seul ne passe plus à la ligne dans les boutons.
String _montantF(int montant) => '${_milliers(montant)}\u00A0F';

/// Milliers séparés par des espaces, « 95 000 ».
String _milliers(int montant) {
  final chiffres = montant.abs().toString();
  final groupes = <String>[];
  for (var i = chiffres.length; i > 0; i -= 3) {
    groupes.insert(0, chiffres.substring(i - 3 < 0 ? 0 : i - 3, i));
  }
  return groupes.join(' ');
}

/// Motifs de demande d'aide, mêmes libellés que le serveur.
const motifsAide = [
  'Financière',
  'Alimentaire',
  'Santé',
  'Logement',
  'Scolarité',
  'Autre',
];

class PageDonEntraide extends StatefulWidget {
  const PageDonEntraide({super.key});

  @override
  State<PageDonEntraide> createState() => _PageDonEntraideState();
}

class _PageDonEntraideState extends State<PageDonEntraide> {
  final _montant = TextEditingController();
  final _objet = TextEditingController();
  final _descriptionAide = TextEditingController();
  String _motifAide = motifsAide.first;
  var _charge = false;
  var _erreur = false;
  var _occupe = false;
  Map<String, dynamic>? _objectif;
  List<Map<String, dynamic>> _dons = [];
  List<Map<String, dynamic>> _demandes = [];

  /// Collectes d'entraide en cours, maquette : aucun endpoint
  /// ni modèle côté code ou serveur, la liste reste vide et
  /// l'écran montre l'état vide, sans rien inventer.
  List<Map<String, dynamic>> get _collectes => const [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _montant.dispose();
    _objet.dispose();
    _descriptionAide.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    try {
      final objectif = await api.getObjectifDon();
      final paiements = await api.fetchMyPayments();
      final demandes = await api.fetchMesDemandesAide();
      if (!mounted) return;
      setState(() {
        _objectif = objectif;
        _dons = paiements.where((p) => p['type'] == 'don').toList();
        _demandes = demandes;
        _charge = true;
      });
    } catch (_) {
      if (mounted) {
        setState(() {
          _charge = true;
          _erreur = true;
        });
      }
    }
  }

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(tr(message))),
    );
  }

  String _dateCourte(String brut) {
    final d = DateTime.tryParse(brut);
    if (d == null) return '';
    return '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';
  }

  /// Paiement d'une demande créée (don ou cotisation), même
  /// circuit que le versement de camp : moyens du serveur,
  /// prestataire, puis page de vérification. La feuille
  /// montre le vrai produit et le vrai montant.
  Future<void> _payerDemande(
    String reference,
    int montant, {
    required String titreProduit,
    required String sousTitre,
  }) async {
    if (gardeIosPaiementsActive) return;
    final method = await choisirMoyenPaiementFeuille(
      context,
      nomMembre: '',
      titreProduit: titreProduit,
      sousTitre: sousTitre,
      montantFcfa: montant,
      moyens: null,
    );
    if (method == null) return;
    try {
      final paye = await api.payerPaiement(reference, method);
      final url = (paye['url'] ?? '').toString();
      if (url.isNotEmpty) {
        final ouvert = await ouvrirUrlPaiement(url);
        if (!ouvert && mounted) {
          _dire(tr('Impossible d’ouvrir la page de paiement.'));
        }
      } else if (method == 'mtn' && mounted) {
        _dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
      }
      if (!mounted) return;
      await Navigator.of(context).push(
        MaterialPageRoute(
          builder: (_) => PageVerificationPaiement(
            reference: reference,
            montant: montant,
            moyen: method,
          ),
        ),
      );
      await _charger();
    } catch (_) {
      _dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
    }
  }

  Future<void> _faireDon() async {
    if (gardeIosPaiementsActive) return;
    if (_occupe) return;
    final montant = int.tryParse(_montant.text.trim().replaceAll(' ', ''));
    if (montant == null || montant < 100) {
      _dire(tr('Indiquez un montant de 100 FCFA au moins.'));
      return;
    }
    if (!api.isConnected) {
      _dire(
          tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createDon(montant);
      final reference = (cree['reference'] ?? '').toString();
      if (reference.isEmpty) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(tr('Don impossible pour le moment. Réessaie plus tard.'));
        }
        return;
      }
      if (mounted) setState(() => _occupe = false);
      await _payerDemande(
        reference,
        montant,
        titreProduit: tr('Don'),
        sousTitre: _objet.text.trim().isEmpty ? tr('Don') : _objet.text.trim(),
      );
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Don impossible pour le moment. Réessaie plus tard.'));
      }
    }
  }

  Future<void> _payerCotisation() async {
    if (gardeIosPaiementsActive) return;
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(
          tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createCotisation(1000);
      final reference = (cree['reference'] ?? '').toString();
      if (reference.isEmpty) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(
              tr('Cotisation impossible pour le moment. Réessaie plus tard.'));
        }
        return;
      }
      if (mounted) setState(() => _occupe = false);
      await _payerDemande(
        reference,
        1000,
        titreProduit: tr('Cotisation'),
        sousTitre: tr('Cotisation mensuelle'),
      );
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Cotisation impossible pour le moment. Réessaie plus tard.'));
      }
    }
  }

  Future<void> _demanderAide() async {
    if (_occupe) return;
    if (_descriptionAide.text.trim().length < 10) {
      _dire(tr('Décrivez votre besoin en quelques mots.'));
      return;
    }
    if (!api.isConnected) {
      _dire(
          tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      await api.demanderAide(_motifAide, _descriptionAide.text.trim());
      if (!mounted) return;
      setState(() {
        _occupe = false;
        _descriptionAide.clear();
      });
      // Accusé immédiat, lot 9, délai annoncé et suivi.
      await showDialog<void>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Demande reçue')),
          content: Text(
            tr('Votre demande est bien reçue et reste privée. La structure la traite en général sous 7 jours. Vous suivez son avancement ici, dans Mes demandes d’aide.'),
          ),
          actions: [
            FilledButton(
              onPressed: () => Navigator.of(ctx).pop(),
              style: FilledButton.styleFrom(
                minimumSize: const Size(48, 48),
              ),
              child: Text(tr('Compris')),
            ),
          ],
        ),
      );
      await _charger();
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Envoi impossible pour le moment. Réessaie plus tard.'));
      }
    }
  }

  Future<void> _telechargerRecu(Map<String, dynamic> don) async {
    final reference = (don['reference'] ?? '').toString();
    if (reference.isEmpty) return;
    try {
      final octets = await api.downloadFacture(reference);
      if (!mounted) return;
      await downloadBytesFile('recu-$reference.pdf', octets, 'application/pdf');
    } catch (_) {
      _dire(tr('Reçu indisponible pour le moment.'));
    }
  }

  @override
  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: EdgeInsets.fromLTRB(
              Grille.margePage,
              Grille.margePage,
              Grille.margePage,
              0,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Don et entraide'),
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 12),
                _OngletsPilule(
                  onglets: [
                    Tab(text: tr('Contribuer & Entraide')),
                    Tab(text: tr('Mes dons & Demandes')),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Expanded(
            child: TabBarView(
              children: [
                _panneauContribuer(),
                _panneauSuivi(),
              ],
            ),
          ),
        ],
      ),
    );
  }

  EdgeInsets get _margesPanneau => EdgeInsets.fromLTRB(
        Grille.margePage,
        0,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      );

  /// Onglet « Contribuer & Entraide », maquette : collectes,
  /// carte Faire un don ou cotiser, objectif de don.
  Widget _panneauContribuer() {
    return ListView(
      padding: _margesPanneau,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                tr('Collectes d’entraide en cours'),
                style: TextStyle(
                  color: CouleursTheme.encre(context),
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            OutlinedButton(
              onPressed: () => _dire(
                tr('La création de collecte n’est pas encore disponible.'),
              ),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 6,
                ),
              ),
              child: Text(tr('+ Collecte d’entraide')),
            ),
          ],
        ),
        const SizedBox(height: 10),
        if (!_charge)
          const EtatChargement(lignes: 2)
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_collectes.isEmpty)
          _Vide(tr('Aucune collecte d’entraide en cours.'))
        else
          for (final collecte in _collectes)
            _CarteCollecte(
              collecte: collecte,
              onMontant: (montant) =>
                  setState(() => _montant.text = '$montant'),
            ),
        const SizedBox(height: 12),
        if (gardeIosPaiementsActive)
          const RappelAccesCompteIos()
        else
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Faire un don ou cotiser'),
                    style: const TextStyle(fontWeight: FontWeight.w800),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: _montant,
                    keyboardType: TextInputType.number,
                    style: TextStyle(color: CouleursTheme.encre(context)),
                    decoration: InputDecoration(
                      labelText: tr('Montant · FCFA'),
                      hintText: tr('Montant libre'),
                      border: const OutlineInputBorder(),
                      filled: true,
                      fillColor: CouleursTheme.carte(context),
                    ),
                  ),
                  const SizedBox(height: Grille.tuile),
                  TextField(
                    controller: _objet,
                    style: TextStyle(color: CouleursTheme.encre(context)),
                    decoration: InputDecoration(
                      labelText: tr('Objet du don (facultatif)'),
                      hintText: tr('Don libre, Camp, Action sociale…'),
                      border: const OutlineInputBorder(),
                      filled: true,
                      fillColor: CouleursTheme.carte(context),
                    ),
                  ),
                  const SizedBox(height: Grille.tuile),
                  Row(
                    children: [
                      Expanded(
                        child: SizedBox(
                          height: 52,
                          child: FilledButton(
                            onPressed: _occupe ? null : _faireDon,
                            style: FilledButton.styleFrom(
                              backgroundColor: CouleursTheme.orIcone(context),
                              // Lot 4, diagnostic 10 déc. 2026 : blanc
                              // sur or, 2,24 pour 1. Bleu nuit sur or,
                              // 8,10 pour 1 en sombre, 5,00 pour 1
                              // en clair.
                              foregroundColor: Colors.white,
                            ),
                            child: Text(tr('Continuer')),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: SizedBox(
                          height: 52,
                          child: OutlinedButton.icon(
                            onPressed: _occupe ? null : _payerCotisation,
                            icon: const Icon(LucideIcons.wallet, size: 16),
                            // Point 9, 8 déc. 2026 : le libellé
                            // tient sur une seule ligne, sans
                            // couper le mot. Ajustement vers le
                            // bas et marge horizontale réduite.
                            // Le F seul passait à la ligne.
                            style: OutlinedButton.styleFrom(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                              ),
                            ),
                            label: FittedBox(
                              fit: BoxFit.scaleDown,
                              child: Text(
                                tr('Cotisation : 1 000 F'),
                                maxLines: 1,
                                softWrap: false,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        const SizedBox(height: 12),
        if (!_charge)
          const EtatChargement(lignes: 2)
        else if (_objectif == null)
          _Vide(tr('Aucun objectif de don pour le moment.'))
        else
          _JaugeObjectif(objectif: _objectif!),
      ],
    );
  }

  /// Onglet « Mes dons & Demandes », maquette : demande
  /// d'aide, Mes dons, Mes demandes d'aide.
  Widget _panneauSuivi() {
    return ListView(
      padding: _margesPanneau,
      children: [
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(Grille.carte),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Demander une aide'),
                  style: const TextStyle(fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Envoi privé à la structure. Rien de public.'),
                  style: TextStyle(
                    color: CouleursTheme.doux(context),
                    fontSize: 13,
                  ),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: _motifAide,
                  style: TextStyle(color: CouleursTheme.encre(context)),
                  decoration: InputDecoration(
                    labelText: tr('Motif'),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: CouleursTheme.carte(context),
                  ),
                  items: [
                    for (final m in motifsAide)
                      DropdownMenuItem(value: m, child: Text(tr(m))),
                  ],
                  onChanged: (v) {
                    if (v != null) setState(() => _motifAide = v);
                  },
                ),
                const SizedBox(height: Grille.tuile),
                TextField(
                  controller: _descriptionAide,
                  maxLines: 3,
                  style: TextStyle(color: CouleursTheme.encre(context)),
                  decoration: InputDecoration(
                    hintText: tr('Description courte de votre besoin...'),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: CouleursTheme.carte(context),
                  ),
                ),
                const SizedBox(height: Grille.tuile),
                SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: FilledButton.icon(
                    onPressed: _occupe ? null : _demanderAide,
                    icon: const Icon(LucideIcons.handHeart, size: 18),
                    label: Text(tr('Envoyer ma demande')),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: Grille.section),
        _TitreSection(tr('Mes dons')),
        const SizedBox(height: Grille.titreContenu),
        if (!_charge)
          const EtatChargement(lignes: 2)
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_dons.isEmpty)
          _Vide(tr('Aucun don pour le moment.'))
        else
          for (final don in _dons)
            _LigneDon(
              don: don,
              date: _dateCourte((don['cree_le'] ?? '').toString()),
              onRecu: don['statut'] == 'confirme'
                  ? () => _telechargerRecu(don)
                  : null,
            ),
        const SizedBox(height: Grille.section),
        _TitreSection(tr('Mes demandes d’aide')),
        const SizedBox(height: Grille.titreContenu),
        if (!_charge)
          const EtatChargement(lignes: 2)
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_demandes.isEmpty)
          _Vide(tr('Aucune demande d’aide.'))
        else
          for (final d in _demandes)
            _LigneDemande(
              demande: d,
              date: _dateCourte((d['cree_le'] ?? '').toString()),
            ),
      ],
    );
  }
}

/// Onglets en pilules, maquette : conteneur blanc à bordure,
/// rayon 16, padding 5 ; actif fond or #B47B17, texte bleu nuit.
class _OngletsPilule extends StatelessWidget {
  const _OngletsPilule({required this.onglets});
  final List<Tab> onglets;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(16),
      ),
      padding: const EdgeInsets.all(5),
      child: TabBar(
        dividerColor: Colors.transparent,
        indicator: BoxDecoration(
          color: CouleursTheme.orIcone(context),
          borderRadius: BorderRadius.circular(999),
        ),
        indicatorSize: TabBarIndicatorSize.tab,
        labelColor: PaletteNouvelle.bleuNuit,
        unselectedLabelColor: CouleursTheme.doux(context),
        labelStyle: const TextStyle(
          fontSize: 12.5,
          fontWeight: FontWeight.w600,
        ),
        unselectedLabelStyle: const TextStyle(
          fontSize: 12.5,
          fontWeight: FontWeight.w600,
        ),
        labelPadding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
        tabs: onglets,
      ),
    );
  }
}

/// Carte d'une collecte d'entraide, maquette : pastilles,
/// titre, montants et donateurs, barre or, montants rapides.
/// Ne s'affiche qu'avec des données réelles, jamais avec
/// des valeurs inventées.
class _CarteCollecte extends StatelessWidget {
  const _CarteCollecte({required this.collecte, required this.onMontant});
  final Map<String, dynamic> collecte;
  final ValueChanged<int> onMontant;

  @override
  Widget build(BuildContext context) {
    final titre = (collecte['titre'] ?? collecte['libelle'] ?? '').toString();
    final total = (collecte['total_fcfa'] as num?)?.toInt() ?? 0;
    final cible = (collecte['cible_fcfa'] as num?)?.toInt() ?? 0;
    final donateurs = (collecte[tr('donateurs')] as num?)?.toInt() ?? 0;
    final progression = cible > 0 ? (total / cible).clamp(0.0, 1.0) : 0.0;
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFEF9E0),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    tr('Entraide structure'),
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      // Lot 4, diagnostic 10 déc. 2026 : or sur
                      // fond jaune pâle fixe, 1,9 pour 1 en
                      // sombre et 3,3 pour 1 en clair. Or foncé
                      // fixe, 4,78 pour 1 sur ce fond.
                      color: PaletteNouvelle.orFonce,
                    ),
                  ),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFEEF2FA),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    tr('Bénéficiaire protégé'),
                    style: const TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF475569),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              titre,
              style: const TextStyle(fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 4),
            if (!gardeIosPaiementsActive)
              Text(
                '${_milliers(total)} FCFA sur ${_milliers(cible)} FCFA · $donateurs ${tr('donateurs')}',
                style:
                    TextStyle(color: CouleursTheme.doux(context), fontSize: 13),
              ),
            const SizedBox(height: Grille.tuile),
            LinearProgressIndicator(
              value: progression,
              backgroundColor: CouleursTheme.ligne(context),
              color: PaletteNouvelle.or,
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            ),
            if (!gardeIosPaiementsActive) ...[
              const SizedBox(height: 12),
              Row(
                children: [
                  for (final montant in [1000, 2500, 5000])
                    Expanded(
                      child: Padding(
                        padding: EdgeInsets.only(
                          right: montant == 5000 ? 0 : 8,
                        ),
                        child: OutlinedButton(
                          onPressed: () => onMontant(montant),
                          child: Text('+ ${_montantF(montant)}'),
                        ),
                      ),
                    ),
                ],
              ),
            ],
          ],
        ),
      ),
    );
  }
}

/// Titre de section, maquette : gris, sans soulignement or.
class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre);
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Text(
      titre,
      style: TextStyle(
        color: CouleursTheme.encre(context),
        fontSize: 15,
        fontWeight: FontWeight.w800,
      ),
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(title: Text(texte)),
    );
  }
}

class _Erreur extends StatelessWidget {
  const _Erreur({required this.reessayer});
  final VoidCallback reessayer;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(
        title: Text(tr('Chargement impossible.')),
        subtitle: Text(tr('Vérifiez votre connexion, puis réessayez.')),
        trailing: TextButton(
          onPressed: reessayer,
          child: Text(tr('Réessayer')),
        ),
      ),
    );
  }
}

/// Jauge Objectif de don, lecture publique, agrégat seulement.
class _JaugeObjectif extends StatelessWidget {
  const _JaugeObjectif({required this.objectif});
  final Map<String, dynamic> objectif;

  @override
  Widget build(BuildContext context) {
    final brut = (objectif['libelle'] ?? '').toString();
    final libelle = brut.isEmpty
        ? tr('Objectif de don')
        : brut.startsWith(tr('Objectif de don'))
            ? brut
            : '${tr('Objectif de don')} · $brut';
    final cible = (objectif['cible_fcfa'] as num?)?.toInt() ?? 0;
    final total = (objectif['total_fcfa'] as num?)?.toInt() ?? 0;
    final progression = cible > 0 ? (total / cible).clamp(0.0, 1.0) : 0.0;
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              libelle,
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            if (!gardeIosPaiementsActive) ...[
              const SizedBox(height: 6),
              Text(
                '${_milliers(total)} / ${_milliers(cible)}\u00A0F',
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ],
            const SizedBox(height: Grille.tuile),
            LinearProgressIndicator(
              value: progression,
              backgroundColor: CouleursTheme.ligne(context),
              color: PaletteNouvelle.or,
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            ),
          ],
        ),
      ),
    );
  }
}

class _LigneDon extends StatelessWidget {
  const _LigneDon({
    required this.don,
    required this.date,
    this.onRecu,
  });
  final Map<String, dynamic> don;
  final String date;
  final VoidCallback? onRecu;

  @override
  Widget build(BuildContext context) {
    final montant = (don['montant_fcfa'] as num?)?.toInt() ?? 0;
    final objet = (don['objet'] ?? don['motif'] ?? '').toString();
    final titre = objet.isEmpty ? tr('Don') : objet;
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: Padding(
        padding: const EdgeInsets.all(Grille.carte),
        child: Row(
          children: [
            Expanded(
              child: Text(
                date.isEmpty ? titre : '$titre ($date)',
                style: const TextStyle(fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(width: 8),
            if (!gardeIosPaiementsActive)
              Text(
                _montantF(montant),
                style: const TextStyle(fontWeight: FontWeight.w800),
              ),
            if (onRecu != null) ...[
              const SizedBox(width: 4),
              TextButton(
                onPressed: onRecu,
                child: Text(tr('Reçu')),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _LigneDemande extends StatelessWidget {
  const _LigneDemande({required this.demande, required this.date});
  final Map<String, dynamic> demande;
  final String date;

  /// Étape du suivi, lot 9. Statuts serveur reçue, en cours,
  /// terminée, refusée. Affichage Reçue, En cours, Traitée.
  int get _etape {
    switch ((demande['statut'] ?? '').toString()) {
      case 'en cours':
        return 1;
      case 'terminée':
      case 'refusée':
        return 2;
      default:
        return 0;
    }
  }

  @override
  Widget build(BuildContext context) {
    final reponse = (demande['reponse'] ?? '').toString();
    final refusee = (demande['statut'] ?? '').toString() == 'refusée';
    final etapes = [
      tr('Reçue'),
      tr('En cours'),
      refusee ? tr('Refusée') : tr('Traitée'),
    ];
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr((demande['motif'] ?? '').toString()),
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
            if (date.isNotEmpty) ...[
              const SizedBox(height: 2),
              Text(
                date,
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ],
            const SizedBox(height: 12),
            Semantics(
              label: '${tr('Avancement de la demande')} ${etapes[_etape]}',
              child: Row(
                children: [
                  for (var i = 0; i < etapes.length; i++) ...[
                    if (i > 0)
                      Expanded(
                        child: Container(
                          height: 3,
                          color: i <= _etape
                              ? PaletteNouvelle.or
                              : CouleursTheme.ligne(context),
                        ),
                      ),
                    Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          i <= _etape
                              ? Icons.check_circle
                              : Icons.radio_button_unchecked,
                          size: 20,
                          color: i <= _etape
                              ? CouleursTheme.orIcone(context)
                              : CouleursTheme.doux(context),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          etapes[i],
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight:
                                i == _etape ? FontWeight.w800 : FontWeight.w400,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
            ),
            if (reponse.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(
                '${tr('Réponse :')} $reponse',
                style: TextStyle(color: CouleursTheme.encre(context)),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
