// Liaison Google, 5 déc. 2026 : annulation par le membre ou
// échec réel. Seule l'annulation renvoie null, l'échec lève,
// pour que le magnétophone affiche le vrai motif.
import 'package:connexion_prophetique/magnetophone_drive.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('annulation : code natif sign_in_canceled', () {
    expect(
      estAnnulationLiaison(
        PlatformException(code: 'sign_in_canceled'),
      ),
      isTrue,
    );
  });

  test('annulation : fenêtre fermée sur le web', () {
    expect(
      estAnnulationLiaison(
        PlatformException(code: 'popup_closed_by_user'),
      ),
      isTrue,
    );
  });

  test('annulation : consentement refusé sur le web', () {
    expect(
      estAnnulationLiaison(
        PlatformException(code: 'access_denied'),
      ),
      isTrue,
    );
  });

  test('échec : configuration, sign_in_failed', () {
    expect(
      estAnnulationLiaison(
        PlatformException(code: 'sign_in_failed'),
      ),
      isFalse,
    );
  });

  test('échec : réseau', () {
    expect(
      estAnnulationLiaison(
        PlatformException(code: 'network_error'),
      ),
      isFalse,
    );
  });

  test('échec : autre exception', () {
    expect(estAnnulationLiaison(Exception('boom')), isFalse);
  });
}
