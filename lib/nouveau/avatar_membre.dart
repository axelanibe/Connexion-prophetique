// Photo et initiales du membre, tranche T1, 26 nov. 2026.
// La photo vient de la session, jamais codée en dur.
import 'package:flutter/material.dart';

import '../app_models.dart'
    show Member, memberPhotoProvider, photoDataUrlProvider;
import 'palette.dart';

/// Initiales, deux mots au plus : première lettre du premier
/// et du dernier mot, en capitales.
String initialesDe(String nom) {
  final mots = nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty).toList();
  if (mots.isEmpty) return '';
  if (mots.length == 1) return mots.first.characters.first.toUpperCase();
  return (mots.first.characters.first + mots.last.characters.first).toUpperCase();
}

/// Photo d'un membre en échange, ou ses initiales, 5 déc. 2026 :
/// la photo vient de GET /messagerie/membres-photos, en lot, mise
/// en cache côté service. Sans photo, les initiales blanches sur
/// bleu nuit, comme les tuiles de la Messagerie. Les initiales
/// peuvent être passées, pour garder le rendu existant, sinon
/// elles sont calculées depuis le nom.
class AvatarPhoto extends StatelessWidget {
  const AvatarPhoto(this.nom,
      {super.key, this.photoDataUrl, this.initiales, this.radius = 15});
  final String nom;
  final String? photoDataUrl;
  final String? initiales;
  final double radius;

  @override
  Widget build(BuildContext context) {
    final photo = photoDataUrlProvider(photoDataUrl);
    if (photo != null) {
      return CircleAvatar(radius: radius, backgroundImage: photo);
    }
    return CircleAvatar(
      radius: radius,
      backgroundColor: PaletteNouvelle.bleuNuit,
      child: Text(
        initiales ?? initialesDe(nom),
        style: const TextStyle(
          fontWeight: FontWeight.w800,
          color: Colors.white,
        ),
      ),
    );
  }
}

class AvatarMembre extends StatelessWidget {
  const AvatarMembre(this.membre, {super.key, this.radius = 15});
  final Member? membre;
  final double radius;

  @override
  Widget build(BuildContext context) {
    final m = membre;
    final photo = m == null ? null : memberPhotoProvider(m);
    if (photo != null) {
      return CircleAvatar(radius: radius, backgroundImage: photo);
    }
    return CircleAvatar(
      radius: radius,
      backgroundColor: PaletteNouvelle.or,
      child: m == null
          ? Icon(Icons.person, size: radius, color: PaletteNouvelle.bleuNuit)
          : Text(
              initialesDe(m.name),
              style: TextStyle(
                fontSize: radius * 0.8,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.bleuNuit,
              ),
            ),
    );
  }
}
