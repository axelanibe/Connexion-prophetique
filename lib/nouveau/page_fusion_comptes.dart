// Fusion de comptes, lot C comptes, 12 déc. 2026, depuis
// les Paramètres. Ancien compte sans e-mail, identifié par
// son numéro, réuni au compte e-mail connecté. Code envoyé
// au compte ancien, dans l'application, comparaison des
// deux comptes, confirmation avec le mot de passe du
// compte e-mail. Un seul compte reste, matricule et numéro
// anciens gardés, e-mail ajouté, données réunies.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../identifiant_connexion.dart';
import '../indicatif_pays.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

/// Service de fusion, injecté en test. Le service réel
/// passe par l'API, jetons du compte gardé enregistrés
/// par confirmerFusionComptes.
abstract class ServiceFusionComptes {
  Future<Map<String, dynamic>> demander(String telephone);
  Future<Map<String, dynamic>> verifier(String demandeId, String code);
  Future<Map<String, dynamic>> confirmer(String jeton, String motDePasse);
}

class ServiceFusionComptesApi implements ServiceFusionComptes {
  @override
  Future<Map<String, dynamic>> demander(String telephone) =>
      api.demanderFusionComptes(telephone);

  @override
  Future<Map<String, dynamic>> verifier(String demandeId, String code) =>
      api.verifierFusionComptes(demandeId: demandeId, code: code);

  @override
  Future<Map<String, dynamic>> confirmer(String jeton, String motDePasse) =>
      api.confirmerFusionComptes(
        jetonConfirmation: jeton,
        motDePasse: motDePasse,
      );
}

enum _EtapeFusion { numero, code, comparaison, termine }

class PageFusionComptes extends StatefulWidget {
  const PageFusionComptes({
    super.key,
    this.service,
    this.onTermine,
  });

  final ServiceFusionComptes? service;

  /// Après la fusion, le parent recharge le profil du
  /// compte gardé et revient à la racine.
  final Future<void> Function(BuildContext context)? onTermine;

  @override
  State<PageFusionComptes> createState() => _PageFusionComptesState();
}

class _PageFusionComptesState extends State<PageFusionComptes> {
  late final ServiceFusionComptes _service =
      widget.service ?? ServiceFusionComptesApi();
  final _telephone = TextEditingController();
  final _code = TextEditingController();
  final _motDePasse = TextEditingController();
  final _codes = codesIndicatifs();
  var _indicatifIndex = 0;
  var _etape = _EtapeFusion.numero;
  var _occupe = false;
  String? _erreur;
  String? _demandeId;
  String? _jetonConfirmation;
  Map<String, dynamic>? _comparaison;

  @override
  void dispose() {
    _telephone.dispose();
    _code.dispose();
    _motDePasse.dispose();
    super.dispose();
  }

  InputDecoration _dec(String label) => InputDecoration(
        labelText: label,
        filled: true,
        fillColor: CouleursTheme.carte(context),
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
      );

  String get _numeroComplet {
    final saisie = _telephone.text.trim();
    if (saisie.startsWith('+')) return saisie;
    return '${_codes[_indicatifIndex].$1}$saisie';
  }

