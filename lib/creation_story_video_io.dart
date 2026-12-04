import 'dart:io';
import 'dart:typed_data';

import 'package:video_player/video_player.dart';

/// Contrôleur de métadonnées vidéo pour Android et iOS.
VideoPlayerController creerControleurVideoStory(
  Uint8List octets,
  String nom,
  String? chemin,
) {
  if (chemin != null && chemin.isNotEmpty) {
    return VideoPlayerController.file(File(chemin));
  }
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
