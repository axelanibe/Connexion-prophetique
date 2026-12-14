// Inscription du camp, 9 points, point 5, 28 nov. 2026.
// Formulaire membre en 3 étapes : Participant, Santé et
// contacts, Paiement et badge. Les 5 sections KAIROS 2027
// sont reprises, avec le consentement, plus Hébergement,
// Repas et Transport. Le brouillon est conservé sur
// l'appareil, la validation est par champ, le récapitulatif
// montre le total avant l'envoi, le badge KP2027-NNNN est
// généré côté serveur. Dates et lieu : À confirmer tant
// qu'ils ne sont pas fixés.
// Lot 6, 11 déc. 2026 : nombre de personnes, défaut 1, au
// tarif de l'événement pour soi. Chaque personne
// supplémentaire est un bénéficiaire offert, nom, numéro ou
// e-mail, message facultatif. Le serveur identifie chaque
// bénéficiaire, crée son inscription à son nom, couvre son
// reste s'il est déjà inscrit, garde le don en attente s'il
// n'est pas encore membre, et recalculé le total en six
// échéances. Exemple : 15 000 par personne, trois
// personnes, total 45 000, six échéances de 7 500 FCFA.
// Les retraites passent par le même formulaire. Aucun
// paiement n'est montré payé sans validation du serveur.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import 'garde_ios_paiements.dart';
import 'grille.dart';
import 'page_accueil.dart' show ActiviteAVenir;
import 'palette.dart';
import 'paiement_carte.dart' show fcfa;
import '../i18n.dart';

/// Total estimé du formulaire, tarif par personne fois
/// nombre de personnes. Le serveur recalculé le total exact
/// à l'envoi, reste de chaque personne déjà inscrite déduit.
int totalInscriptionCamp(int tarifFcfa, int nombrePersonnes) =>
    tarifFcfa * nombrePersonnes;

/// Montant d'une échéance sur six. Les cinq premières
/// prennent la part entière, la sixième prend le reste.
int montantEcheanceInscriptionCamp(int totalFcfa, int numero) {
  if (totalFcfa <= 0 || numero < 1 || numero > 6) return 0;
  if (numero >= 6) return totalFcfa - 5 * (totalFcfa ~/ 6);
  return totalFcfa ~/ 6;
}

const _liensUrgence = [
  'Père',
  'Mère',
  'Conjoint(e)',
  'Frère-Sœur',
  'Parent-Tuteur',
  'Ami(e)',
  'Autre',
];

/// Champs d'un bénéficiaire offert, une personne
/// supplémentaire du formulaire.
class _BeneficiaireFormulaire {
  final nom = TextEditingController();
  final contact = TextEditingController();
  final message = TextEditingController();

  void dispose() {
    nom.dispose();
    contact.dispose();
    message.dispose();
  }
}

class PageInscriptionCamp extends StatefulWidget {
  const PageInscriptionCamp({
    super.key,
    required this.activite,
    this.onInscrit,
    this.nombrePersonnesInitial = 1,
  });
  final ActiviteAVenir activite;
  final VoidCallback? onInscrit;

  /// Nombre de personnes au départ, 1 par défaut. Le bouton
  /// Offrir ce camp ouvre le formulaire à 2, soi plus un
  /// bénéficiaire.
  final int nombrePersonnesInitial;

  @override
  State<PageInscriptionCamp> createState() => _PageInscriptionCampState();
}

class _PageInscriptionCampState extends State<PageInscriptionCamp> {
  var _etape = 0;
  var _occupe = false;
  var _inscrit = false;
  final _cleEtape0 = GlobalKey<FormState>();
  final _cleEtape1 = GlobalKey<FormState>();

  final _age = TextEditingController();
  String _sexe = '';
  final _telephone = TextEditingController();
  final _email = TextEditingController();
  final _residence = TextEditingController();
  final _niveauEtude = TextEditingController();
  final _profession = TextEditingController();
  final _structure = TextEditingController();
  var _participants = 1;
  final _beneficiaires = <_BeneficiaireFormulaire>[];
  var _cleIdempotence = '';
  Map<String, dynamic>? _planServeur;
  String _hebergement = 'sans';
  String _repas = 'sans';
  String _transport = 'propres_moyens';