  Future<void> _demander() async {
    if (!identifiantTelephoneValide(_telephone.text)) {
      setState(
          () => _erreur = tr('Vérifiez votre numéro. Il semble incomplet.'));
      return;
    }
    setState(() {
      _occupe = true;
      _erreur = null;
    });
    try {
      final reponse = await _service.demander(_numeroComplet);
      if (!mounted) return;
      setState(() {
        _demandeId = (reponse['demande_id'] ?? '').toString();
        _etape = _EtapeFusion.code;
        _occupe = false;
      });
    } on ApiException catch (e) {
      if (mounted) {
        setState(() {
          _erreur = e.message;
          _occupe = false;
        });
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _erreur = tr(
              'Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
          _occupe = false;
        });
      }
    }
  }

  Future<void> _verifier() async {
    final code = _code.text.trim();
    if (code.length != 6 || int.tryParse(code) == null) {
      setState(() => _erreur = tr('Saisissez le code à 6 chiffres.'));
      return;
    }
    setState(() {
      _occupe = true;
      _erreur = null;
    });
    try {
      final reponse = await _service.verifier(_demandeId ?? '', code);
      if (!mounted) return;
      setState(() {
        _comparaison = reponse;
        _jetonConfirmation = (reponse['jeton_confirmation'] ?? '').toString();
        _etape = _EtapeFusion.comparaison;
        _occupe = false;
      });
    } on ApiException catch (e) {
      if (mounted) {
        setState(() {
          _erreur = e.message;
          _occupe = false;
        });
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _erreur = tr(
              'Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
          _occupe = false;
        });
      }
    }
  }

  Future<void> _confirmer() async {
    if (_motDePasse.text.isEmpty) {
      setState(() => _erreur = tr('Entrez votre mot de passe.'));
      return;
    }
    setState(() {
      _occupe = true;
      _erreur = null;
    });
    try {
      await _service.confirmer(_jetonConfirmation ?? '', _motDePasse.text);
      if (!mounted) return;
      setState(() {
        _etape = _EtapeFusion.termine;
        _occupe = false;
      });
    } on ApiException catch (e) {
      if (mounted) {
        setState(() {
          _erreur = e.message;
          _occupe = false;
        });
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _erreur = tr(
              'Serveur injoignable. Vérifiez votre connexion, puis réessayez.');
          _occupe = false;
        });
      }
    }
  }

  Widget _boutonPrincipal(String libelle, VoidCallback? onPressed) {
    return SizedBox(
      height: 52,
      child: FilledButton(
        style: FilledButton.styleFrom(
          backgroundColor: CouleursTheme.estSombre(context)
              ? PaletteNouvelle.or
              : PaletteNouvelle.bleuNuit,
          foregroundColor: CouleursTheme.estSombre(context)
              ? PaletteNouvelle.bleuNuit
              : Colors.white,
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(26)),
        ),
        onPressed: _occupe ? null : onPressed,
        child: Text(
          _occupe ? tr('En cours…') : libelle,
          style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }

  Widget _carte(List<Widget> enfants) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: enfants,
      ),
    );
  }

  Widget _ligne(String libelle, String valeur) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Text(
              libelle,
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
          ),
          const SizedBox(width: 12),
          Flexible(
            child: Text(
              valeur,
              textAlign: TextAlign.end,
              style: TextStyle(
                color: CouleursTheme.encre(context),
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _resumeCompte(String titre, Map<String, dynamic> compte) {
    final compteurs =
        (compte['compteurs'] as Map?)?.cast<String, dynamic>() ?? const {};
    String nombre(String cle) => '${compteurs[cle] ?? 0}';
    return _carte([
      Text(
        titre,
        style: TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      ),
      const SizedBox(height: 8),
      _ligne(tr('Nom'), (compte['nom'] ?? '').toString()),
      _ligne(
        tr('Matricule'),
        (compte['matricule'] ?? '').toString().isEmpty
            ? tr('Sans matricule')
            : compte['matricule'].toString(),
      ),
      _ligne(tr('Contact'), (compte['contact'] ?? '').toString()),
      _ligne(tr('Paiements'), nombre('paiements')),
      _ligne(tr('Cotisations'), nombre('cotisations')),
      _ligne(tr('Présences'), nombre('presences')),
      _ligne(tr('Favoris'), nombre('favoris')),
      _ligne(tr('Notes'), nombre('notes')),
      _ligne(tr('Progression des cours'), nombre('progression_cours')),
      _ligne(tr('Points des jeux'), nombre('points_jeux')),
    ]);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
        title: Text(tr('Fusionner mes comptes')),
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
          16,
          16,
          16,
          24 + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          if (_erreur != null) ...[
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: CouleursTheme.carte(context),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: const Color(0xFFDC2626)),
              ),
              child: Text(
                _erreur!,
                style: TextStyle(color: CouleursTheme.encre(context)),
              ),
            ),
            const SizedBox(height: 12),
          ],
          switch (_etape) {
            _EtapeFusion.numero => _etapeNumero(),
            _EtapeFusion.code => _etapeCode(),
            _EtapeFusion.comparaison => _etapeComparaison(),
            _EtapeFusion.termine => _etapeTermine(),
          },
        ],
      ),
    );
  }

  Widget _etapeNumero() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          tr('Un ancien compte sans e-mail, et ce compte avec e-mail ? Réunissez-les en un seul.'),
          style: TextStyle(
            fontSize: 16,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        Text(
          tr('Le plus simple reste de vous connecter à l’ancien compte avec votre numéro, puis d’ajouter votre e-mail dans les Paramètres. Si le compte e-mail existe déjà, fusionnez ici.'),
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: 16),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SizedBox(
              width: 108,
              child: InkWell(
                onTap: () async {
                  final choisi = await choisirIndicatif(
                    context,
                    _codes,
                    _indicatifIndex,
                  );
                  if (choisi != null && mounted) {
                    setState(() => _indicatifIndex = choisi);
                  }
                },
                borderRadius: BorderRadius.circular(14),
                child: InputDecorator(
                  decoration: _dec(tr('Indicatif')),
                  child: Row(
                    children: [
                      Expanded(
                        child: Text(
                          _codes[_indicatifIndex].$1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      const Icon(Icons.keyboard_arrow_down_outlined, size: 20),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: TextField(
                controller: _telephone,
                keyboardType: TextInputType.phone,
                autofillHints: const [AutofillHints.telephoneNumber],
                decoration: _dec(tr('Numéro de l’ancien compte')),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          tr('Indicatif +225 par défaut. Touchez pour choisir +1 ou un autre pays.'),
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: 16),
        _boutonPrincipal(tr('Envoyer le code'), _demander),
      ],
    );
  }

  Widget _etapeCode() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          tr('Si un ancien compte sans e-mail existe avec ce numéro, un code vient d’être envoyé à ce compte, dans ses notifications. Il vaut 10 minutes, une seule fois.'),
          style: TextStyle(
            fontSize: 16,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        Text(
          tr('Connectez-vous à l’ancien compte pour lire le code, puis revenez ici. Ne donnez ce code à personne.'),
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: 16),
        TextField(
          controller: _code,
          keyboardType: TextInputType.number,
          maxLength: 6,
          decoration: _dec(tr('Code à 6 chiffres')),
        ),
        const SizedBox(height: 8),
        _boutonPrincipal(tr('Vérifier le code'), _verifier),
        const SizedBox(height: 8),
        Wrap(
          alignment: WrapAlignment.center,
          children: [
            TextButton(
              onPressed: _occupe ? null : _demander,
              child: Text(tr('Renvoyer le code')),
            ),
            TextButton(
              onPressed: _occupe
                  ? null
                  : () => setState(() {
                        _etape = _EtapeFusion.numero;
                        _erreur = null;
                      }),
              child: Text(tr('Changer de numéro')),
            ),
          ],
        ),
      ],
    );
  }

  Widget _etapeComparaison() {
    final comparaison = _comparaison ?? const {};
    final ancien =
        (comparaison['ancien'] as Map?)?.cast<String, dynamic>() ?? const {};
    final nouveau =
        (comparaison['nouveau'] as Map?)?.cast<String, dynamic>() ?? const {};
    final resultat =
        (comparaison['resultat'] as Map?)?.cast<String, dynamic>() ?? const {};
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          tr('Comparez les deux comptes avant de confirmer.'),
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        _resumeCompte(tr('Ancien compte'), ancien),
        const SizedBox(height: 12),
        _resumeCompte(tr('Compte e-mail'), nouveau),
        const SizedBox(height: 12),
        _carte([
          Text(
            tr('Après la fusion'),
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 8),
          _ligne(
            tr('Matricule gardé'),
            (resultat['matricule_garde'] ?? '').toString().isEmpty
                ? tr('Sans matricule')
                : resultat['matricule_garde'].toString(),
          ),
          _ligne(
              tr('Numéro gardé'), (resultat['numero_garde'] ?? '').toString()),
          _ligne(
              tr('E-mail gardé'), (resultat['email_garde'] ?? '').toString()),
          const SizedBox(height: 8),
          Text(
            tr('Paiements, présences, favoris, notes et progression sont réunis, sans perte. Le compte en double est supprimé. Le mot de passe de ce compte e-mail est gardé. Cette fusion ne se défait pas.'),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
        ]),
        const SizedBox(height: 16),
        TextField(
          controller: _motDePasse,
          obscureText: true,
          autofillHints: const [AutofillHints.password],
          decoration: _dec(tr('Mot de passe de ce compte')),
        ),
        const SizedBox(height: 12),
        _boutonPrincipal(tr('Fusionner définitivement'), _confirmer),
        const SizedBox(height: 8),
        TextButton(
          onPressed: _occupe ? null : () => Navigator.of(context).pop(),
          child: Text(tr('Annuler')),
        ),
      ],
    );
  }

  Widget _etapeTermine() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Icon(
          Icons.check_circle_outlined,
          size: 56,
          color: CouleursTheme.orIcone(context),
        ),
        const SizedBox(height: 12),
        Text(
          tr('Vos comptes sont réunis en un seul.'),
          textAlign: TextAlign.center,
          style: TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.w800,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        Text(
          tr('Votre matricule et votre numéro sont gardés, votre e-mail est ajouté. Connectez-vous désormais avec votre e-mail ou votre numéro, même mot de passe.'),
          textAlign: TextAlign.center,
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: 16),
        _boutonPrincipal(tr('Continuer'), () async {
          final onTermine = widget.onTermine;
          if (onTermine != null) {
            await onTermine(context);
          } else if (mounted) {
            Navigator.of(context).pop();
          }
        }),
      ],
    );
  }
}
