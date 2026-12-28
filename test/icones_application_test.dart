import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';

void main() {
  test('icônes colombe grandes toutes surfaces', () {
    const tailles = <String, int>{
      'android/app/src/main/res/mipmap-mdpi/ic_launcher.png': 48,
      'android/app/src/main/res/mipmap-hdpi/ic_launcher.png': 72,
      'android/app/src/main/res/mipmap-xhdpi/ic_launcher.png': 96,
      'android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png': 144,
      'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png': 192,
      'android/app/src/main/res/mipmap-mdpi/ic_launcher_foreground.png': 108,
      'android/app/src/main/res/mipmap-hdpi/ic_launcher_foreground.png': 162,
      'android/app/src/main/res/mipmap-xhdpi/ic_launcher_foreground.png': 216,
      'android/app/src/main/res/mipmap-xxhdpi/ic_launcher_foreground.png': 324,
      'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png': 432,
      'android/app/src/main/res/mipmap-mdpi/ic_launcher_monochrome.png': 108,
      'android/app/src/main/res/mipmap-hdpi/ic_launcher_monochrome.png': 162,
      'android/app/src/main/res/mipmap-xhdpi/ic_launcher_monochrome.png': 216,
      'android/app/src/main/res/mipmap-xxhdpi/ic_launcher_monochrome.png': 324,
      'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_monochrome.png': 432,
      'web/favicon.png': 32,
      'web/icons/Icon-192.png': 192,
      'web/icons/Icon-512.png': 512,
      'web/icons/Icon-maskable-192.png': 192,
      'web/icons/Icon-maskable-512.png': 512,
      'website/favicon.png': 32,
      'website/icons/Icon-192.png': 192,
      'website/icons/Icon-512.png': 512,
      'website/icons/Icon-maskable-192.png': 192,
      'website/icons/Icon-maskable-512.png': 512,
    };
    for (final entree in tailles.entries) {
      final octets = File(entree.key).readAsBytesSync();
      final donnees = ByteData.sublistView(octets);
      expect(donnees.getUint32(16), entree.value, reason: entree.key);
      expect(donnees.getUint32(20), entree.value, reason: entree.key);
    }

    final adaptive = File(
      'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    ).readAsStringSync();
    expect(adaptive, contains('@color/ic_launcher_background'));
    expect(adaptive, contains('@mipmap/ic_launcher_foreground'));
    expect(adaptive, contains('@mipmap/ic_launcher_monochrome'));
    expect(
      File('android/app/src/main/AndroidManifest.xml').readAsStringSync(),
      contains('android:roundIcon="@mipmap/ic_launcher_round"'),
    );
    final generateur = File('tools/make_launcher_icons.py').readAsStringSync();
    expect(generateur, contains('assets/cp_monogram.png'));
    expect(generateur, contains('0.92'));
    expect(generateur, contains('0.66'));
  });
}