  String _antecedents = '';
  final _precisionsMedicales = TextEditingController();
  final _allergies = TextEditingController();
  final _besoinsMedicaux = TextEditingController();
  final _urgenceNom = TextEditingController();
  String _urgenceLien = '';
  final _urgenceTelephone = TextEditingController();
  final _observations = TextEditingController();

  var _consentement = false;

  String get _cleBrouillon => 'brouillon_camp_${widget.activite.evenementId}';

  @override
  void initState() {
    super.initState();
    _participants = widget.nombrePersonnesInitial.clamp(1, 10);
    _synchroniserBeneficiaires();
    _cleIdempotence = _nouvelleCleIdempotence();
    _restaurerBrouillon();
  }

  String _nouvelleCleIdempotence() =>
      'camp-${widget.activite.evenementId}-${DateTime.now().microsecondsSinceEpoch}';

  /// Un formulaire bénéficiaire par personne supplémentaire.
  /// Les champs déjà saisis sont gardés quand le nombre
  /// change, dans les deux sens.
  void _synchroniserBeneficiaires() {
    final voulu = _participants - 1;
    while (_beneficiaires.length < voulu) {
      _beneficiaires.add(_BeneficiaireFormulaire());
    }
    while (_beneficiaires.length > voulu) {
      _beneficiaires.removeLast().dispose();
    }
  }

  @override
  void dispose() {
    _age.dispose();
    _telephone.dispose();
    _email.dispose();
    _residence.dispose();
    _niveauEtude.dispose();
    _profession.dispose();
    _structure.dispose();
    _precisionsMedicales.dispose();
    _allergies.dispose();
    _besoinsMedicaux.dispose();
    _urgenceNom.dispose();
    _urgenceTelephone.dispose();
    _observations.dispose();
    for (final b in _beneficiaires) {
      b.dispose();
    }
    super.dispose();
  }

  Map<String, dynamic> get _brouillon => {
        'age': _age.text,
        'sexe': _sexe,
        'telephone': _telephone.text,
        'email': _email.text,
        'residence': _residence.text,
        'niveau_etude': _niveauEtude.text,
        'profession': _profession.text,
        'structure': _structure.text,
        'participants': _participants,
        'hebergement': _hebergement,
        'repas': _repas,
        'transport': _transport,
        'antecedents': _antecedents,
        'precisions_medicales': _precisionsMedicales.text,
        'allergies': _allergies.text,
        'besoins_medicaux': _besoinsMedicaux.text,
        'urgence_nom': _urgenceNom.text,
        'urgence_lien': _urgenceLien,
        'urgence_telephone': _urgenceTelephone.text,
        'observations': _observations.text,
        'consentement': _consentement,
        'cle_idempotence': _cleIdempotence,
        'beneficiaires': [
          for (final b in _beneficiaires)
            {
              'nom': b.nom.text,
              'contact': b.contact.text,
              'message': b.message.text,
            },
        ],
      };

