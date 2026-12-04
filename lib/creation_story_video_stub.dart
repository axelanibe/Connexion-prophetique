import 'dart:typed_data';

import 'package:video_player/video_player.dart';

/// Contrôleur de métadonnées vidéo pour le sélecteur web.
VideoPlayerController creerControleurVideoStory(
  Uint8List octets,
  String nom,
  String? chemin,
) {
  final extension = nom.split('.').last.toLowerCase();
  final mime = switch (extension) {
    'mov' => 'video/quicktime',
    'webm' => 'video/webm',
    _ => 'video/mp4',
  };
  return VideoPlayerController.networkUrl(
    Uri.dataFromBytes(octets, mimeType: mime),
  );
}
