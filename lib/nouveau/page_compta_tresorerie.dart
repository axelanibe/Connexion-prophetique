// Trésorerie, 28 nov. 2026.
// Comptes par devise, détail d'un compte avec solde initial,
// entrées, sorties, solde actuel, rapprochement avec import
// CSV et pointage, transferts internes, RG08.
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaTresorerie extends StatefulWidget {
  const PageComptaTresorerie({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaTresorerie> createState() => _PageComptaTresorerieState();
}

class _PageComptaTresorerieState extends State<PageComptaTresorerie> {
  var _charge = false;
  var _erreur = '';
  var _comptes = <ComptaCompte>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = '';
    });
    try {
      final comptes = await widget.service.comptes();
      if (!mounted) return;
      setState(() {
        _comptes = comptes;
        _charge = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _erreur = e.toString();
        _charge = true;
      });
    }
  }

  Future<void> _transfert() async {
    if (_comptes.length < 2) {
      messageCompta(context, tr('Deux comptes sont nécessaires pour un transfert.'));
      return;
    }
    final montant = TextEditingController();
    var source = _comptes.first.id;
    var cible = _comptes[1].id;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Transfert entre comptes')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            DropdownButtonFormField<String>(
              value: source,
              decoration: InputDecoration(labelText: tr('Compte source')),
              items: [
                for (final c in _comptes)
                  DropdownMenuItem(value: c.id, child: Text(c.nom)),
              ],
              onChanged: (v) {
                if (v != null) source = v;
              },
            ),
            const SizedBox(height: 8),
            DropdownButtonFormField<String>(
              value: cible,
              decoration: InputDecoration(labelText: tr('Compte cible')),
              items: [
                for (final c in _comptes)
                  DropdownMenuItem(value: c.id, child: Text(c.nom)),
              ],
              onChanged: (v) {
                if (v != null) cible = v;
              },
            ),
            const SizedBox(height: 8),
            TextField(
              controller: montant,
              keyboardType:
                  const TextInputType.numberWithOptions(decimal: true),
              decoration: InputDecoration(labelText: tr('Montant')),
            ),
            const SizedBox(height: 8),
            Text(
              tr('Un transfert interne n’est ni une recette ni une dépense, RG08.'),
              style: const TextStyle(fontSize: 13, color: Colors.black54),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () {
              if (validerMontantSaisi(montant.text) != null ||
                  source == cible) {
                messageCompta(
                    context, tr('Montant invalide ou comptes identiques.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Transférer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      final devise =
          _comptes.firstWhere((c) => c.id == source).devise;
      final valeur = double.parse(
          montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
      await widget.service.transfert(
        compteSourceId: source,
        compteCibleId: cible,
        montantMinor: montantMineur(valeur, devise),
        devise: devise,
        libelle: 'Transfert entre comptes',
      );
      if (!mounted) return;
      messageCompta(context, tr('Transfert enregistré.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _nouveauCompte() async {
    final code = TextEditingController();
    final libelle = TextEditingController();
    final solde = TextEditingController(text: '0');
    var type = 'banque';
    var devise = 'XOF';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Nouveau compte')),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: code,
                decoration: InputDecoration(labelText: tr('Code, unique')),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: libelle,
                decoration: InputDecoration(labelText: tr('Libellé')),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: type,
                decoration: InputDecoration(labelText: tr('Type')),
                items: [
                  DropdownMenuItem(value: 'banque', child: Text(tr('Banque'))),
                  DropdownMenuItem(value: 'caisse', child: Text(tr('Caisse'))),
                  DropdownMenuItem(
                      value: 'mobile_money', child: Text(tr('Mobile Money'))),
                  DropdownMenuItem(value: 'autre', child: Text(tr('Autre'))),
                ],
                onChanged: (v) {
                  if (v != null) type = v;
                },
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: devise,
                decoration: InputDecoration(labelText: tr('Devise')),
                items: [
                  for (final d in devisesCompta)
                    DropdownMenuItem(value: d, child: Text(d)),
                ],
                onChanged: (v) {
                  if (v != null) devise = v;
                },
              ),
              const SizedBox(height: 8),
              TextField(
                controller: solde,
                keyboardType:
                    const TextInputType.numberWithOptions(decimal: true),
                decoration: InputDecoration(
                    labelText: tr('Solde initial, facultatif')),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () {
              if (code.text.trim().isEmpty ||
                  libelle.text.trim().isEmpty) {
                messageCompta(context, tr('Code et libellé requis.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Créer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      final valeur = double.tryParse(solde.text
              .trim()
              .replaceAll(' ', '')
              .replaceAll(',', '.')) ??
          0;
      await widget.service.creerCompte({
        'code': code.text.trim(),
        'libelle': libelle.text.trim(),
        'type': type,
        'devise': devise,
        'solde_initial_minor': montantMineur(valeur, devise),
      });
      if (!mounted) return;
      messageCompta(context, tr('Compte créé.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: 'Trésorerie & Comptes',
      actions: [
        IconButton(
          icon: const Icon(LucideIcons.plus, size: 20),
          tooltip: tr('Nouveau compte'),
          onPressed: _nouveauCompte,
        ),
        IconButton(
          icon: const Icon(LucideIcons.arrowLeftRight, size: 20),
          tooltip: tr('Transfert entre comptes'),
          onPressed: _transfert,
        ),
      ],
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : _comptes.isEmpty
                  ? ComptaVide(
                      icone: LucideIcons.wallet,
                      texte: tr('Aucun compte enregistré.'),
                    )
                  : RefreshIndicator(
                      onRefresh: _charger,
                      child: ListView(
                        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                        children: [
                          for (final c in _comptes)
                            ComptaLigne(
                              titre: '${c.nom} · ${c.devise}',
                              sousTitre:
                                  'Solde ${formaterMontant(c.soldeMinor, c.devise)}',
                              trailing: const Icon(
                                  LucideIcons.chevronRight,
                                  size: 18),
                              onTap: () => Navigator.of(context).push(
                                MaterialPageRoute(
                                  builder: (_) => PageComptaDetailCompte(
                                    service: widget.service,
                                    compte: c,
                                  ),
                                ),
                              ),
                            ),
                        ],
                      ),
                    ),
    );
  }
}

/// Détail d'un compte : solde initial, entrées, sorties,
/// solde actuel, rapprochement avec import CSV et pointage.
class PageComptaDetailCompte extends StatefulWidget {
  const PageComptaDetailCompte(
      {super.key, required this.service, required this.compte});
  final ServiceCompta service;
  final ComptaCompte compte;

  @override
  State<PageComptaDetailCompte> createState() =>
      _PageComptaDetailCompteState();
}

class _PageComptaDetailCompteState extends State<PageComptaDetailCompte> {
  var _charge = false;
  var _erreur = '';
  ComptaCompte? _compte;
  ComptaRapprochement? _rapprochement;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final compte = await widget.service.compte(widget.compte.id);
      if (!mounted) return;
      setState(() {
        _compte = compte;
        _charge = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _compte = widget.compte;
        _erreur = e.toString();
        _charge = true;
      });
    }
  }

  Future<void> _importerReleve() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: const ['csv'],
        withData: true,
      );
      final f = choix?.files.single;
      final octets = f?.bytes;
      if (octets == null || octets.isEmpty) return;
      final rapprochement = await widget.service.rapprocher(
        widget.compte.id,
        csvOctets: octets,
        csvNom: f!.name,
      );
      // Le détail porte les lignes à pointer : le POST seul
      // ne les renvoie pas, on relit le rapprochement.
      final detail = await widget.service.rapprochement(rapprochement.id);
      if (!mounted) return;
      setState(() => _rapprochement = detail);
      messageCompta(context, tr('Relevé importé, mouvements à pointer.'));
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _pointer(Map<String, dynamic> mouvement) async {
    final id = _rapprochement?.id;
    if (id == null || id.isEmpty) return;
    final transactionId = (mouvement['transaction_id'] ?? '').toString();
    // Transaction déjà proposée par le serveur : pointage
    // direct. Sinon, la personne choisit la transaction du
    // compte, dans une liste, plutôt que de rester bloquée.
    if (transactionId.isNotEmpty) {
      await _pointerAvec(id, mouvement, transactionId);
      return;
    }
    final candidates = (await widget.service.transactions())
        .where((t) => t.compteId == widget.compte.id)
        .toList();
    if (!mounted) return;
    if (candidates.isEmpty) {
      messageCompta(context,
          tr('Aucune transaction sur ce compte, le pointage demande la transaction correspondante.'));
      return;
    }
    final choisie = await showDialog<ComptaTransaction>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Choisir la transaction')),
        content: SizedBox(
          width: double.maxFinite,
          child: ListView(
            shrinkWrap: true,
            children: [
              for (final t in candidates)
                ListTile(
                  title: Text('${t.reference} · ${t.libelle}'),
                  subtitle: Text(
                      '${formaterMontant(t.montantMinor, t.devise)} · ${t.dateOperation}'),
                  onTap: () => Navigator.of(context).pop(t),
                ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: Text(tr('Annuler')),
          ),
        ],
      ),
    );
    if (choisie == null) return;
    await _pointerAvec(id, mouvement, choisie.id);
  }

  Future<void> _pointerAvec(
      String rapprochementId, Map<String, dynamic> mouvement, String transactionId) async {
    try {
      await widget.service.pointer(
        rapprochementId,
        (mouvement['id'] ?? '').toString(),
        transactionId: transactionId,
      );
      if (!mounted) return;
      messageCompta(context, tr('Mouvement pointé.'));
      final rapprochement =
          await widget.service.rapprochement(rapprochementId);
      if (!mounted) return;
      setState(() => _rapprochement = rapprochement);
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    final c = _compte ?? widget.compte;
    return ComptaScaffold(
      titre: c.nom,
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
              children: [
                if (_erreur.isNotEmpty)
                  Text(_erreur,
                      style: const TextStyle(color: Colors.red)),
                ComptaKpi(
                  libelle: 'Solde actuel · ${c.devise}',
                  valeur: formaterMontant(c.soldeMinor, c.devise),
                  icone: LucideIcons.wallet,
                ),
                const SizedBox(height: 8),
                ComptaLigne(
                  titre: tr('Solde initial'),
                  sousTitre: formaterMontant(c.soldeInitialMinor, c.devise),
                ),
                ComptaLigne(
                  titre: tr('Entrées'),
                  sousTitre: formaterMontant(c.entreesMinor, c.devise),
                ),
                ComptaLigne(
                  titre: tr('Sorties'),
                  sousTitre: formaterMontant(c.sortiesMinor, c.devise),
                ),
                ComptaTitre(tr('Rapprochement bancaire')),
                if (_rapprochement == null)
                  ComptaVide(
                    icone: LucideIcons.landmark,
                    texte: tr('Aucun relevé importé pour ce compte.'),
                    actionLibelle: tr('Importer un relevé CSV'),
                    onAction: _importerReleve,
                  )
                else ...[
                  ComptaLigne(
                    titre:
                        '${_rapprochement!.pointes} ${tr('pointés sur')} ${_rapprochement!.total}',
                    sousTitre:
                        '${_rapprochement!.aVerifier} ${tr('à vérifier. Les écarts restent visibles jusqu’à régularisation, jamais par suppression.')}',
                  ),
                  ComptaBarre(_rapprochement!.total == 0
                      ? 0
                      : (_rapprochement!.pointes * 100 ~/
                          _rapprochement!.total)),
                  const SizedBox(height: 8),
                  for (final m in _rapprochement!.mouvements)
                    ComptaLigne(
                      titre: (m['libelle'] ?? '').toString(),
                      sousTitre: (m['date_mouvement'] ?? m['date'] ?? '')
                          .toString(),
                      trailing: (m['pointe'] == true)
                          ? const Icon(LucideIcons.check, size: 18)
                          : OutlinedButton(
                              onPressed: () => _pointer(m),
                              child: Text(tr('Pointer')),
                            ),
                    ),
                ],
              ],
            ),
    );
  }
}
