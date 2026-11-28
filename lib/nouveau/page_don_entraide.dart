// Page Don et entraide, 9 points, point 3, 28 nov. 2026.
// Une seule page, deux actions : Faire un don et Demander une
// aide. Le don reprend l'ancienne page : montant libre, objet
// du don, cotisation 1 000 FCFA, historique avec statut et reçu,
// jauge Objectif de don. La demande d'aide est privée à la
// structure, rien de public, visible seulement par le membre et
// la structure. États chargement, vide, erreur et hors connexion.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../print_doc.dart';
import 'grille.dart';
import 'page_verification_paiement.dart';
import 'paiement_carte.dart'
    show choisirMoyenPaiementFeuille, fcfa, ouvrirUrlPaiement;
import 'palette.dart';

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
  var _limiteDons = 20;
  Map<String, dynamic>? _objectif;
  List<Map<String, dynamic>> _dons = [];
  List<Map<String, dynamic>> _demandes = [];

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
      SnackBar(content: Text(message)),
    );
  }

  String _statutDon(Map<String, dynamic> p) {
    final statut = (p['statut'] ?? '').toString();
    if (statut == 'confirme') return 'Confirmé';
    if (statut == 'en_attente') return 'En attente';
    if (statut == 'refuse') return 'Refusé';
    return statut.isEmpty ? 'En attente' : statut;
  }

  String _dateCourte(String brut) {
    final d = DateTime.tryParse(brut);
    if (d == null) return '';
    return '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';
  }

  /// Paiement d'une demande créée (don ou cotisation), même
  /// circuit que le versement de camp : moyens du serveur,
  /// prestataire, puis page de vérification.
  Future<void> _payerDemande(String reference, int montant) async {
    final method = await choisirMoyenPaiementFeuille(
      context,
      nomMembre: '',
      moyens: null,
    );
    if (method == null) return;
    try {
      final paye = await api.payerPaiement(reference, method);
      final url = (paye['url'] ?? '').toString();
      if (url.isNotEmpty) {
        final ouvert = await ouvrirUrlPaiement(url);
        if (!ouvert && mounted) {
          _dire('Impossible d’ouvrir la page de paiement.');
        }
      } else if (method == 'mtn' && mounted) {
        _dire('Validez le paiement sur votre téléphone MTN MoMo.');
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
      _dire('Paiement impossible pour le moment. Réessaie plus tard.');
    }
  }

  Future<void> _faireDon() async {
    if (_occupe) return;
    final montant = int.tryParse(_montant.text.trim().replaceAll(' ', ''));
    if (montant == null || montant < 100) {
      _dire('Indiquez un montant de 100 FCFA au moins.');
      return;
    }
    if (!api.isConnected) {
      _dire('Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createDon(montant);
      final reference = (cree['reference'] ?? '').toString();
      if (reference.isEmpty) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire('Don impossible pour le moment. Réessaie plus tard.');
        }
        return;
      }
      if (mounted) setState(() => _occupe = false);
      await _payerDemande(reference, montant);
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire('Don impossible pour le moment. Réessaie plus tard.');
      }
    }
  }

  Future<void> _payerCotisation() async {
    if (_occupe) return;
    if (!api.isConnected) {
      _dire('Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createCotisation(1000);
      final reference = (cree['reference'] ?? '').toString();
      if (reference.isEmpty) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire('Cotisation impossible pour le moment. Réessaie plus tard.');
        }
        return;
      }
      if (mounted) setState(() => _occupe = false);
      await _payerDemande(reference, 1000);
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire('Cotisation impossible pour le moment. Réessaie plus tard.');
      }
    }
  }

  Future<void> _demanderAide() async {
    if (_occupe) return;
    if (_descriptionAide.text.trim().length < 10) {
      _dire('Décrivez votre besoin en quelques mots.');
      return;
    }
    if (!api.isConnected) {
      _dire('Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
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
      _dire('Demande envoyée à la structure. Elle reste privée.');
      await _charger();
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire('Envoi impossible pour le moment. Réessaie plus tard.');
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
      _dire('Reçu indisponible pour le moment.');
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        const Text(
          'Don et entraide',
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: PaletteNouvelle.bleuNuit,
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Faire un don'),
        const SizedBox(height: Grille.titreContenu),
        TextField(
          controller: _montant,
          keyboardType: TextInputType.number,
          decoration: const InputDecoration(
            labelText: 'Montant, FCFA',
            hintText: 'Montant libre',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: Grille.tuile),
        TextField(
          controller: _objet,
          decoration: const InputDecoration(
            labelText: 'Objet du don (facultatif)',
            hintText: 'Don libre, Camp, Action sociale…',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: Grille.tuile),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton(
            onPressed: _occupe ? null : _faireDon,
            style: FilledButton.styleFrom(
              backgroundColor: PaletteNouvelle.or,
              foregroundColor: PaletteNouvelle.bleuNuit,
            ),
            child: const Text('Continuer vers le paiement'),
          ),
        ),
        const SizedBox(height: Grille.tuile),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: OutlinedButton.icon(
            onPressed: _occupe ? null : _payerCotisation,
            icon: const Icon(LucideIcons.wallet, size: 18),
            label: const Text('Payer ma cotisation : 1 000 FCFA'),
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Objectif de don'),
        const SizedBox(height: Grille.titreContenu),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_objectif == null)
          const _Vide('Aucun objectif de don pour le moment.')
        else
          _JaugeObjectif(objectif: _objectif!),
        const SizedBox(height: Grille.section),
        const _TitreSection('Demander une aide'),
        const SizedBox(height: Grille.titreContenu),
        const Text(
          'Envoi privé à la structure. Rien de public.',
          style: TextStyle(color: Colors.black54),
        ),
        const SizedBox(height: Grille.tuile),
        DropdownButtonFormField<String>(
          value: _motifAide,
          decoration: const InputDecoration(
            labelText: 'Motif',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
          items: [
            for (final m in motifsAide)
              DropdownMenuItem(value: m, child: Text(m)),
          ],
          onChanged: (v) {
            if (v != null) setState(() => _motifAide = v);
          },
        ),
        const SizedBox(height: Grille.tuile),
        TextField(
          controller: _descriptionAide,
          maxLines: 3,
          decoration: const InputDecoration(
            labelText: 'Description courte',
            border: OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: Grille.tuile),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton.icon(
            onPressed: _occupe ? null : _demanderAide,
            icon: const Icon(LucideIcons.handHeart, size: 18),
            label: const Text('Envoyer ma demande'),
          ),
        ),
        const SizedBox(height: Grille.section),
        const _TitreSection('Mes dons'),
        const SizedBox(height: Grille.titreContenu),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_dons.isEmpty)
          const _Vide('Aucun don pour le moment.')
        else ...[
          for (final don in _dons.take(_limiteDons))
            _LigneDon(
              don: don,
              statut: _statutDon(don),
              date: _dateCourte((don['cree_le'] ?? '').toString()),
              onRecu: don['statut'] == 'confirme'
                  ? () => _telechargerRecu(don)
                  : null,
            ),
          if (_dons.length > _limiteDons)
            TextButton(
              onPressed: () => setState(() => _limiteDons += 20),
              child: const Text('Voir plus'),
            ),
        ],
        const SizedBox(height: Grille.section),
        const _TitreSection('Mes demandes d’aide'),
        const SizedBox(height: Grille.titreContenu),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_demandes.isEmpty)
          const _Vide('Aucune demande d’aide.')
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

class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre);
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          titre,
          style: const TextStyle(
            color: PaletteNouvelle.bleuNuit,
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
      ],
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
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
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: ListTile(
        title: const Text('Chargement impossible.'),
        subtitle: const Text('Vérifiez votre connexion, puis réessayez.'),
        trailing: TextButton(
          onPressed: reessayer,
          child: const Text('Réessayer'),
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
    final libelle = (objectif['libelle'] ?? 'Objectif de don').toString();
    final cible = (objectif['cible_fcfa'] as num?)?.toInt() ?? 0;
    final total = (objectif['total_fcfa'] as num?)?.toInt() ?? 0;
    final progression = cible > 0 ? (total / cible).clamp(0.0, 1.0) : 0.0;
    return Card(
      color: Colors.white,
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
            const SizedBox(height: Grille.tuile),
            LinearProgressIndicator(
              value: progression,
              backgroundColor: const Color(0xFFE3E7EE),
              color: PaletteNouvelle.or,
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            ),
            const SizedBox(height: 4),
            Text(
              '${fcfa(total)} sur ${fcfa(cible)}',
              style: const TextStyle(color: Colors.black54),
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
    required this.statut,
    required this.date,
    this.onRecu,
  });
  final Map<String, dynamic> don;
  final String statut;
  final String date;
  final VoidCallback? onRecu;

  @override
  Widget build(BuildContext context) {
    final montant = (don['montant_fcfa'] as num?)?.toInt() ?? 0;
    return Card(
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: ListTile(
        title: Text(fcfa(montant)),
        subtitle: Text(
          [statut, if (date.isNotEmpty) date].join(' · '),
        ),
        trailing: onRecu == null
            ? null
            : TextButton(
                onPressed: onRecu,
                child: const Text('Reçu'),
              ),
      ),
    );
  }
}

class _LigneDemande extends StatelessWidget {
  const _LigneDemande({required this.demande, required this.date});
  final Map<String, dynamic> demande;
  final String date;

  @override
  Widget build(BuildContext context) {
    final reponse = (demande['reponse'] ?? '').toString();
    return Card(
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: Grille.tuile),
      child: ListTile(
        title: Text((demande['motif'] ?? '').toString()),
        subtitle: Text(
          [
            (demande['statut'] ?? '').toString(),
            if (date.isNotEmpty) date,
            if (reponse.isNotEmpty) 'Réponse : $reponse',
          ].join(' · '),
        ),
      ),
    );
  }
}
