// Hôtes d'intégration du direct Média Chrétien, 11 déc. 2026.
// YouTube et module d'intégration Facebook officiel seulement.
bool integrationDirectAutorisee(String url) {
  final uri = Uri.tryParse(url.trim());
  if (uri == null || uri.scheme != 'https') return false;
  const hotes = {
    'www.youtube.com',
    'youtube.com',
    'www.youtube-nocookie.com',
    'www.facebook.com',
  };
  return hotes.contains(uri.host.toLowerCase());
}
