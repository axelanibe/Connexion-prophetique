// Réglages d'appareil de la page Paramètres, 9 points, point 2,
// 28 nov. 2026. Trois interrupteurs gardés sur le téléphone
// seulement, dans SharedPreferences, jamais synchronisés au
// compte. Chaque changement agit tout de suite : le canal de
// notification est recréé avec le nouveau son et la nouvelle
// vibration, comme le canal des messages déjà en place.
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ReglagesAppareil extends ChangeNotifier {
  bool _sonNotifications = true;
  bool _vibration = true;
  bool _sonsApp = true;
  bool _charge = false;

  bool get sonNotifications => _sonNotifications;
  bool get vibration => _vibration;
  bool get sonsApp => _sonsApp;
  bool get charge => _charge;

  Future<void> load() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      _sonNotifications = prefs.getBool('son_notifications') ?? true;
      _vibration = prefs.getBool('vibration') ?? true;
      _sonsApp = prefs.getBool('sons_app') ?? true;
    } catch (_) {}
    _charge = true;
  }

  Future<void> setSonNotifications(bool valeur) async {
    if (_sonNotifications == valeur && _charge) return;
    _sonNotifications = valeur;
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('son_notifications', valeur);
    } catch (_) {}
  }

  Future<void> setVibration(bool valeur) async {
    if (_vibration == valeur && _charge) return;
    _vibration = valeur;
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('vibration', valeur);
    } catch (_) {}
  }

  Future<void> setSonsApp(bool valeur) async {
    if (_sonsApp == valeur && _charge) return;
    _sonsApp = valeur;
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('sons_app', valeur);
    } catch (_) {}
  }
}

/// Réglages d'appareil partagés par les écrans.
final reglagesAppareil = ReglagesAppareil();