  Future<void> _sauverBrouillon() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_cleBrouillon, jsonEncode(_brouillon));
  }

  Future<void> _restaurerBrouillon() async {
    final prefs = await SharedPreferences.getInstance();
    final brut = prefs.getString(_cleBrouillon);
    if (brut == null) return;
    try {
      final j = jsonDecode(brut) as Map<String, dynamic>;
      if (!mounted) return;
      setState(() {
        _age.text = (j['age'] ?? '').toString();
        _sexe = (j['sexe'] ?? '').toString();
        _telephone.text = (j['telephone'] ?? '').toString();
        _email.text = (j['email'] ?? '').toString();
        _residence.text = (j['residence'] ?? '').toString();
        _niveauEtude.text = (j['niveau_etude'] ?? '').toString();
        _profession.text = (j['profession'] ?? '').toString();
        _structure.text = (j['structure'] ?? '').toString();
        final participantsBrouillon =
            (j['participants'] as num?)?.toInt() ?? 1;
        _participants = participantsBrouillon >
                widget.nombrePersonnesInitial
            ? participantsBrouillon.clamp(1, 10)
            : widget.nombrePersonnesInitial.clamp(1, 10);
        _synchroniserBeneficiaires();
        final beneficiairesBrouillon = j['beneficiaires'];
        if (beneficiairesBrouillon is List) {
          for (var i = 0;
              i < beneficiairesBrouillon.length &&
                  i < _beneficiaires.length;
              i++) {
            final b = beneficiairesBrouillon[i];
            if (b is Map) {
              _beneficiaires[i].nom.text = (b['nom'] ?? '').toString();
              _beneficiaires[i].contact.text =
                  (b['contact'] ?? '').toString();
              _beneficiaires[i].message.text =
                  (b['message'] ?? '').toString();
            }
          }
        }
        final cleBrouillon = (j['cle_idempotence'] ?? '').toString();
        if (cleBrouillon.length >= 8) _cleIdempotence = cleBrouillon;
        _hebergement = (j['hebergement'] ?? 'sans').toString();
        _repas = (j['repas'] ?? 'sans').toString();
        _transport = (j['transport'] ?? 'propres_moyens').toString();
        _antecedents = (j['antecedents'] ?? '').toString();
        _precisionsMedicales.text =
            (j['precisions_medicales'] ?? '').toString();
        _allergies.text = (j['allergies'] ?? '').toString();
        _besoinsMedicaux.text = (j['besoins_medicaux'] ?? '').toString();
        _urgenceNom.text = (j['urgence_nom'] ?? '').toString();
        _urgenceLien = (j['urgence_lien'] ?? '').toString();
        _urgenceTelephone.text =
            (j['urgence_telephone'] ?? '').toString();
        _observations.text = (j['observations'] ?? '').toString();
        _consentement = j['consentement'] == true;
      });
    } catch (_) {
      // Brouillon illisible : repartir d'un formulaire vide.
    }
  }

  Future<void> _effacerBrouillon() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_cleBrouillon);
  }

  String? _validerAge(String? v) {
    if (v == null || v.trim().isEmpty) return null;
    final age = int.tryParse(v.trim());
    if (age == null || age < 0 || age > 120) return tr('Âge invalide.');
    return null;
  }

  String? _obligatoire(String? v) =>
      v == null || v.trim().isEmpty ? tr('Champ obligatoire.') : null;

  String? _validerNomBeneficiaire(String? v) =>
      v == null || v.trim().length < 2
          ? tr('Indiquez le nom du bénéficiaire.')
          : null;

  String? _validerContactBeneficiaire(String? v) {
    final contact = (v ?? '').trim();
    if (contact.length < 6) {
      return tr('Indiquez le numéro ou l’e-mail du bénéficiaire.');
    }
    if (contact.contains('@') &&
        !RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(contact)) {
      return tr('E-mail invalide.');
    }
    if (!contact.contains('@') &&
        contact.replaceAll(RegExp(r'\D'), '').length < 8) {
      return tr('Numéro invalide.');
    }
    return null;
  }

  /// Bénéficiaires distincts entre eux, contrôle local avant
  /// l'envoi. Le serveur refait le contrôle et refuse aussi
  /// l'offrant lui-même, après identification du contact.
  bool _beneficiairesDistincts() {
    final contacts = <String>{};
    for (final b in _beneficiaires) {
      var contact = b.contact.text.trim().toLowerCase();
      contact = contact.replaceAll(RegExp(r'[\s\-.()]'), '');
      if (contact.startsWith('00')) contact = '+${contact.substring(2)}';
      if (contact.startsWith('+2250')) {
        contact = '+225${contact.substring(5)}';
      }
      if (!contacts.add(contact)) return false;
    }
    return true;
  }

  int get _total =>
      totalInscriptionCamp(widget.activite.tarifFcfa, _participants);

  Map<String, dynamic> get _corps => {
        'participants': _participants,
        'cle_idempotence': _cleIdempotence,
        'beneficiaires': [
          for (final b in _beneficiaires)
            {
              'nom': b.nom.text.trim(),
              'contact': b.contact.text.trim(),
              if (b.message.text.trim().isNotEmpty)
                'message': b.message.text.trim(),
            },
        ],
        'hebergement': _hebergement,
        'repas': _repas,
        'transport': _transport,
        'consentement': true,
        if (_age.text.trim().isNotEmpty) 'age': int.tryParse(_age.text.trim()),
        if (_sexe.isNotEmpty) 'sexe': _sexe,
        if (_telephone.text.trim().isNotEmpty)
          'telephone': _telephone.text.trim(),
        if (_email.text.trim().isNotEmpty) 'email': _email.text.trim(),
        if (_residence.text.trim().isNotEmpty)
          'residence': _residence.text.trim(),
        if (_niveauEtude.text.trim().isNotEmpty)
          'niveau_etude': _niveauEtude.text.trim(),
        if (_profession.text.trim().isNotEmpty)
          'profession': _profession.text.trim(),
        if (_structure.text.trim().isNotEmpty)
          'structure_appartenance': _structure.text.trim(),
        if (_antecedents.isNotEmpty) 'antecedents_medicaux': _antecedents,
        if (_precisionsMedicales.text.trim().isNotEmpty)
          'precisions_medicales': _precisionsMedicales.text.trim(),
        if (_allergies.text.trim().isNotEmpty)
          'allergies': _allergies.text.trim(),
        if (_besoinsMedicaux.text.trim().isNotEmpty)
          'besoins_medicaux': _besoinsMedicaux.text.trim(),
        'contact_urgence_nom': _urgenceNom.text.trim(),
        if (_urgenceLien.isNotEmpty) 'contact_urgence_lien': _urgenceLien,
        'contact_urgence_telephone': _urgenceTelephone.text.trim(),
        if (_observations.text.trim().isNotEmpty)
          'observations': _observations.text.trim(),
      };

  Future<void> _suivant() async {
    if (_etape == 0) {
      if (!(_cleEtape0.currentState?.validate() ?? false)) return;
      if (!_beneficiairesDistincts()) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              tr('Chaque bénéficiaire doit être une personne distincte.'),
            ),
          ),
        );
        return;
      }
    } else if (_etape == 1) {
      if (!(_cleEtape1.currentState?.validate() ?? false)) return;
    }
    await _sauverBrouillon();
    setState(() => _etape++);
  }

  Future<void> _envoyer() async {
    if (gardeIosPaiementsActive && widget.activite.tarifFcfa > 0) return;
    if (!_consentement) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(tr('Cochez le consentement pour vous inscrire.')),
        ),
      );
      return;
    }
    if (!_beneficiairesDistincts()) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            tr('Chaque bénéficiaire doit être une personne distincte.'),
          ),
        ),
      );
      return;
    }
    if (!api.isConnected) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            tr('Connectez-vous comme membre pour vous inscrire.'),
          ),
        ),
      );
      return;
    }
    setState(() => _occupe = true);
    try {
      final reponse = await api.registerForEvent(
        widget.activite.evenementId,
        _corps,
      );
      await _effacerBrouillon();
      widget.onInscrit?.call();
      if (!mounted) return;
      final plan = reponse['plan'];
      setState(() {
        _occupe = false;
        _inscrit = true;
        _planServeur =
            plan is Map<String, dynamic> ? plan : null;
      });
    } on ApiException catch (e) {
      if (!mounted) return;
      setState(() => _occupe = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.message)),
      );
    } catch (_) {
      if (!mounted) return;
      setState(() => _occupe = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(tr('Serveur injoignable. Inscription non enregistrée.')),
        ),
      );
    }
  }

  Widget _champ(
    TextEditingController controle, {
    required String libelle,
    String? Function(String?)? validateur,
    TextInputType clavier = TextInputType.text,
    int lignes = 1,
  }) =>
      Padding(
        padding: const EdgeInsets.only(bottom: Grille.tuile),
        child: TextFormField(
          controller: controle,
          validator: validateur,
          keyboardType: clavier,
          maxLines: lignes,
          style: TextStyle(color: CouleursTheme.encre(context)),
          decoration: InputDecoration(
            labelText: libelle,
            border: const OutlineInputBorder(),
            filled: true,
            fillColor: CouleursTheme.carte(context),
          ),
        ),
      );

  Widget _menu<T>({
    required String libelle,
    required T? valeur,
    required List<T> choix,
    required String Function(T) texte,
    required ValueChanged<T?> onChange,
  }) =>
      Padding(
        padding: const EdgeInsets.only(bottom: Grille.tuile),
        child: DropdownButtonFormField<T>(
          value: valeur,
          style: TextStyle(color: CouleursTheme.encre(context)),
          decoration: InputDecoration(
            labelText: libelle,
            border: const OutlineInputBorder(),
            filled: true,
            fillColor: CouleursTheme.carte(context),
          ),
          items: [
            for (final c in choix)
              DropdownMenuItem(value: c, child: Text(texte(c))),
          ],
          onChanged: onChange,
        ),
      );

  String _libelleHebergement(String v) =>
      v == 'dortoir' ? tr('Dortoir collectif') : tr('Sans hébergement');

  String _libelleRepas(String v) =>
      v == 'pension' ? tr('Pension complète') : tr('Sans repas');

  String _libelleTransport(String v) =>
      v == 'car' ? tr('Car de la structure') : tr('Par ses propres moyens');

  Widget _etapeParticipant() => Form(
        key: _cleEtape0,
        child: Column(
          children: [
            _champ(_age, libelle: tr('Âge'), validateur: _validerAge,
                clavier: TextInputType.number),
            _menu<String>(
              libelle: tr('Sexe'),
              valeur: _sexe.isEmpty ? null : _sexe,
              choix: const ['Femme', 'Homme'],
              texte: (v) => v,
              onChange: (v) => setState(() => _sexe = v ?? ''),
            ),
            _champ(_telephone,
                libelle: tr('Téléphone'), clavier: TextInputType.phone),
            _champ(_email,
                libelle: tr('E-mail'), clavier: TextInputType.emailAddress),
            _champ(_residence, libelle: tr('Lieu de résidence')),
            _champ(_niveauEtude, libelle: tr('Niveau d’étude')),
            _champ(_profession, libelle: tr('Profession')),
            _champ(_structure, libelle: tr('Structure d’appartenance')),
            _menu<int>(
              libelle: tr('Nombre de personnes'),
              valeur: _participants,
              choix: List.generate(10, (i) => i + 1),
              texte: (v) => '$v',
              onChange: (v) => setState(() {
                _participants = v ?? 1;
                _synchroniserBeneficiaires();
              }),
            ),
            if (widget.activite.tarifFcfa > 0)
              Padding(
                padding: const EdgeInsets.only(bottom: Grille.tuile),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    '${tr('Tarif par personne')} : ${fcfa(widget.activite.tarifFcfa)}'
                    ' · ${tr('Total estimé')} : ${fcfa(_total)}'
                    ' · 6 ${tr('échéances de')} '
                    '${fcfa(montantEcheanceInscriptionCamp(_total, 1))}',
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ),
            if (_beneficiaires.isNotEmpty) ...[
              Padding(
                padding: const EdgeInsets.only(bottom: Grille.tuile),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    tr('Chaque personne supplémentaire reçoit ce camp offert. Son inscription sera à son nom, vous payez en six échéances.'),
                    style: TextStyle(color: CouleursTheme.doux(context)),
                  ),
                ),
              ),
              for (var i = 0; i < _beneficiaires.length; i++)
                Card(
                  color: CouleursTheme.carte(context),
                  margin: const EdgeInsets.only(bottom: Grille.tuile),
                  child: Padding(
                    padding: const EdgeInsets.all(Grille.carte),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${tr('Bénéficiaire')} ${i + 1}',
                          style: TextStyle(
                            color: CouleursTheme.encre(context),
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                        const SizedBox(height: Grille.tuile),
                        _champ(
                          _beneficiaires[i].nom,
                          libelle: tr('Nom du bénéficiaire'),
                          validateur: _validerNomBeneficiaire,
                        ),
                        _champ(
                          _beneficiaires[i].contact,
                          libelle:
                              tr('Numéro ou e-mail du bénéficiaire'),
                          validateur: _validerContactBeneficiaire,
                          clavier: TextInputType.phone,
                        ),
                        _champ(
                          _beneficiaires[i].message,
                          libelle: tr(
                              'Message pour le bénéficiaire (facultatif)'),
                          lignes: 2,
                        ),
                      ],
                    ),
                  ),
                ),
            ],
            _menu<String>(
              libelle: tr('Hébergement'),
              valeur: _hebergement,
              choix: const ['sans', 'dortoir'],
              texte: _libelleHebergement,
              onChange: (v) => setState(() => _hebergement = v ?? 'sans'),
            ),
            _menu<String>(
              libelle: tr('Repas'),
              valeur: _repas,
              choix: const ['sans', 'pension'],
              texte: _libelleRepas,
              onChange: (v) => setState(() => _repas = v ?? 'sans'),
            ),
            _menu<String>(
              libelle: tr('Transport'),
              valeur: _transport,
              choix: const ['propres_moyens', 'car'],
              texte: _libelleTransport,
              onChange: (v) =>
                  setState(() => _transport = v ?? 'propres_moyens'),
            ),
          ],
        ),
      );

  Widget _etapeSante() => Form(
        key: _cleEtape1,
        child: Column(
          children: [
            _menu<String>(
              libelle: tr('Antécédents médicaux'),
              valeur: _antecedents.isEmpty ? null : _antecedents,
              choix: const ['Oui', 'Non', 'Ne souhaite pas répondre'],
              texte: (v) => v,
              onChange: (v) => setState(() => _antecedents = v ?? ''),
            ),
            _champ(_precisionsMedicales,
                libelle: tr('Précisions médicales'), lignes: 2),
            _champ(_allergies, libelle: tr('Allergies'), lignes: 2),
            _champ(_besoinsMedicaux, libelle: tr('Besoins médicaux'), lignes: 2),
            _champ(_urgenceNom,
                libelle: tr('Contact d’urgence, nom'), validateur: _obligatoire),
            _menu<String>(
              libelle: tr('Contact d’urgence, lien'),
              valeur: _urgenceLien.isEmpty ? null : _urgenceLien,
              choix: _liensUrgence,
              texte: (v) => v,
              onChange: (v) => setState(() => _urgenceLien = v ?? ''),
            ),
            _champ(_urgenceTelephone,
                libelle: tr('Contact d’urgence, téléphone'),
                validateur: _obligatoire,
                clavier: TextInputType.phone),
            _champ(_observations, libelle: 'Observations', lignes: 2),
          ],
        ),
      );

  Widget _ligneRecap(String libelle, String valeur) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Row(
          children: [
            Text(libelle),
            const SizedBox(width: 12),
            // Lot 7, diagnostic 10 déc. 2026 : titre de camp long
            // sans Flexible, débordement à 320 px. La valeur
            // prend la place restante et tronque avec ellipsis.
            Expanded(
              child: Text(
                valeur,
                textAlign: TextAlign.right,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
      );

  Widget _etapePaiement() => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Card(
            color: Colors.white,
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                children: [
                  _ligneRecap(tr('Camp'), widget.activite.titre),
                  _ligneRecap(tr('Nombre de personnes'), '$_participants'),
                  for (var i = 0; i < _beneficiaires.length; i++)
                    _ligneRecap(
                      '${tr('Bénéficiaire')} ${i + 1}',
                      _beneficiaires[i].nom.text.trim(),
                    ),
                  _ligneRecap(tr('Hébergement'), _libelleHebergement(_hebergement)),
                  _ligneRecap(tr('Repas'), _libelleRepas(_repas)),
                  _ligneRecap(tr('Transport'), _libelleTransport(_transport)),
                  _ligneRecap(
                    tr('Tarif par personne'),
                    fcfa(widget.activite.tarifFcfa),
                  ),
                  const Divider(),
                  _ligneRecap(tr('Total à payer'), fcfa(_total)),
                  if (widget.activite.tarifFcfa > 0)
                    _ligneRecap(
                      tr('6 échéances de'),
                      fcfa(montantEcheanceInscriptionCamp(_total, 1)),
                    ),
                ],
              ),
            ),
          ),
          const SizedBox(height: Grille.section),
          CheckboxListTile(
            contentPadding: EdgeInsets.zero,
            title: Text(tr('Je consens à mon inscription à ce camp et au traitement de mes informations pour son organisation.'),
            ),
            value: _consentement,
            onChanged: (v) => setState(() => _consentement = v ?? false),
          ),
          if (widget.activite.tarifFcfa > 0)
            Text(
              _beneficiaires.isEmpty
                  ? tr('Le paiement se fait en 6 échéances, le pass est disponible après la validation complète. Aucun montant n’est payé avant validation.')
                  : tr('Le paiement se fait en 6 échéances seulement, sans paiement en une fois. Chaque bénéficiaire est inscrit à son nom et reçoit une notification. Son pass sera disponible après la validation complète. Si un bénéficiaire est déjà inscrit, le plan couvre son reste à payer, le total exact du serveur peut donc être inférieur. Si un bénéficiaire n’est pas encore membre, le don reste en attente sur son numéro ou son e-mail.'),
              style: const TextStyle(color: Color(0xFF54626F)),
            ),
        ],
      );

  @override
  Widget build(BuildContext context) {
    final a = widget.activite;
    // Garde iOS native : camp payant, aucun formulaire qui
    // crée une obligation, aucun prix. Camp gratuit libre.
    if (gardeIosPaiementsActive && a.tarifFcfa > 0) {
      return Scaffold(
        backgroundColor: PaletteNouvelle.papier,
        appBar: AppBar(
          backgroundColor: Colors.white,
          foregroundColor: PaletteNouvelle.bleuNuit,
          title: Text(a.titre,
              style: const TextStyle(color: PaletteNouvelle.bleuNuit)),
        ),
        body: ListView(
          padding: const EdgeInsets.all(Grille.margePage),
          children: [
            const RappelAccesCompteIos(),
            const SizedBox(height: Grille.section),
            SizedBox(
              width: double.infinity,
              height: 52,
              child: FilledButton(
                onPressed: () => Navigator.of(context).pop(),
                child: Text(tr('Retour au camp')),
              ),
            ),
          ],
        ),
      );
    }
    final titres = [tr('Participant'), tr('Santé et contacts'), tr('Paiement et badge')];
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
        title: Text('Inscription, ${a.titre}',
            style: const TextStyle(color: PaletteNouvelle.bleuNuit)),
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
          Grille.margePage,
          Grille.margePage,
          Grille.margePage,
          Grille.basPage + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          Text(
            a.lieu.isEmpty ? tr('Lieu : À confirmer') : a.lieu,
            style: const TextStyle(color: Color(0xFF54626F)),
          ),
          if (a.dateDebut == null)
            Text(tr('Dates : À confirmer'),
              style: const TextStyle(color: Color(0xFF54626F)),
            ),
          const SizedBox(height: Grille.section),
          if (_inscrit) ...[
            Card(
              color: Colors.white,
              margin: EdgeInsets.zero,
              child: ListTile(
                leading: Icon(Icons.check_circle, color: Colors.green),
                title: Text(tr('Inscription enregistrée.')),
                subtitle: Text(
                  _planServeur == null
                      ? tr('Votre badge sera disponible après la validation complète du paiement. Aucun montant n’est payé avant validation.')
                      : '${tr('Total du plan')} : ${fcfa((_planServeur!['total_fcfa'] as num?)?.toInt() ?? 0)}'
                          ' · ${tr('Reste à valider')} : ${fcfa((_planServeur!['reste_fcfa'] as num?)?.toInt() ?? 0)}'
                          ' · ${tr('Prochaine échéance')} : ${fcfa((_planServeur!['montant_prochaine_echeance'] as num?)?.toInt() ?? 0)}. '
                          '${tr('Chaque pass sera disponible après la validation complète. Aucun montant n’est payé avant validation.')}',
                ),
              ),
            ),
            const SizedBox(height: Grille.section),
            SizedBox(
              width: double.infinity,
              height: 52,
              child: FilledButton(
                onPressed: () => Navigator.of(context).pop(),
                child: Text(tr('Retour au camp')),
              ),
            ),
          ] else ...[
            Row(
              children: [
                for (var i = 0; i < 3; i++)
                  Expanded(
                    child: Container(
                      height: 4,
                      margin: EdgeInsets.only(
                        right: i < 2 ? Grille.tuile : 0,
                      ),
                      decoration: BoxDecoration(
                        color: i <= _etape
                            ? PaletteNouvelle.or
                            : Colors.black12,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: Grille.tuile),
            Text(
              'Étape ${_etape + 1} sur 3, ${titres[_etape]}',
              style: const TextStyle(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.bleuNuit,
              ),
            ),
            const SizedBox(height: Grille.section),
            if (_etape == 0) _etapeParticipant(),
            if (_etape == 1) _etapeSante(),
            if (_etape == 2) _etapePaiement(),
            const SizedBox(height: Grille.section),
            Row(
              children: [
                if (_etape > 0)
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => setState(() => _etape--),
                      child: Text(tr('Retour')),
                    ),
                  ),
                if (_etape > 0) const SizedBox(width: Grille.tuile),
                Expanded(
                  child: FilledButton(
                    onPressed: _occupe
                        ? null
                        : (_etape < 2 ? _suivant : _envoyer),
                    child: Text(
                      _occupe
                          ? tr('Envoi…')
                          : _etape < 2
                              ? tr('Continuer')
                              : tr('Confirmer l’inscription'),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: Grille.tuile),
            Text(tr('Votre brouillon est conservé sur cet appareil.'),
              style: const TextStyle(color: Color(0xFF54626F), fontSize: 12),
            ),
          ],
        ],
      ),
    );
  }
}
