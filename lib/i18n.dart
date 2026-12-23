// Traduction de l'interface, 27 oct. 2026 : quand on bascule en
// anglais, toute l'application bascule, pas seulement les versets.
// Les textes bibliques restent Louis Segond en français et King James
// en anglais, via BibleService, et ne passent jamais par tr(). Les noms
// propres, matricules, montants FCFA et noms d'établissements ne sont
// pas traduits. currentLang est synchronisé par AppState.setLang.
import 'package:flutter/foundation.dart';

String currentLang = 'fr';

/// Notifie le changement de langue, pour reconstruire
/// l'application sans redémarrage. Point 2, 28 nov. 2026.
final ValueNotifier<String> langueNotifier = ValueNotifier('fr');

void setCurrentLang(String v) {
  if (v == 'fr' || v == 'en') {
    currentLang = v;
    langueNotifier.value = v;
  }
}

bool get isEn => currentLang == 'en';
String tr(String frText) {
  if (!isEn) return frText;
  return _en[frText] ?? frText;
}

const Map<String, String> _en = {
  'Zone rafraîchie': 'Area refreshed',
  'Retour accueil membre': 'Back to member home',
  // Accueil désengorgé, 18 déc. 2026.
  'Bonjour': 'Good morning',
  'Bon après-midi': 'Good afternoon',
  'Bonsoir': 'Good evening',
  'Bonne nuit': 'Good night',
  'Mot du moment, toucher pour le suivant':
      'Word of the moment, tap for the next one',
  'Tu es un don de Dieu': 'You are a gift from God',
  'Tu es aimé de Dieu': 'You are loved by God',
  'Dieu a un plan pour ta vie': 'God has a plan for your life',
  'Tu as du prix aux yeux de Dieu': 'You are precious in God’s eyes',
  'Dieu marche avec toi': 'God walks with you',
  'Tu n’es jamais seul, Dieu est là': 'You are never alone, God is here',
  'Ta vie a un sens': 'Your life has meaning',
  'Dieu te relève chaque jour': 'God lifts you up every day',
  'Tu es une bénédiction pour les autres': 'You are a blessing to others',
  'La grâce de Dieu t’accompagne': 'God’s grace is with you',
  'Dieu entend ta prière': 'God hears your prayer',
  'Avance avec confiance, Dieu te guide':
      'Move forward with confidence, God guides you',
  'Partager sur WhatsApp': 'Share on WhatsApp',
  'WhatsApp indisponible sur cet appareil.':
      'WhatsApp is not available on this device.',
  // Connexion, mots valorisants, 18 déc. 2026.
  // Salutations horaires déjà traduites ci-dessus.
  'Tu es un don de Dieu.': 'You are a gift from God.',
  'Tu es aimé de Dieu.': 'You are loved by God.',
  'Ta vie a du prix pour Dieu.': 'Your life is precious to God.',
  'Dieu prend soin de toi.': 'God takes care of you.',
  'Tu comptes beaucoup pour Dieu.': 'You matter greatly to God.',
  'Dieu marche avec toi.': 'God walks with you.',
  'Dieu te voit et te connaît.': 'God sees you and knows you.',
  'Dieu est avec toi.': 'God is with you.',
  'Ton histoire compte pour Dieu.': 'Your story matters to God.',
  'Dieu bénit tes pas.': 'God blesses your steps.',
  'Tu es une bénédiction.': 'You are a blessing.',
  'Dieu renouvelle tes forces.': 'God renews your strength.',
  'Toucher pour un autre mot': 'Tap for another word',
  // Désengorgement Plus et Connexion, 18 déc. 2026.
  'Contenus': 'Content',
  'Démarche': 'Request',
  'Accessibilité et réglages du compte': 'Accessibility and account settings',
  'Prière et témoignages': 'Prayer and testimonies',
  'Membres et cellules': 'Members and cells',
  'Témoignages validés': 'Approved testimonies',
  'Témoignages approuvés par le Bureau': 'Testimonies approved by the Board',
  'Découvrir des membres': 'Discover members',
  'Membres de la structure': 'Members of the organisation',
  'Cellules et établissements': 'Cells and branches',
  'Nos cellules, nos établissements': 'Our cells, our branches',
  'Prier ensemble': 'Pray together',
  'Prière, membres, cellules et accompagnement':
      'Prayer, members, cells and support',
  // Refonte smart finale, 17 déc. 2026.
  'Accessibilité': 'Accessibility',
  'Espace admin': 'Admin space',
  'Espace membre': 'Member space',
  'Plus, admin': 'More, admin',
  'Tableau': 'Dashboard',
  'Assistant': 'Assistant',
  'Reprendre la Bible': 'Resume the Bible',
  'verset': 'verse',
  'Shalom': 'Shalom',
  'Rechercher un verset, un membre, un événement':
      'Search a verse, a member, an event',
  'Rechercher dans l’aide': 'Search help',
  'Contraste renforcé': 'Enhanced contrast',
  'Grandes touches': 'Large touch targets',
  'Mouvement réduit': 'Reduced motion',
  'Profil public': 'Public profile',
  'Mentions': 'Mentions',
  'Vue actuelle': 'Current view',
  'Chiffres indisponibles': 'Figures unavailable',
  'Réessayer quand le réseau revient': 'Try again when the network returns',
  'En ligne, contenus à jour': 'Online, content up to date',
  'Mode hors ligne, contenus gardés sur l’appareil':
      'Offline mode, content kept on this device',
  'Bible, prière, carte et camp disponibles':
      'Bible, prayer, card and camp available',
  'Lire et toucher plus facilement, réglages immédiats':
      'Read and tap more easily, instant settings',
  'Refonte smart, identité propre, fonctions gardées':
      'Smart redesign, own identity, features kept',
  'Tableau, membres, finances, scan': 'Dashboard, members, finances, scan',
  'Accueil, Bible, camps, ma carte': 'Home, Bible, camps, my card',
  'Membres et Bureau': 'Members and Board',
  'Actions requises et chiffres du moment':
      'Required actions and current figures',
  'Membres, présences, cotisations par période':
      'Members, attendance, dues by period',
  'Bureau, membres, établissements, liaison':
      'Board, members, branches, liaison',
  'Présences, scan des cartes': 'Attendance, card scanning',
  'Inscriptions, programme, badges': 'Registrations, programme, badges',
  'Refonte smart et fonctions ajoutées': 'Smart redesign and added features',
  'Bible, prière, carte et camp sans réseau':
      'Bible, prayer, card and camp without network',
  'Gros textes, contraste, grandes touches':
      'Large text, contrast, large touch targets',
  // Refonte smart, 17 déc. 2026.
  'Maintenant': 'Now',
  'À terminer': 'To finish',
  'Vie spirituelle': 'Spiritual life',
  'Aide et réglages': 'Help and settings',
  'Accueil et validation': 'Welcome and validation',
  // Carte modèle Apple, 14 déc. 2026.
  'Carte numérique active': 'Digital card active',
  'Carte numérique gratuite et active': 'Free and active digital card',
  'Votre QR est disponible immédiatement.':
      'Your QR code is available immediately.',
  'Carte physique': 'Physical card',
  'Cartes physiques': 'Physical cards',
  'Optionnelle': 'Optional',
  'Prête': 'Ready',
  'Retirée': 'Picked up',
  'Votre carte physique est prête à retirer au siège.':
      'Your physical card is ready for pickup at headquarters.',
  'Votre carte physique a été retirée au siège.':
      'Your physical card was picked up at headquarters.',
  'Demande reçue. Paiement en attente de validation par la structure.':
      'Request received. Payment awaiting organisation validation.',
  'Demande reçue. La structure prépare votre carte pour le retrait au siège.':
      'Request received. The organisation is preparing your card for pickup at headquarters.',
  'Paiement confirmé. Demandez le retrait de votre carte physique au siège.':
      'Payment confirmed. Request pickup of your physical card at headquarters.',
  'Paiement en attente de validation par la structure.':
      'Payment awaiting organisation validation.',
  'Carte physique optionnelle, retrait au siège : 1 000 FCFA.':
      'Optional physical card, pickup at headquarters: 1,000 FCFA.',
  'Carte physique optionnelle, demande de retrait au siège.':
      'Optional physical card, pickup request at headquarters.',
  'Demander ma carte physique': 'Request my physical card',
  'Demander le retrait au siège': 'Request pickup at headquarters',
  'Payer la carte physique • 1 000 FCFA':
      'Pay for the physical card • 1,000 FCFA',
  'Demande de carte physique reçue. Retrait au siège.':
      'Physical card request received. Pickup at headquarters.',
  'Carte physique optionnelle, retrait au siège.':
      'Optional physical card, pickup at headquarters.',
  'Retrait au siège': 'Pickup at headquarters',
  'Aucune demande de carte physique.': 'No physical card request.',
  'Marquer prête': 'Mark ready',
  'Marquer retirée': 'Mark picked up',
  'Paiement à valider': 'Payment to validate',
  'Règlement à valider au siège': 'Settlement to validate at headquarters',
  'Valider au siège • 1 000 FCFA': 'Validate at headquarters • 1,000 FCFA',
  'Carte physique prête.': 'Physical card ready.',
  'Ta carte numérique et ton QR sont gratuits et actifs immédiatement.':
      'Your digital card and QR code are free and active immediately.',
  'Encaisser la carte physique · 1 000 FCFA':
      'Collect the physical card · 1,000 FCFA',
  'Carte physique enregistrée, 1 000 FCFA, en attente de validation.':
      'Physical card recorded, 1,000 FCFA, awaiting validation.',
  'Carte physique retirée.': 'Physical card picked up.',
  'Carte expirée. Contactez la structure. Aucun blocage pour cotisation impayée.':
      'Card expired. Contact the organisation. No block for unpaid dues.',
  'Ta carte numérique et ton QR sont gratuits et actifs immédiatement. La carte physique est optionnelle, avec demande de retrait au siège.':
      'Your digital card and QR code are free and active immediately. The physical card is optional, with a pickup request at headquarters.',
  'Ta carte numérique est active. Ton QR est disponible immédiatement.':
      'Your digital card is active. Your QR code is available immediately.',
  'Ta carte numérique est active. Ta demande de carte physique est en attente.':
      'Your digital card is active. Your physical card request is pending.',
  // Carte 50, 6 nov. 2026 : groupes de la barre latérale ordinateur.
  'Piloter': 'Steer',
  // Carte 130, 16 nov. 2026 : groupes du tiroir latéral.
  'Mon espace': 'My space',
  'La structure': 'The structure',
  'Outils': 'Tools',
  // Tiroir intelligent, 17 nov. 2026 : section « Pour vous ».
  'Pour vous': 'For you',
  // Recherche du tiroir et de l'indicatif, 22 nov. 2026.
  'Rechercher un espace…': 'Search a space…',
  'Aucun espace trouvé pour cette recherche.':
      'No space found for this search.',
  'Rechercher un pays ou un indicatif': 'Search a country or dial code',
  'Aucun pays trouvé.': 'No country found.',
  'Masquer l’espace structure': 'Hide the organisation space',
  // Réorganisation du tiroir, 19 nov. 2026.
  'Paramètres': 'Settings',
  'Sécurité': 'Security',
  'Signalements': 'Reports',
  'Signalements à traiter, pour la structure.':
      'Reports to review, for the structure.',
  'Taille du texte et langue.': 'Text size and language.',
  // Aide de la structure, 21 nov. 2026, carte 4 : remplace
  // « Signaler un problème » et « Signalements ».
  'Aide de la structure': 'Help from the structure',
  'Un problème ou un abus, la structure vous répond.':
      'A problem or abuse, the structure answers you.',
  'Un problème ou un abus, écrivez à la structure. Elle vous répond dans ce fil.':
      'A problem or abuse, write to the structure. It answers you in this thread.',
  'Demandes des membres, par statut. Ouvrez un fil pour répondre et changer son statut.':
      'Member requests, by status. Open a thread to answer and change its status.',
  'Nouvelle demande': 'New request',
  'Nouvelle demande d’aide': 'New help request',
  'Un problème ou un abus, la structure vous répond dans ce fil.':
      'A problem or abuse, the structure answers you in this thread.',
  'Votre message': 'Your message',
  'Décrivez ce qui s’est passé.': 'Describe what happened.',
  'Écris ton message avant d’envoyer.': 'Write your message before sending.',
  'Vous n’avez envoyé aucune demande d’aide.':
      'You have not sent any help request.',
  'Aucune demande d’aide pour le moment.': 'No help request for now.',
  'Vos demandes sont indisponibles pour l’instant. Vérifiez votre connexion, puis réessayez.':
      'Your requests are unavailable for now. Check your connection, then try again.',
  'Cette demande est résolue. Rouvre-la pour écrire de nouveau.':
      'This request is resolved. Reopen it to write again.',
  'Rouvrir ma demande': 'Reopen my request',
  'Demande rouverte.': 'Request reopened.',
  'Réouverture impossible. Réessayez.': 'Could not reopen. Try again.',
  'Statut de la demande': 'Request status',
  'Changement de statut impossible. Réessayez.':
      'Could not change the status. Try again.',
  // Cartes du Profil, 19 nov. 2026.
  'Démarche administrative': 'Administrative step',
  'Absences, autorisations et requêtes':
      'Absences, authorisations and requests',
  'Document': 'Document',
  'Attestations et certificats': 'Certificates and attestations',
  'Mon journal': 'My journal',
  'Activités et historique': 'Activities and history',
  'Engagement': 'Commitment',
  'Fonctions et responsabilités': 'Roles and responsibilities',
  // Pied de page de la Librairie, 19 nov. 2026.
  'Contact email': 'Email contact',
  // Stories de 24 heures, 17 nov. 2026.
  'Story': 'Story',
  'Photo': 'Photo',
  'Story publiée.': 'Story posted.',
  'Story supprimée.': 'Story deleted.',
  'Supprimer cette story ?': 'Delete this story?',
  'La story disparaîtra pour tous les membres.':
      'The story will disappear for all members.',
  'Impossible de publier la story.': 'Could not post the story.',
  'Impossible de supprimer la story.': 'Could not delete the story.',
  // Création de story directe, 17 nov. 2026. « Texte » existe
  // déjà plus bas dans la table, pas de doublon.
  'Créer une story': 'Create a story',
  'Choisir dans la galerie': 'Choose from the gallery',
  'Écris ta story': 'Write your story',
  'Publier la story': 'Post the story',
  'Aucune photo ou vidéo.': 'No photos or videos.',
  'Autorise l’accès aux photos pour afficher ta galerie.':
      'Allow photo access to show your gallery.',
  'Écris un texte avant de publier.': 'Write some text before posting.',
  'Trop lourd pour une story.': 'Too heavy for a story.',
  // Story et méditation, révision 2, 5 déc. 2026 : verset
  // automatique, partage en story, couleurs et polices.
  'Référence introuvable dans la Bible': 'Reference not found in the Bible',
  'Partager en story': 'Share as story',
  'Verset :': 'Verse:',
  '+ Verset': '+ Verse',
  'Couleur exacte': 'Exact color',
  'Lisible': 'Readable',
  'Contraste': 'Contrast',
  'Peu lisible': 'Hard to read',
  'choisis une harmonie': 'choose a harmony',
  'Manuscrit': 'Handwritten',
  'Aube': 'Dawn',
  'Forêt': 'Forest',
  'Océan': 'Ocean',
  'Noter': 'Note',
  'Couleur': 'Color',
  'Police': 'Font',
  'Rouge': 'Red',
  'Vert': 'Green',
  'Bleu': 'Blue',
  'Harmonies': 'Harmonies',
  // Connexion automatique, 17 nov. 2026 : champ unique intelligent.
  'E-mail ou numéro': 'Email or phone number',
  'Saisis un numéro valide.': 'Enter a valid phone number.',
  // Connexion à champ unique, 17 nov. 2026 : texte d'aide neutre
  // et messages de vérification avant l'envoi.
  'Saisissez votre e-mail ou votre numéro.': 'Type your email or your number.',
  'Vérifiez l’e-mail saisi.': 'Check the email you typed.',
  'Vérifiez le numéro saisi.': 'Check the number you typed.',
  // Visite guidée, maquette validée le 10 déc. 2026 : une seule
  // fois, à la première ouverture, aucune relance manuelle.
  'Visite guidée': 'Guided tour',
  'Passer la visite': 'Skip the tour',
  'Ne plus afficher': 'Do not show again',
  'Découvrez CONNEXION PROPHÉTIQUE en quelques étapes.':
      'Discover CONNEXION PROPHÉTIQUE in a few steps.',
  'Prie avec les membres, jour et nuit. Les sujets privés restent par e-mail.':
      'Pray with the members, day and night. Private requests stay by e-mail.',
  'Pose ta question, l’assistant te répond et te guide dans l’application.':
      'Ask your question, the assistant answers and guides you in the app.',
  'Tout commence ici : ta méditation du jour et tes actualités.':
      'It all starts here: your meditation of the day and your news.',
  'Lis, écoute et partage le verset du jour.':
      'Read, listen to and share the verse of the day.',
  'Lis en texte continu, cherche un passage, mets-le en favori.':
      'Read in continuous text, look up a passage, save it as a favourite.',
  'Un mot touché': 'A word tapped',
  'Touche un mot : son sens s’affiche, Strong ou Littré.':
      'Tap a word: its meaning appears, Strong or Littré.',
  'Écoute un enseignement, achète un livre.':
      'Listen to a teaching, buy a book.',
  'Établissements, camps et présences, tout est ici.':
      'Schools, camps and attendance, everything is here.',
  'Inscris-toi : ton pass se crée quand le total est payé.':
      'Register: your pass is created once the total is paid.',
  'Ta carte, ton matricule et ton QR, rien d’autre.':
      'Your card, your number and your QR, nothing else.',
  'Ton profil, ton journal et tes réglages sont ici.':
      'Your profile, your journal and your settings are here.',
  'Rêves, projets et messages, privés, sur ton appareil.':
      'Dreams, projects and messages, private, on your device.',
  'Choisis 1, 5, 10 ou 15 minutes : la cloche sonne au départ.':
      'Choose 1, 5, 10 or 15 minutes: the bell rings at the start.',
  'Donne par Wave. Ton sujet de prière part par e-mail seulement.':
      'Give by Wave. Your prayer request goes by e-mail only.',
  'Fonctions cachées': 'Hidden features',
  'Les trois points modifient sur place. La loupe cherche, les filtres sont en déroulant.':
      'The three dots edit in place. The magnifier searches, the filters are dropdowns.',
  'Paiements à valider, chiffres et scanner, pour la structure.':
      'Payments to validate, figures and scanner, for the structure.',
  'Terminer': 'Finish',
  'Étape': 'Step',
  'Gérer': 'Manage',
  'Animer': 'Animate',
  'À valider': 'To validate',
  // Carte 110, 8 nov. 2026 : certificats d'adhésion en PDF.
  'Adhésion': 'Membership',
  'Validée': 'Validated',
  'Suspendue': 'Suspended',
  'En attente de validation': 'Awaiting validation',
  'Valider l’adhésion': 'Validate membership',
  'Valider l’adhésion ?': 'Validate membership?',
  'Le certificat PDF sera créé et envoyé par e-mail au membre.':
      'The PDF certificate will be created and emailed to the member.',
  'Adhésion validée. Certificat émis.':
      'Membership validated. Certificate issued.',
  'Suspendre l’adhésion ?': 'Suspend membership?',
  'Motif (obligatoire)': 'Reason (required)',
  'Suspendre': 'Suspend',
  'Adhésion suspendue. Certificat révoqué.':
      'Membership suspended. Certificate revoked.',
  'Indiquez un motif d’au moins 3 caractères.':
      'Enter a reason of at least 3 characters.',
  'Action impossible. Vérifiez votre connexion.':
      'Action failed. Check your connection.',
  'Télécharger mon certificat d’adhésion': 'Download my membership certificate',
  'Certificat téléchargé.': 'Certificate downloaded.',
  'Impossible de télécharger le certificat.':
      'Unable to download the certificate.',
  'Finance': 'Finance',
  'Comptabilité, validation, chiffres, scanner':
      'Accounting, validation, figures, scanner',
  'Enseignement, actualité, annonce.': 'Teaching, news, announcement.',
  'Enseignement, actualité, annonce': 'Teaching, news, announcement',
  'Enseignement, musique ou podcast': 'Teaching, music or podcast',
  'Un seul geste pour publier, choisissez le type.':
      'One gesture to publish, choose the type.',
  'Voir les publications': 'See the publications',
  'Annonce': 'Announcement',
  'Importer ou ajouter un membre': 'Import or add a member',
  'Ajouter un membre': 'Add a member',
  'Ajouter ce membre': 'Add this member',
  'Listes d’attente': 'Waiting lists',
  'Un membre': 'One member',
  'Fichier CSV': 'CSV file',
  'Filtrer les actualités par établissement': 'Filter news by establishment',
  'Sur le terrain': 'On the ground',
  'Mes enfants': 'My children',
  // Carte 126 tranche 6, 11 nov. 2026 : rubrique Mes responsabilités.
  'Mes responsabilités': 'My responsibilities',
  'Vos nominations, fonctions et accès, par activité ou pour toute la structure.':
      'Your nominations, roles and access, per activity or for the whole organisation.',
  'Vos nominations, fonctions et accès, par activité ou pour toute la structure. Une nomination expirée ou révoquée n’ouvre plus aucun accès.':
      'Your nominations, roles and access, per activity or for the whole organisation. An expired or revoked nomination no longer opens any access.',
  // Nominations et bureaux, 21 nov. 2026 : portée établissement
  // dans Mes responsabilités, page Nominations, déplacement de
  // bureau, section Responsables.
  'Vos nominations, fonctions et accès, par activité, par établissement ou pour toute la structure. Une nomination expirée ou révoquée n’ouvre plus aucun accès.':
      'Your nominations, roles and access, per activity, per establishment or for the whole organisation. An expired or revoked nomination no longer opens any access.',
  'Nominations': 'Nominations',
  'Nommer une fonction pour la structure, un établissement ou une activité.':
      'Name a role for the whole organisation, an establishment or an activity.',
  'Toutes les portées': 'All scopes',
  'Toutes les activités': 'All activities',
  'Actives seulement': 'Active only',
  'Aucune nomination pour ces filtres.': 'No nomination for these filters.',
  'Établissement du membre': "Member's establishment",
  'Modifier la nomination': 'Edit the nomination',
  'Sans fin': 'No end',
  'Choisis une fonction.': 'Choose a role.',
  'Nomination modifiée.': 'Nomination updated.',
  'Nommer un responsable': 'Name a person in charge',
  'Membre, nom ou matricule': 'Member, name or number',
  'Portée': 'Scope',
  'Choisis un membre.': 'Choose a member.',
  'Choisis un établissement.': 'Choose an establishment.',
  'Choisis une activité.': 'Choose an activity.',
  'Nomination créée.': 'Nomination created.',
  'Nomination révoquée.': 'Nomination revoked.',
  'Révoquer cette nomination ?': 'Revoke this nomination?',
  'responsable': 'person in charge',
  'seront déplacés depuis': 'will be moved from',
  'Seules les lignes du Bureau bougent, les comptes membres ne suivent pas.':
      'Only the Bureau rows move, member accounts do not follow.',
  'Destination': 'Destination',
  'Choisis une destination différente.': 'Choose a different destination.',
  'Déplacer': 'Move',
  'Bureau déplacé.': 'Bureau moved.',
  'Nommé': 'Named',
  'Responsables': 'People in charge',
  'Ajouter un responsable': 'Add a person in charge',
  'Aucun responsable pour cet établissement.':
      'No person in charge for this establishment.',
  'Votre entrée au Bureau suit votre établissement.':
      'Your Bureau entry follows your establishment.',
  'Nominations pour l’établissement actuel':
      'Nominations for the current establishment',
  'Aucune nomination d’établissement active.':
      'No active establishment nomination.',
  'Suivre': 'Follow',
  'Rester': 'Stay',
  'Choisis ce que devient chaque nomination.':
      'Choose what happens to each nomination.',
  'Responsable déplacé, mais une nomination n’a pas pu être mise à jour.':
      'Person in charge moved, but a nomination could not be updated.',
  'Déplacer ce bureau': 'Move this bureau',
  'Déplacer ce bureau ?': 'Move this bureau?',
  'Révoquée': 'Revoked',
  'Expirée': 'Expired',
  'Aucune responsabilité pour le moment. Une nomination apparaît ici quand la structure vous confie une fonction.':
      'No responsibility yet. A nomination appears here when the organisation entrusts you with a role.',
  'Active': 'Active',
  'active': 'active',
  'actives': 'active',
  'à venir': 'upcoming',
  'Sans dates': 'No dates',
  'Depuis le': 'Since',
  'Jusqu’au': 'Until',
  'Modules accessibles': 'Accessible modules',
  'Lire les activités': 'Read activities',
  'Gérer les inscriptions': 'Manage registrations',
  'Lire les finances': 'Read finances',
  'Valider un paiement': 'Validate a payment',
  'Lire le suivi éducatif': 'Read educational follow-up',
  'Écrire le suivi éducatif': 'Write educational follow-up',
  'Lire les rapports': 'Read reports',
  'Enregistrer des membres': 'Register members',
  // Carte 129, 11 nov. 2026 : fonction et établissement
  // modifiables dans Modifier mes infos, côté membre.
  'Fonction gardée sur cet appareil seulement : envoi au serveur impossible, elle ne suivra pas après déconnexion.':
      'Role kept on this device only: sending to the server failed, it will not follow after sign-out.',
  'Établissement gardé sur cet appareil seulement : envoi au serveur impossible, il ne suivra pas après déconnexion.':
      'Establishment kept on this device only: sending to the server failed, it will not follow after sign-out.',
  'La structure elle-même est un établissement, le bureau national, pour les responsables qui y travaillent.':
      'The organisation itself is an establishment, the national office, for the supervisors who work there.',
  // Carte 124, 10 nov. 2026 : libellés des catégories de
  // notification de l'Espace parent.
  'Présence de mon enfant': 'My child’s attendance',
  'Moyennes publiées': 'Averages published',
  'Moyennes de mon enfant': 'My child’s averages',
  'Présence de vos enfants aux activités et leurs moyennes.':
      'Your children’s attendance at activities and their averages.',
  'Présence de vos enfants aux activités et leurs moyennes. Un enfant n’apparaît ici que lorsque le lien est validé par un responsable.':
      'Your children’s attendance at activities and their averages. A child only appears here once the link has been approved by a supervisor.',
  'Lier un enfant': 'Link a child',
  // Carte 128, 11 nov. 2026 : recherche par nom ou par matricule.
  'Saisissez son nom ou le matricule de sa carte de membre, vérifiez, puis envoyez la demande.':
      'Enter their name or the number on their member card, check, then send the request.',
  'Nom ou matricule': 'Name or card number',
  'Demander à lier': 'Request link',
  'Saisissez le nom ou le matricule de votre enfant.':
      'Enter your child’s name or card number.',
  'Aucun enfant trouvé pour cette recherche.':
      'No child found for this search.',
  'Plusieurs enfants portent ce nom. Choisissez le vôtre.':
      'Several children share this name. Choose yours.',
  'Demande envoyée. Un responsable doit la valider.':
      'Request sent. A supervisor must approve it.',
  'Retirer ce lien ?': 'Remove this link?',
  'Vous ne verrez plus la présence ni les moyennes de cet enfant.':
      'You will no longer see this child’s attendance or averages.',
  'Lien retiré.': 'Link removed.',
  'Mes liens': 'My links',
  'Retirer ce lien': 'Remove this link',
  'Aucun enfant lié pour le moment. Liez un enfant ci-dessus, puis attendez la validation d’un responsable.':
      'No child linked yet. Link a child above, then wait for a supervisor to approve it.',
  'Dernières activités': 'Recent activities',
  'Aucune activité récente.': 'No recent activity.',
  'Aucune application d’authentification trouvée.':
      'No authenticator app found.',
  'Moyennes': 'Averages',
  'Liens parent-enfant': 'Parent-child links',
  'Un parent ne voit son enfant que lorsque le lien est validé ici. Vérifiez les deux noms avant de valider.':
      'A parent only sees their child once the link is approved here. Check both names before approving.',
  'Aucun lien parent-enfant pour le moment.': 'No parent-child links yet.',
  'Parent': 'Parent',
  'Enfant': 'Child',
  'Refuser': 'Decline',
  'Lien validé.': 'Link approved.',
  'Lien refusé.': 'Link declined.',
  'Valider qu’un parent voit son enfant : présence et moyennes.':
      'Approve a parent seeing their child: attendance and averages.',
  'Clôturer l’activité': 'Close the activity',
  'Clôturer l’activité ?': 'Close the activity?',
  'Les parents des enfants seront notifiés : présent ou absent. On ne peut clôturer qu’une fois.':
      'Parents of the children will be notified: present or absent. An activity can only be closed once.',
  'Clôturer': 'Close',
  'Activité clôturée, parents notifiés.': 'Activity closed, parents notified.',
  'Les affiches de campagne et les actions menées avec les jeunes.':
      'Campaign posters and actions carried out with young people.',
  'Campagne Jésus pour l’École Ivoirienne':
      'Jesus for the Ivorian School campaign',
  'Distribution et sensibilisation': 'Distribution and awareness',
  'Affiche de campagne : dire non à la drogue, à l’alcool et au tabac.':
      'Campaign poster: saying no to drugs, alcohol and tobacco.',
  'Affiche de campagne : les seringues et les comprimés, stop la drogue.':
      'Campaign poster: syringes and pills, stop drugs.',
  'Affiche de campagne : prévention des grossesses en milieu scolaire.':
      'Campaign poster: preventing pregnancies in schools.',
  'Distribution de repas dans la cour, avec les jeunes.':
      'Meal distribution in the courtyard, with young people.',
  'File d’attente pour la distribution de repas.':
      'Queue for the meal distribution.',
  'Sensibilisation au micro, devant les jeunes, affiche de campagne en arrière-plan.':
      'Awareness talk into a microphone, in front of young people, campaign poster in the background.',
  'Moments de prière et de louange': 'Moments of prayer and praise',
  'Prière, les mains jointes.': 'Prayer, hands joined.',
  'L’assemblée, les mains levées.': 'The congregation, hands raised.',
  'Moment de prière, la main sur la tête.':
      'Moment of prayer, hand on the head.',
  'Louange et prière sur scène.': 'Praise and prayer on stage.',
  'L’application arrive sur votre téléphone': 'The app is coming to your phone',
  'Secrétariat': 'Secretariat',
  'tuile': 'tile',
  'tuiles': 'tiles',
  'Écoles partenaires': 'Partner schools',
  'La publication sur les boutiques est en préparation.':
      'Publication on the stores is being prepared.',
  'membres': 'members',
  'camps et formations': 'camps and trainings',
  'établissements partenaires': 'partner institutions',
  'modules dans l’application': 'modules in the app',
  'traductions de la Bible': 'Bible translations',
  'personnages au quiz': 'quiz characters',
  'Publier une annonce': 'Publish an announcement',
  'Quel type d’annonce ?': 'What type of announcement?',
  'Vidéo': 'Video',
  'Lien': 'Link',
  'Nouvelle annonce par lien': 'New link announcement',
  'Lien externe': 'External link',
  'Cartes vidéo et liens': 'Video and link cards',
  'Annonce par lien publiée, visible sur l’accueil des membres.':
      'Link announcement published, visible on the members’ home.',
  'Audio, vidéo ou lien pour les membres : une seule publication, cartes sur l’accueil.':
      'Audio, video or link for members: a single publication, cards on the home.',
  'Modifier sur place': 'Edit in place',
  'Acheter ce livre': 'Buy this book',
  'Retirer du catalogue': 'Remove from catalogue',
  'Actions': 'Actions',
  'Remplacer le fichier (PDF, EPUB)': 'Replace the file (PDF, EPUB)',
  'Fichier PDF ou EPUB, 50 Mo max côté serveur. Sans nouveau fichier, le fichier actuel reste en place.':
      'PDF or EPUB file, 50 MB max on the server. Without a new file, the current file stays in place.',
  'Finances': 'Finances',
  // Carte 82, 7 nov. 2026 : ancien nom Info Emploi ou formation.
  'Tremplin professionnel': 'Professional springboard',
  // Reorganisation Plus et Espace structure, 2 nov. 2026.
  'Gestion et suivi': 'Management and follow-up',
  "Vue d'ensemble": 'Overview',
  'Tableau de bord ordinateur': 'Desktop dashboard',
  'Listes de présence par activité': 'Attendance lists by activity',
  'Toutes les présences': 'All attendance records',
  'Ajouter une activité ou modifier une activité déjà créée.':
      'Add an activity or edit an activity already created.',
  // Carte 78, 7 nov. 2026 : entree retiree avec la carte
  // d'information Gestion des administrateurs, sans remplacement.
  'La modification d’une activité est locale seulement : le serveur n’a pas de route de modification d’activité, une nouvelle publication est tentée seulement si l’activité n’a jamais été publiée.':
      'Editing an activity is local only: the server has no activity edit route, a new publication is attempted only if the activity has never been published.',
  'Camps et présences': 'Camps and attendance',
  'Contenus et structure': 'Content and structure',
  'Outils pour ordinateur': 'Desktop tools',
  'Suivi': 'Follow-up',
  'Demande envoyée': 'Request sent',
  'Objectif de don': 'Donation goal',
  'Collecté': 'Collected',
  'Restant': 'Remaining',
  'Cible': 'Goal',
  'Objectif dépassé': 'Goal exceeded',
  'Libellé de l’objectif': 'Goal label',
  'Montant cible (FCFA)': 'Target amount (FCFA)',
  'Enregistrer l’objectif': 'Save the goal',
  'Désactiver l’objectif': 'Deactivate the goal',
  'Objectif enregistré.': 'Goal saved.',
  'Objectif désactivé.': 'Goal deactivated.',
  'Désactiver cet objectif ?': 'Deactivate this goal?',
  'La jauge disparaîtra de la page Don. Les dons déjà reçus ne sont pas effacés.':
      'The gauge will disappear from the Donation page. Donations already received are not deleted.',
  'Aucun objectif de don actif.': 'No active donation goal.',
  'Le montant cible doit être supérieur à zéro.':
      'The target amount must be greater than zero.',
  'Libellé et montant cible de la jauge affichée sur la page Don.':
      'Label and target amount of the gauge shown on the Donation page.',
  'Impossible de charger l’objectif.': 'Unable to load the goal.',
  'Fiche santé': 'Health form',
  'Allergies': 'Allergies',
  'Traitement médical en cours': 'Current medical treatment',
  'Problème de santé ou handicap à signaler':
      'Health issue or disability to report',
  'Contact d’urgence (nom et téléphone)': 'Emergency contact (name and phone)',
  'Remarque libre': 'Free note',
  'Enregistrer ma fiche santé': 'Save my health form',
  'Fiche santé enregistrée.': 'Health form saved.',
  'Supprimer ma fiche santé': 'Delete my health form',
  'Supprimer cette fiche santé ?': 'Delete this health form?',
  'Cette fiche sera définitivement supprimée.':
      'This form will be permanently deleted.',
  'Fiche santé supprimée.': 'Health form deleted.',
  'La fiche est figée, le camp est terminé. Vous pouvez encore la consulter et la supprimer.':
      'This form is locked, the camp is over. You can still read it and delete it.',
  'Aucune fiche pour le moment. Remplissez les champs puis enregistrez.':
      'No form yet. Fill in the fields, then save.',
  'Impossible de charger la fiche santé.': 'Unable to load the health form.',
  'Fiches santé': 'Health forms',
  'Fiches santé des inscrits, par camp. Lecture journalisée.':
      'Registered members’ health forms, by camp. Reads are logged.',
  'Aucune fiche santé pour ce camp.': 'No health form for this camp.',
  'Remplie le': 'Filled on',
  'La lecture d’une fiche par un administrateur est journalisée.':
      'An administrator reading a form is logged.',
  'Compléter ma fiche santé': 'Complete my health form',
  'Fiche de présence sur place': 'On-site attendance form',
  'Fiches de présence sur place': 'On-site attendance forms',
  'Sur place': 'On site',
  'Contact (téléphone ou e-mail, facultatif)':
      'Contact (phone or email, optional)',
  'Contact de la personne': 'Person’s contact',
  'Renseignez le nom de la personne, puis les champs santé.':
      'Enter the person’s name, then the health fields.',
  'Aucun compte n’est créé pour cette personne, aucun pass n’est donné.':
      'No account is created for this person, and no pass is given.',
  'Le nom complet est requis.': 'Full name is required.',
  'Enregistrer la fiche de présence': 'Save the attendance form',
  'Fiche de présence enregistrée.': 'Attendance form saved.',
  'Supprimer cette fiche de présence ?': 'Delete this attendance form?',
  'Fiche de présence supprimée.': 'Attendance form deleted.',
  'Impossible de charger la fiche de présence.':
      'Unable to load the attendance form.',
  'Impossible d’enregistrer la fiche de présence.':
      'Unable to save the attendance form.',
  'Supprimer cette fiche': 'Delete this form',
  'Ma carte': 'My card',
  'Accueil': 'Home',
  'Bible': 'Bible',
  'Carte': 'Card',
  'Structure': 'Structure',
  'Ma vie spirituelle': 'My spiritual life',
  'Explorer': 'Explore',
  'Découvrir': 'Discover',
  'Cartes vidéo': 'Video cards',
  'Corriger': 'Correct',
  'Corriger les informations': 'Correct the information',
  'Informations corrigées.': 'Information corrected.',
  'Historique des transactions': 'Transaction history',
  'Cotisations, dons, carte et achats, avec le détail de chaque opération.':
      'Contributions, donations, card and purchases, with the detail of each transaction.',
  'Toutes les opérations de votre périmètre, filtrables, avec totaux et export.':
      'All transactions in your scope, filterable, with totals and export.',
  'Chiffres': 'Figures',
  'Total encaissé, résumé du jour et comparaison des derniers jours, par type et par établissement.':
      'Total takings, today’s summary and comparison over recent days, by type and by establishment.',
  'Semaine': 'Week',
  'Mois': 'Month',
  'Mois suivant': 'Next month',
  'Mois précédent': 'Previous month',
  'Minutes': 'Minutes',
  'Jour': 'Day',
  'Année': 'Year',
  'Paiements confirmés': 'Confirmed payments',
  'Ces montants ne sont pas comptés dans le total encaissé.':
      'These amounts are not counted in the total takings.',
  'Résumé du jour': 'Today’s summary',
  'Aucun encaissement aujourd’hui.': 'No takings today.',
  'Les 7 derniers jours': 'Last 7 days',
  'Aucun encaissement sur les 7 derniers jours.':
      'No takings over the last 7 days.',
  'Par type': 'By type',
  'Par établissement': 'By establishment',
  'Impossible de charger les chiffres.': 'Unable to load figures.',
  'Accès réservé aux administrateurs de la structure.':
      'Access reserved for the organisation’s administrators.',
  'Validé': 'Confirmed',
  'Non renseigné': 'Not recorded',
  'Moyen': 'Method',
  'Référence': 'Reference',
  'Total encaissé': 'Total collected',
  'En attente de confirmation par la structure.':
      'Awaiting confirmation by the organisation.',
  'Autres opérations de ce membre': 'Other transactions by this member',
  'Tout': 'All',
  '30 derniers jours': 'Last 30 days',
  'Type': 'Type',
  'Période': 'Period',
  'Détail de la transaction': 'Transaction detail',
  'Voir le reçu et la facture': 'See receipt and invoice',
  'Le reçu et la facture seront disponibles après confirmation.':
      'Receipt and invoice will be available after confirmation.',
  'Cette demande a déjà été validée, elle ne peut pas être traitée une deuxième fois.':
      'This request has already been confirmed, it cannot be processed a second time.',
  'Cette demande a déjà été refusée, elle ne peut pas être traitée une deuxième fois.':
      'This request has already been refused, it cannot be processed a second time.',
  'Aucune opération pour le moment.': 'No transaction yet.',
  'Opérations de votre établissement.': 'Transactions from your establishment.',
  'Les totaux couvrent toutes les opérations de la sélection, la liste en affiche 200 au maximum.':
      'Totals cover all transactions in the selection, the list shows at most 200.',
  'Montant': 'Amount',
  'Libellé': 'Label',
  'Livres': 'Books',
  'Validé par': 'Confirmed by',
  'Refusé par': 'Refused by',
  'Impossible de charger l’historique.': 'Could not load the history.',
  'Disponible sur téléphone seulement.': 'Available on phone only.',
  'Regardez la vidéo !': 'Watch the video!',
  'Regarder': 'Watch',
  'Lien vidéo': 'Video link',
  'Explication': 'Explanation',
  'Nouvelle carte vidéo': 'New video card',
  'Modifier la carte vidéo': 'Edit video card',
  'Aucune carte vidéo publiée pour le moment.': 'No video card published yet.',
  'Carte vidéo publiée, visible sur l’accueil des membres.':
      'Video card published, visible on members’ home.',
  'Carte vidéo modifiée.': 'Video card updated.',
  'Carte vidéo retirée pour tous les membres.':
      'Video card removed for all members.',
  'Retirer cette carte ?': 'Remove this card?',
  'La carte disparaîtra pour tous les membres.':
      'The card will disappear for all members.',
  'Ajoutez un lien vidéo.': 'Add a video link.',
  'Le titre et le lien vidéo sont requis.':
      'Title and video link are required.',
  'Ma structure': 'My structure',
  'Mes services': 'My services',
  'Verset du jour': 'Verse of the day',
  // Versets à mémoriser, modèle Bible Promise, 5 déc. 2026.
  'Sujets': 'Topics',
  'Rechercher un sujet ou un verset': 'Search a topic or a verse',
  'sujets': 'topics',
  'versets': 'verses',
  'de Genèse à Apocalypse': 'from Genesis to Revelation',
  'Quiz Bible': 'Bible Quiz',
  'Enseignements': 'Teachings',
  // Parole Vivante, 21 nov. 2026 : nouveau nom de l'espace audio
  // et libellés de la refonte façon Apple Music.
  'Parole Vivante': 'Parole Vivante',
  'Rechercher un enseignement, un orateur…': 'Search a teaching, a speaker…',
  'Ajouts récents': 'Recent additions',
  'Orateurs': 'Speakers',
  'Séries': 'Series',
  'Tous les audios': 'All audio',
  'Reprise à': 'Resume at',
  'Aucun orateur pour le moment.': 'No speaker yet.',
  'Aucune série pour le moment.': 'No series yet.',
  'Aucun audio pour cet orateur.': 'No audio from this speaker.',
  'Aucun audio dans cette série.': 'No audio in this series.',
  'Prière': 'Prayer',
  'Actualités': 'News',
  'Vue d’ensemble': 'Overview',
  'Membres en ligne': 'Members online',
  'membre(s) en ligne': 'member(s) online',
  'Aucun membre en ligne pour le moment.': 'No member online right now.',
  'Un membre apparaît quand il ouvre l’application. Actualisation toutes les 30 secondes.':
      'A member appears when they open the app. Refreshed every 30 seconds.',
  'Paiements par statut': 'Payments by status',
  'Paiements par type': 'Payments by type',
  'Paiements en attente': 'Pending payments',
  'Montant confirmé': 'Confirmed amount',
  'Actualisé toutes les 30 secondes.': 'Refreshed every 30 seconds.',
  'Le montant seul ne suffit pas.': 'The amount alone is not enough.',
  'à l’instant': 'just now',
  'Espace audio': 'Audio space',
  'Modifier l’actualité': 'Edit news',
  'Actualité modifiée sur le serveur.': 'News updated on the server.',
  'Fichier audio joint': 'Audio file attached',
  'Aucun audio': 'No audio',
  'Aucun audio publié pour le moment.': 'No audio published yet.',
  'Actualités de la structure': 'Structure news',
  'Annonces de la structure': 'Structure announcements',
  'Camps & Retraites': 'Camps & Retreats',
  'Camps et retraites': 'Camps and retreats',
  'Prochains rendez-vous': 'Upcoming events',
  'Mon épanouissement': 'My growth',
  'Sujets de prière privés': 'Private prayer requests',
  'Envoyer un sujet de prière': 'Send a prayer request',
  'Librairie': 'Bookshop',
  'Livres de prière & ouvrages': 'Prayer books & works',
  'Créez votre carte de membre': 'Create your member card',
  'Mode visiteur, consultation sans inscription':
      'Visitor mode, browse without signing up',
  'Quitter le mode visiteur': 'Leave visitor mode',
  'S’inscrire': 'Sign up',
  'Se connecter': 'Log in',
  'Créer un compte': 'Create an account',
  'Créer un compte ou se connecter': 'Create an account or log in',
  'Créer mon compte': 'Create my account',
  'Devenir membre': 'Become a member',
  // Carte 93, 8 nov. 2026 : devenir partenaire.
  'Devenir partenaire': 'Become a partner',
  'Publier vos enseignements, 100 000 FCFA par an, validation par la structure.':
      'Publish your teachings, 100,000 FCFA a year, validated by the organisation.',
  'Devenir partenaire, c’est publier vos enseignements sur la plateforme, pour tous les membres. Vos enseignements restent gratuits pour les membres, y compris les membres gratuits.':
      'Becoming a partner means publishing your teachings on the platform, for all members. Your teachings stay free for members, including free members.',
  'Aucun nouveau compte n’est créé : c’est votre compte actuel qui devient partenaire. Votre établissement, s’il y en a un, reste sur votre carte.':
      'No new account is created: your current account becomes a partner account. Your school, if you have one, stays on your card.',
  'Devenir partenaire : 100 000 FCFA par an':
      'Become a partner: 100,000 FCFA a year',
  // Devenir partenaire, modèle du 18 nov. 2026 : carte médaille, bandeau et encadré.
  ' par an, pour mettre vos enseignements en ligne. Vos enseignements sont gratuits pour les membres, y compris les membres gratuits.':
      ' a year, to put your teachings online. Your teachings are free for members, including free members.',
  'Aucun abonnement pour le moment.': 'No subscription at the moment.',
  'Souscrivez pour publier vos enseignements.':
      'Subscribe to publish your teachings.',
  'C’est publier vos enseignements sur la plateforme, pour tous les membres. Vos enseignements restent gratuits pour les membres, y compris les membres gratuits.':
      'It means publishing your teachings on the platform, for all members. Your teachings stay free for members, including free members.',
  'Aucun nouveau compte n’est créé': 'No new account is created',
  'C’est votre compte actuel qui devient partenaire. Votre établissement, s’il y en a un, reste sur votre carte.':
      'It is your current account that becomes a partner. Your establishment, if you have one, stays on your card.',
  'Devenir partenaire :': 'Become a partner:',
  '100 000 FCFA par an': '100,000 FCFA a year',
  'Après ce choix, vous souscrivez à l’abonnement. La structure le valide après contrôle de son compte Wave. Vous pourrez publier dès qu’il sera validé.':
      'After this choice, you subscribe to the plan. The organisation validates it after checking its Wave account. You can publish once it is validated.',
  'Connectez-vous pour devenir partenaire.': 'Sign in to become a partner.',
  'Impossible de changer votre fonction pour le moment. Vérifiez votre connexion, puis réessayez.':
      'Your role could not be changed right now. Check your connection, then try again.',
  'Vous êtes partenaire. Souscrivez à l’abonnement pour publier vos enseignements.':
      'You are a partner. Subscribe to the plan to publish your teachings.',
  'Utiliser l’application': 'Use the app',
  'Mon profil': 'My profile',
  'Créer ma carte de membre': 'Create my member card',
  'Créer ma carte : 1 000 FCFA': 'Create my card: 1,000 FCFA',
  'Création de votre carte en attente': 'Your card creation is pending',
  'Hors ligne : contenus locaux affichés. La synchronisation reprendra en ligne.':
      'Offline: local content shown. Sync will resume online.',
  'Réessayer': 'Try again',
  'Tout voir': 'See all',
  'Réduire': 'Collapse',
  'Lire en entier': 'Read in full',
  // Carte 74, 7 nov. 2026 : dernière vérification avant publication.
  'Prêt à importer': 'Ready to import',
  'Doublon': 'Duplicate',
  'À corriger': 'To correct',
  'Vérification avant publication': 'Check before publishing',
  'Vérifier avant publication': 'Check before publishing',
  'Rien n’est publié tant que vous ne validez pas.':
      'Nothing is published until you confirm.',
  'Vérifiez chaque ligne, corrigez ou décochez, puis publiez.':
      'Check each line, correct or uncheck it, then publish.',
  'Publier les lignes cochées': 'Publish the checked lines',
  'Corriger la ligne': 'Correct the line',
  'lignes lues': 'lines read',
  'Chercher un geste': 'Search for an action',
  'Raccourcis du jour': "Today's shortcuts",
  'Valider les paiements': 'Validate payments',
  'Valider les paiements, comptabilité': 'Validate payments, accounting',
  'Structure et membres, cartes': 'Organisation and members, cards',
  'Nouvelle annonce': 'New announcement',
  'Réglages': 'Settings',
  'Aucun geste trouvé.': 'No action found.',
  'Cartes de membre': 'Member cards',
  'Cartes': 'Cards',
  'Geste du jour': 'Action of the day',
  'en attente': 'pending',
  'responsables': 'officers',
  'camps': 'camps',
  'livres': 'books',
  'Publier un enseignement pour les membres.':
      'Publish a teaching for members.',
  'Recettes, dépenses et solde.': 'Income, expenses and balance.',
  'Voir ma carte': 'View my card',
  'Voir mon score': 'View my score',
  'Voir mon pass': 'View my pass',
  // Badge de camp, maquette validée le 6 déc. 2026 : badge
  // dans l'onglet Camps, recto et verso, téléchargement.
  'Mon badge': 'My badge',
  'Voir le verso': 'View the back',
  'Voir le recto': 'View the front',
  'Verso': 'Back',
  'Recto': 'Front',
  'Touchez le badge pour le retourner.': 'Tap the badge to flip it over.',
  'Pass d’accès au camp': 'Camp access pass',
  'Visa Direction': 'Management approval',
  'Signature fournie par la structure.': 'Signature provided by the structure.',
  'Ce badge atteste l’inscription au': 'This badge certifies registration for',
  'Port obligatoire sur le site du camp. En cas de perte, prévenir le protocole.':
      'Wearing it is mandatory on the camp site. If lost, inform the protocol team.',
  'Partager': 'Share',
  'Partager ma carte': 'Share my card',
  'Télécharger et partager ma carte': 'Download and share my card',
  'Lire le chapitre': 'Read the chapter',
  'Écouter': 'Listen',
  'Écouter ce chapitre': 'Listen to this chapter',
  'La synthèse vocale de votre appareil est indisponible. Vérifiez le volume et la voix installée, puis réessayez.':
      'Voice synthesis is unavailable on your device. Check the volume and the installed voice, then try again.',
  'Aucune voix anglaise n’est installée sur cet appareil. Installez une voix anglaise dans les paramètres de synthèse vocale, puis réessayez.':
      'No English voice is installed on this device. Install an English voice in the text-to-speech settings, then try again.',
  'Aucune voix française n’est installée sur cet appareil. Installez une voix française dans les paramètres de synthèse vocale, puis réessayez.':
      'No French voice is installed on this device. Install a French voice in the text-to-speech settings, then try again.',
  'Arrêter': 'Stop',
  'Pause': 'Pause',
  'Reprendre': 'Resume',
  'Audio haute qualité': 'High quality audio',
  'Audio pro': 'Pro audio',
  'Voix du téléphone': 'Phone voice',
  // Lecteur audio, 7 déc. 2026 : indicateur de la portion
  // tamponnée de l'audio professionnel.
  'Tampon': 'Buffer',
  'Fin du livre': 'End of the book',
  'estimé': 'estimated',
  'Voix de l’appareil': 'Device voice',
  'Vitesse de lecture': 'Playback speed',
  'Rechercher': 'Search',
  'Favoris': 'Favourites',
  'Versets favoris': 'Favourite verses',
  // Notes personnelles sur les versets, lot 5, 11 déc. 2026.
  'Mes notes': 'My notes',
  'Ajouter une note': 'Add a note',
  'Ma note': 'My note',
  'Vos notes sont privées. Vous seul pouvez les voir, sur tous vos appareils.':
      'Your notes are private. Only you can see them, on all your devices.',
  'Connectez-vous pour ajouter une note. Vos notes sont privées, sur votre compte.':
      'Sign in to add a note. Your notes are private, on your account.',
  'Connectez-vous pour retrouver vos notes privées sur tous vos appareils.':
      'Sign in to find your private notes on all your devices.',
  'Rechercher dans mes notes…': 'Search my notes…',
  'Notes inaccessibles, vérifiez votre connexion.':
      'Notes unavailable, check your connection.',
  'Aucune note pour l’instant. Touchez un verset, puis Ajouter une note.':
      'No notes yet. Tap a verse, then Add a note.',
  'Aucune note ne correspond à cette recherche.':
      'No note matches this search.',
  'Supprimer cette note ?': 'Delete this note?',
  'La note sera supprimée de votre compte, sur tous vos appareils.':
      'The note will be deleted from your account, on all your devices.',
  'Note supprimée.': 'Note deleted.',
  'Votre note est enregistrée.': 'Your note is saved.',
  'Écrivez votre note avant d’enregistrer.': 'Write your note before saving.',
  'Suppression impossible, vérifiez votre connexion.':
      'Could not delete, check your connection.',
  'Enregistrement impossible, vérifiez votre connexion.':
      'Could not save, check your connection.',
  'Aucun verset favori pour le moment.': 'No favourite verses yet.',
  'Rechercher un livre, un chapitre, un mot…':
      'Search for a book, chapter or word…',
  'Saisissez un mot, un livre ou une référence, puis lancez la recherche.':
      'Enter a word, a book or a reference, then start the search.',
  'Aucun verset trouvé. Essayez un autre mot, ou vérifiez l’orthographe.':
      'No verse found. Try another word, or check the spelling.',
  'Chargement de la Bible…': 'Loading the Bible…',
  'La Bible n’a pas pu être chargée. Fermez puis rouvrez l’application.':
      'The Bible could not be loaded. Close and reopen the app.',
  'Lire': 'Read',
  'Livre': 'Book',
  'Chapitre': 'Chapter',
  'Tous les livres': 'All books',
  'Ancien Testament': 'Old Testament',
  'Nouveau Testament': 'New Testament',
  'Touchez l’étoile à côté d’un verset pour l’enregistrer dans vos favoris.':
      'Tap the star next to a verse to save it to your favourites.',
  'Écouter à partir de ce verset': 'Listen from this verse',
  'Favori': 'Favourite',
  'Autre verset': 'Another verse',
  'Reprise de lecture': 'Resume playback',
  'Lecture': 'Reading',
  'Question suivante': 'Next question',
  'Rejouer': 'Play again',
  'Rejouer l’aperçu': 'Replay the preview',
  'Jouer au Quiz Bible complet': 'Play the full Bible Quiz',
  'Jouer au Quiz Bible': 'Play the Bible Quiz',
  'Partie terminée': 'Game over',
  'Bonne réponse (A, B, C ou D)': 'Correct answer (A, B, C or D)',
  'La bonne réponse doit être A, B, C ou D.':
      'The correct answer must be A, B, C or D.',
  'Quatre choix, une seule bonne réponse.': 'Four choices, one correct answer.',
  'Personnage': 'Character',
  'Question': 'Question',
  'Choix A': 'Choice A',
  'Choix B': 'Choice B',
  'Choix C': 'Choice C',
  'Choix D': 'Choice D',
  'Ajouter une question de quiz': 'Add a quiz question',
  'Gérer les questions ajoutées': 'Manage added questions',
  'Questions ajoutées': 'Added questions',
  'Aucune question ajoutée pour le moment.': 'No added questions yet.',
  'Seules les questions ajoutées par la structure apparaissent ici. Les questions de la banque ne sont jamais modifiées.':
      'Only questions added by the structure appear here. Bank questions are never changed.',
  'Modifier la question': 'Edit the question',
  'Modifier': 'Edit',
  'Supprimer cette question ?': 'Delete this question?',
  'Cette question sera définitivement supprimée.':
      'This question will be permanently deleted.',
  'Question supprimée.': 'Question deleted.',
  'Question enregistrée.': 'Question saved.',
  'Aucune question pour le moment. La structure peut en ajouter.':
      'No questions yet. The organisation can add some.',
  'Plan de lecture': 'Reading plan',
  'Plan de lecture : 21 jours': 'Reading plan: 21 days',
  'Plan de 21 jours, journal privé, minuteur de prière.':
      '21-day plan, private journal and prayer timer.',
  'Mon journal personnel': 'My personal journal',
  'Minuteur de prière': 'Prayer timer',
  'Enregistrer la note': 'Save the note',
  'Écrivez votre note du jour…': 'Write today’s note…',
  'Marquer lu': 'Mark as read',
  'Remettre à zéro': 'Reset',
  'Un temps mis à part, sans distraction : choisissez une durée, priez, le minuteur vous prévient à la fin.':
      'A set-apart time, without distraction: choose a duration, pray, and the timer will alert you at the end.',
  'Temps de prière terminé.': 'Prayer time is over.',
  'Temps de prière commencé.': 'Prayer time started.',
  'Avancer de 10 secondes': 'Forward 10 seconds',
  'Reculer de 10 secondes': 'Back 10 seconds',
  'Historique': 'History',
  'Dons': 'Donations',
  'Mes dons': 'My donations',
  'Contribution (don)': 'Contribution (donation)',
  'Choisissez ou saisissez un montant en FCFA.':
      'Choose or enter an amount in FCFA.',
  'Autre montant': 'Other amount',
  'Faire un autre don': 'Make another donation',
  'Choisir le moyen de paiement': 'Choose a payment method',
  'Payer ma cotisation : 1 000 FCFA': 'Pay my subscription: 1,000 FCFA',
  'Rappel, cotisation mensuelle': 'Reminder, monthly subscription',
  'Cotisation mensuelle': 'Monthly subscription',
  'La cotisation des membres est de 1000 FCFA par mois, à régler chaque mois.':
      'Members’ subscription is 1,000 FCFA per month, payable every month.',
  'Validité : 1 an. Cotisation : 1 000 FCFA par mois.':
      'Validity: 1 year. Subscription: 1,000 FCFA per month.',
  'Une demande créée ou un clic sur le lien ne suffit jamais à marquer la cotisation comme payée.':
      'Creating a request or clicking the link is never enough to mark the subscription as paid.',
  'En attente de confirmation': 'Awaiting confirmation',
  'Confirmé': 'Confirmed',
  'Paiement confirmé': 'Payment confirmed',
  'Paiement': 'Payment',
  'Montant exact à valider dans le moyen choisi':
      'Exact amount to confirm in the chosen method',
  'Valider ce paiement ?': 'Confirm this payment?',
  'Moyen de paiement': 'Payment method',
  'Espèces': 'Cash',
  'Enregistrer un règlement en espèces': 'Record a cash payment',
  'Enregistrer un règlement en espèces ?': 'Record a cash payment?',
  'Règlement en espèces enregistré.': 'Cash payment recorded.',
  'Cotisation du mois déjà enregistrée.':
      'This month’s contribution is already recorded.',
  'Valider': 'Confirm',
  'Validez seulement après avoir contrôlé votre compte':
      'Only confirm after checking your account',
  'Facture': 'Invoice',
  'Facture téléchargée : facture-': 'Invoice downloaded: invoice-',
  'Télécharger la facture (PDF)': 'Download the invoice (PDF)',
  'La facture n’existe qu’après confirmation du paiement.':
      'The invoice only exists after payment confirmation.',
  'La facture PDF du serveur demande une connexion et une demande créée côté serveur.':
      'The server PDF invoice requires a connection and a request created on the server.',
  'Facture PDF indisponible pour cette demande (demande locale ou non confirmée côté serveur). La facture détaillée ci-dessous reste affichée.':
      'Server PDF invoice unavailable for this request (local or unconfirmed request). The detailed invoice below remains valid.',
  'La facture PDF est générée côté serveur après confirmation vérifiée. Pour une demande locale, non créée côté serveur, le PDF serveur n’existe pas : la facture détaillée ci-dessus fait foi.':
      'The PDF invoice is generated on the server after verified confirmation. For a local request not created on the server, there is no server PDF: the detailed invoice above is the valid one.',
  'Voir et télécharger le reçu': 'View and download the receipt',
  'Reçu de paiement de la carte': 'Card payment receipt',
  'Total payé': 'Total paid',
  'Vos livres et vos factures.': 'Your books and invoices.',
  'Mes achats': 'My purchases',
  'Aucun achat pour le moment.': 'No purchases yet.',
  'Votre panier est vide.': 'Your basket is empty.',
  'Panier': 'Basket',
  'Ajouter au panier': 'Add to basket',
  'Dans le panier': 'In the basket',
  'Ajouté au panier.': 'Added to the basket.',
  'Retirer de mes achats': 'Remove from my purchases',
  'Retirer de mes achats ?': 'Remove from my purchases?',
  'Retirer': 'Remove',
  'Restaurer les achats retirés': 'Restore removed purchases',
  'Ce livre est verrouillé. Il s’ouvre après la confirmation du paiement.':
      'This book is locked. It opens after payment confirmation.',
  'Le fichier reste verrouillé avant la confirmation du paiement.':
      'The file stays locked until payment is confirmed.',
  'Ouvrir le livre': 'Open the book',
  'Télécharger': 'Download',
  'Téléchargement en cours…': 'Download in progress…',
  'Téléchargement impossible, ouverture du lien…':
      'Download failed, opening the link…',
  'Ce livre n’est plus au catalogue.':
      'This book is no longer in the catalogue.',
  'La structure n’a pas encore fourni le fichier de ce livre.':
      'The organisation has not yet provided this book’s file.',
  'Achetez et lisez vos livres après paiement confirmé.':
      'Buy and read your books after confirmed payment.',
  'Le catalogue est vide.': 'The catalogue is empty.',
  'Le catalogue est vide. La structure ajoute les ouvrages depuis son espace.':
      'The catalogue is empty. The organisation adds books from its space.',
  'Établissements': 'Establishments',
  'Établissement': 'Establishment',
  'Activités': 'Activities',
  'Activité': 'Activity',
  'Activités, images et actualités.': 'Activities, images and news.',
  'Activités et actualités de chaque établissement.':
      'Activities and news from each establishment.',
  'Aucune activité publiée. La structure les renseigne.':
      'No activity published yet. The organisation provides them.',
  'Aucune actualité pour cet établissement.': 'No news for this establishment.',
  'Aucune actualité pour le moment.': 'No news yet.',
  'Notifications': 'Notifications',
  // Carte 98, 8 nov. 2026 : entrée Notifications dans Plus.
  'Les messages de la structure, lus et non lus.':
      'Messages from the structure, read and unread.',
  // Carte 99, 8 nov. 2026 : présentation interface par interface.
  'Lis la méditation en entier, écoute-la, puis partage-la.':
      'Read the meditation in full, listen to it, then share it.',
  'La Bible complète, Louis Segond et King James.':
      'The full Bible, Louis Segond and King James.',
  'Lis en texte continu, cherche un passage, touche un mot pour son sens.':
      'Read in continuous text, look up a passage, tap a word for its meaning.',
  'Les enseignements à écouter et les livres.':
      'Teachings to listen to, and books.',
  'Écoute un enseignement, achète un livre comme LE VOYAGEUR à 500 FCFA.':
      'Listen to a teaching, buy a book like LE VOYAGEUR at 500 FCFA.',
  'Carte de membre': 'Membership card',
  'La carte complète apparaît quand la structure a validé ton paiement de 1 000 FCFA, non obligatoire pour utiliser l’application.':
      'The full card appears once the structure has validated your 1 000 FCFA payment, which is not required to use the app.',
  'Tout se règle ici, sans passer par les paramètres généraux.':
      'Everything is set here, without going through the general settings.',
  'Donner': 'Give',
  'Les dons, dîmes et offrandes.': 'Donations, tithes and offerings.',
  'Donne par Wave : le montant est affiché avant l’ouverture, la structure valide après contrôle.':
      'Give by Wave: the amount is shown before opening, the structure validates after checking.',
  'Recherche globale': 'Global search',
  'Camps, actualités, enseignements et livres, dans l’application.':
      'Camps, news, teachings and books, in the app.',
  'Agenda': 'Agenda',
  'Calendrier des événements publiés à leur vraie date.':
      'Calendar of events published at their true date.',
  'Documents': 'Documents',
  'Dossiers de la structure, selon votre établissement.':
      'Organisation files, according to your establishment.',
  'Réglages par catégorie': 'Settings by category',
  'Réglages des notifications': 'Notification settings',
  'Préférences de notification': 'Notification preferences',
  'Choisissez les notifications que vous voulez recevoir.':
      'Choose the notifications you want to receive.',
  'En savoir plus': 'Learn more',
  'Recevoir une notification après un paiement réussi.':
      'Receive a notification after a successful payment.',
  'Être informé en cas d’échec de paiement.': 'Be informed if a payment fails.',
  'Recevoir des rappels pour vos cotisations.':
      'Receive reminders for your contributions.',
  'Être informé des camps, conférences et événements.':
      'Be informed about camps, conferences and events.',
  'Recevoir les nouveaux enseignements.': 'Receive new teachings.',
  'Être informé des actualités de la structure.':
      'Be informed about the structure news.',
  'Publier un document': 'Publish a document',
  'Titre du document': 'Document title',
  'Nouveau document': 'New document',
  'Modifier le document': 'Edit document',
  'Création d’un document officiel pour le Bureau national.':
      'Create an official document for the National Office.',
  'Rapport d’activité 2026': 'Activity report 2026',
  'Rapport': 'Report',
  'Règlement': 'Regulation',
  'Procès verbal': 'Minutes',
  'Courrier': 'Letter',
  'Signataire / Rôle': 'Signatory / Role',
  'Signataire': 'Signatory',
  'Secrétaire général': 'General Secretary',
  'Secrétaire adjoint': 'Deputy Secretary',
  'Visibilité': 'Visibility',
  'Rédiger / Ajouter': 'Write / Add',
  'Documents publiés': 'Published documents',
  'Rédiger dans l’app': 'Write in the app',
  'Modèle': 'Template',
  'Rédigez le document…': 'Write the document…',
  'mots': 'words',
  'Mise en page PDF automatique': 'Automatic PDF layout',
  'Pièce jointe ou annexe (facultatif)': 'Attachment or annex (optional)',
  '+ Feuille présence': '+ Attendance sheet',
  'PDF, Word, tableur, 20 Mo maximum': 'PDF, Word, spreadsheet, 20 MB maximum',
  'Note d’accompagnement (facultatif)': 'Cover note (optional)',
  'Enregistrer brouillon': 'Save draft',
  'Publier le document': 'Publish the document',
  'Rechercher un document…': 'Search a document…',
  'documents': 'documents',
  'Publié': 'Published',
  'Annexe': 'Annex',
  'Vu par': 'Seen by',
  'Réf': 'Ref',
  'Lecture mobile': 'Mobile reading',
  'Aperçu PDF officiel': 'Official PDF preview',
  'Publier maintenant': 'Publish now',
  'Télécharger PDF': 'Download PDF',
  'Synchronisation…': 'Syncing…',
  'Brouillon synchronisé': 'Draft synced',
  'Non synchronisé': 'Not synced',
  'Brouillon enregistré.': 'Draft saved.',
  'Choisissez un fichier à importer.': 'Choose a file to import.',
  'Rédigez le contenu du document.': 'Write the document content.',
  'Document publié.': 'Document published.',
  'Fichier trop volumineux (20 Mo maximum).': 'File too large (20 MB maximum).',
  'Téléversement impossible.': 'Upload failed.',
  'Le contenu rédigé sera remplacé par le modèle.':
      'The written content will be replaced by the template.',
  'Fichier importé': 'Imported file',
  'Cachet numérique vérifié': 'Verified digital seal',
  'Lien (facultatif)': 'Link (optional)',
  'Visible pour': 'Visible to',
  'Toute la structure': 'Whole structure',
  'Choisir un fichier PDF, EPUB ou image': 'Choose a PDF, EPUB or image file',
  'Aucun document publié pour le moment.': 'No document published yet.',
  'Dates à confirmer': 'Dates to confirm',
  'Ce mois': 'This month',
  'Aucun événement publié à cette date.': 'No event published on this date.',
  'Aucun résultat pour cette recherche.': 'No result for this search.',
  'Tout marquer comme lu': 'Mark all as read',
  'Aucune notification pour le moment.': 'No notifications yet.',
  'Paiement validé': 'Payment confirmed',
  'Paiement refusé': 'Payment declined',
  'Rappel de cotisation': 'Contribution reminder',
  'Non lues seulement': 'Unread only',
  'Aucune notification pour ce filtre.': 'No notifications for this filter.',
  'Les validations de paiement, les nouveaux camps, enseignements et actualités apparaîtront ici.':
      'Payment confirmations, new camps, teachings and news will appear here.',
  'Aucune actualité pour le moment': 'No news yet',
  'Activités par école': 'Activities by school',
  'Les nouvelles de la structure.': 'News from the organisation.',
  'Bureau': 'Office',
  'Nos établissements': 'Our establishments',
  'Le Bureau': 'The Office',
  'Modifier le responsable': 'Edit the officer',
  'Retirer ce responsable ?': 'Remove this officer?',
  'Le compte membre lié, s’il existe, n’est pas supprimé.':
      'The linked member account, if any, is not deleted.',
  'Responsable modifié.': 'Officer updated.',
  'Responsable retiré.': 'Officer removed.',
  'Responsable ajouté.': 'Officer added.',
  'Recharger la liste pour modifier ce responsable.':
      'Reload the list to edit this officer.',
  'Choisissez un établissement pour ce lot.':
      'Choose an establishment for this batch.',
  'Structure (sans établissement)': 'Structure (no establishment)',
  'Saisis un nom et une fonction.': 'Enter a name and a role.',
  'Établissement du lot : ': 'Batch establishment: ',
  'Établissement du lot : Structure': 'Batch establishment: Structure',
  'Événement': 'Event',
  'Mes inscriptions & pass': 'My registrations & passes',
  'Inscrit': 'Registered',
  'Pass PNG': 'Pass PNG',
  'Pass JPG': 'Pass JPG',
  'Portefeuille': 'Wallet',
  'C’est mon établissement': 'This is my establishment',
  'Voir les activités': 'See the activities',
  'Ajouter au portefeuille': 'Add to wallet',
  'Changer ma photo': 'Change my photo',
  'Modifier mes informations': 'Edit my information',
  'Déconnecter cet appareil': 'Disconnect this device',
  'Carte PNG': 'Card PNG',
  'Carte JPG': 'Card JPG',
  'Impossible de créer l’image du pass.': 'Could not create the pass image.',
  'Impossible de télécharger le pass.': 'Could not download the pass.',
  'Pass téléchargé.': 'Pass downloaded.',
  'Impossible de partager le pass.': 'Could not share the pass.',
  'Ajout d’événement réservé à la structure.':
      'Adding an event is reserved for the organisation.',
  'Ajout d’établissement réservé à la structure.':
      'Adding an establishment is reserved for the organisation.',
  'Ajout réservé à la structure.': 'Adding is reserved for the organisation.',
  'C’est votre établissement maintenant.': 'This is now your establishment.',

  'Les responsables de la structure.': 'The organisation’s leaders.',
  'La section Bureau est vide. La structure la renseigne elle-même.':
      'The Office section is empty. The organisation fills it in itself.',
  'Le contact ne s’affiche qu’avec son accord.':
      'Contact details are only shown with the person’s agreement.',
  'Ajouter un responsable du Bureau': 'Add an Office member',
  'Il apparaît dans la liste et dans les profils.':
      'It appears in the list and in profiles.',
  'Espace structure': 'Organisation space',
  'Quitter l’espace structure': 'Leave the organisation space',
  'Publier et gérer': 'Publish and manage',
  'Enseignements et musiques': 'Teachings and music',
  'Structure et établissements': 'Structure and establishments',
  'Quiz et Bureau': 'Quiz and Office',
  'Ajouter un camp': 'Add a camp',
  'Ajouter un livre': 'Add a book',
  'Ajouter un établissement': 'Add an establishment',
  'Ajouter une activité': 'Add an activity',
  'Ajouter une actualité': 'Add a news item',
  'Ajouter une musique ou un enseignement': 'Add a song or teaching',
  'Ajouter une photo': 'Add a photo',
  'Modifier le livre': 'Edit the book',
  'Modifier un livre': 'Edit a book',
  'CAMP & Retraite': 'CAMP & Retreat',
  'ENSEIGNEMENT': 'TEACHING',
  'ACTUALITÉ': 'NEWS',
  'Nouveau camp': 'New camp',
  'Nouveau livre': 'New book',
  'Nouvel établissement': 'New establishment',
  'Nouvelle activité': 'New activity',
  'Nouvelle actualité': 'New news item',
  'Nouvel enseignement': 'New teaching',
  'Nouvelle musique': 'New song',
  'Nouvelle question': 'New question',
  'Code incorrect.': 'Incorrect code.',
  'Créer mon code d’accès': 'Create my access code',
  'Aucun code d’accès n’est encore configuré sur cet appareil. Choisissez votre code, il ne sera enregistré que sur cet appareil, jamais envoyé au serveur, et il vous sera demandé à chaque ouverture de l’espace structure.':
      'No access code is set on this device yet. Choose your code; it will only be saved on this device, never sent to the server, and it will be asked each time you open the structure area.',
  'Nouveau code': 'New code',
  'Confirmer le code': 'Confirm the code',
  'Créer le code': 'Create the code',
  'Le code doit contenir au moins 4 caractères.':
      'The code must contain at least 4 characters.',
  'Les deux codes ne correspondent pas. Vérifiez et recommencez.':
      'The two codes do not match. Check and try again.',
  'Code d’accès créé. Il vous sera demandé à chaque ouverture de l’espace structure.':
      'Access code created. It will be asked each time you open the structure area.',
  'Code incorrect. Vérifiez le code saisi et recommencez.':
      'Incorrect code. Check the code you entered and try again.',
  'Changer mon code d’accès': 'Change my access code',
  'Choisissez un nouveau code, puis confirmez-le. L’ancien code ne sera plus valable, sauf si un code est aussi configuré dans le code de l’application.':
      'Choose a new code, then confirm it. The old code will no longer be valid, unless a code is also set in the app code.',
  'Enregistrer le nouveau code': 'Save the new code',
  'Code d’accès modifié.': 'Access code changed.',
  'Code': 'Code',
  'Entrer': 'Enter',
  'Réservé aux administrateurs.': 'For administrators only.',
  'Ajouté en local sur cet appareil. Connectez-vous au serveur pour le publier pour tous les membres.':
      'Added locally on this device. Connect to the server to publish it for all members.',
  'Publié sur le serveur : visible pour les membres connectés avec internet. Le lien audio, lui, n’est pas transféré au serveur, qui attend un fichier audio téléversé.':
      'Published on the server: visible to members connected to the internet. The audio link itself is not transferred to the server, which expects an uploaded audio file.',
  'Le prix doit être un nombre entier en FCFA.':
      'The price must be a whole number in FCFA.',
  'Type, titre, artiste ou orateur, lien audio. Publié sur le serveur si possible, sinon conservé en local.':
      'Type, title, artist or speaker, audio link. Published on the server if possible, otherwise kept locally.',
  'Titre, auteur, description, prix, format, fichier.':
      'Title, author, description, price, format, file.',
  'Titre, texte, date. Générale ou pour un établissement.':
      'Title, text, date. General or for one establishment.',
  'Dates, lieu et tarif restent « À confirmer » si vides.':
      'Dates, place and price stay “To be confirmed” if left empty.',
  'Sans doublon. Les achats déjà payés ne changent pas.':
      'No duplicates. Already paid purchases do not change.',
  'À propos': 'About',
  'Confidentialité': 'Privacy',
  'Politique de confidentialité': 'Privacy policy',
  // Inscription et Google, maquette du 12 déc. 2026.
  'Continuer avec Google': 'Continue with Google',
  'ou par e-mail': 'or by e-mail',
  'Continuer par e-mail': 'Continue by e-mail',
  'Découvrir en visiteur': 'Discover as a visitor',
  'Bon retour': 'Welcome back',
  'Bible, prière et vie de la structure, au même endroit.':
      'Bible, prayer and the life of the structure, in one place.',
  'Sans engagement. Bible, Média Chrétien, camps et prière ouverts, sans matricule.':
      'No commitment. Bible, Christian Media, camps and prayer open, no member number.',
  'Quelques informations. Le Bureau valide, votre matricule et votre carte suivent.':
      'A few details. The Bureau approves, then your member number and card follow.',
  'Indicatif +225 par défaut. Touchez pour choisir +1 ou un autre pays.':
      'Dial code +225 by default. Tap to choose +1 or another country.',
  'E-mail ou téléphone, un seul suffit. Indicatif +225 par défaut, +1 en choix.':
      'E-mail or phone, one is enough. Dial code +225 by default, +1 available.',
  '8 caractères minimum.': '8 characters minimum.',
  // Force du mot de passe, refonte connexion du 22 déc. 2026.
  // Libellés complets : « Moyen » seul vaut déjà « Method ».
  'Mot de passe faible': 'Weak password',
  'Mot de passe moyen': 'Medium password',
  'Mot de passe fort': 'Strong password',
  'Choisissez au moins 8 caractères.': 'Choose at least 8 characters.',
  'Entrez votre mot de passe.': 'Enter your password.',
  'Afficher le mot de passe': 'Show password',
  'Masquer le mot de passe': 'Hide password',
  'Vérifiez votre e-mail. Il semble incomplet.':
      'Check your e-mail. It looks incomplete.',
  'Vérifiez votre numéro. Il semble incomplet.':
      'Check your number. It looks incomplete.',
  'Google n’a pas pu confirmer votre compte. Réessayez, ou continuez par e-mail.':
      'Google could not confirm your account. Try again, or continue by e-mail.',
  'Votre session a expiré. Connectez-vous de nouveau.':
      'Your session has expired. Sign in again.',
  'Cela n’a pas marché. Vérifiez vos informations, puis réessayez.':
      'That did not work. Check your details, then try again.',
  'Vos données restent privées.': 'Your data stays private.',
  'Conditions': 'Terms',
  'En créant un compte, vous acceptez les conditions de CONNEXION PROPHÉTIQUE. Le compte visiteur reste sans engagement.':
      'By creating an account, you accept the terms of CONNEXION PROPHÉTIQUE. The visitor account stays commitment free.',
  'Google partage seulement votre nom et votre e-mail. Vos données servent à votre compte, votre carte et la vie de la structure. Elles ne sont pas vendues.':
      'Google shares only your name and e-mail. Your data serves your account, your card and the life of the structure. It is never sold.',
  'Déjà membre ? Se connecter': 'Already a member? Sign in',
  'Pas encore de compte ? Devenir membre': 'No account yet? Become a member',
  'Politique de confidentialité publiée.': 'Privacy policy published.',
  'Conditions générales d’utilisation': 'Terms of use',
  'Conditions générales de vente': 'Terms of sale',
  'Mentions légales': 'Legal notice',
  'Page non trouvée': 'Page not found',
  'Cette page n’existe pas ou a été déplacée.':
      'This page does not exist or has been moved.',
  'Retour à l’accueil': 'Back to home',
  'Aide': 'Help',
  'Former pour mieux servir': 'Training to serve better',
  'Se déconnecter': 'Log out',
  // Tiroir, 18 nov. 2026 : en-tête de profil, Langue, pied de tiroir.
  'Ensemble pour une structure plus forte': 'Together for a stronger structure',
  'Membre actif': 'Active member',
  'Ma carte d’adhésion': 'My membership card',
  'Langue': 'Language',
  'Supprimer son compte': 'Delete my account',
  'Se déconnecter ?': 'Log out?',
  'Se déconnecter de cet appareil': 'Log out from this device',
  'Votre profil sera retiré de cet appareil. Vous pourrez vous inscrire de nouveau à tout moment.':
      'Your profile will be removed from this device. You can sign up again at any time.',
  'Serveur connecté : contenus publics synchronisés.':
      'Server connected: public content synced.',
  'Serveur injoignable : contenus locaux affichés.':
      'Server unreachable: local content shown.',
  'Serveur injoignable. Inscription non enregistrée.':
      'Server unreachable. Registration not saved.',
  'Serveur injoignable. Vérifiez votre connexion, puis réessayez. Aucun compte local n’est créé.':
      'Server unreachable. Check your connection, then try again. No local account is created.',
  'Données locales, synchronisation en cours.': 'Local data, sync in progress.',
  'Paiements à valider': 'Payments to validate',
  'Inscriptions aux camps': 'Camp registrations',
  'Badge': 'Badge',
  'Pass numérique': 'Digital pass',
  'Badge automatique à l’inscription.': 'Automatic badge on registration.',
  'Inscription et pass numérique.': 'Registration and digital pass.',
  'Aucun camp publié pour le moment.': 'No camp published yet.',
  'Dates': 'Dates',
  'Lieu': 'Place',
  'Tarif': 'Price',
  'À confirmer': 'To be confirmed',
  'dates à confirmer': 'dates to be confirmed',
  'À un établissement existant.': 'To an existing establishment.',
  'Pour quel établissement ?': 'For which establishment?',
  'Quel établissement ?': 'Which establishment?',
  'Choisissez votre établissement.': 'Choose your establishment.',
  'Générale (toute la structure)': 'General (whole organisation)',
  'Quel livre ?': 'Which book?',
  'Nom du camp': 'Camp name',
  'Nom complet': 'Full name',
  'Nom': 'Name',
  'Fonction': 'Role',
  'Fonction (si vous en avez une, sur cet appareil)':
      'Role (if you have one, on this device)',
  'Ministère (si vous en avez un, sur cet appareil)':
      'Ministry (if you have one, on this device)',
  'Département': 'Department',
  'Nom & prénom': 'Full name',
  'Numéro de téléphone (inscription)': 'Phone number (registration)',
  'Statut de cotisation': 'Contribution status',
  'Membre depuis': 'Member since',
  'Langue de l’interface': 'Interface language',
  'Enregistrement…': 'Saving…',
  'Informations mises à jour.': 'Information updated.',
  'Validé par la structure seulement.': 'Validated by the organisation only.',
  'Non renseignée': 'Not provided',
  'Contact': 'Contact',
  'Téléphone ou e-mail': 'Phone or email',
  'Téléphone (ou e-mail ci-dessous)': 'Phone (or email below)',
  'E-mail (ou téléphone ci-dessus)': 'Email (or phone above)',
  'Mot de passe (au moins 8 caractères)': 'Password (at least 8 characters)',
  'Le mot de passe doit contenir au moins 8 caractères.':
      'The password must contain at least 8 characters.',
  'Renseignez un téléphone ou un e-mail.': 'Enter a phone number or an email.',
  'Renseignez votre téléphone ou votre e-mail.':
      'Enter your phone number or email.',
  'Renseignez votre nom complet.': 'Enter your full name.',
  // E-mail obligatoire à l'inscription, 7 déc. 2026.
  'Renseignez votre e-mail.': 'Enter your email.',
  'E-mail (obligatoire)': 'Email (required)',
  // Carte 101, 8 nov. 2026 : nom complet en deux mots minimum.
  'Écris ton prénom et ton nom.': 'Write your first name and last name.',
  'Créez votre profil de membre pour continuer.':
      'Create your member profile to continue.',
  'La carte de membre est réservée aux membres. Créez votre profil pour obtenir votre matricule et votre QR.':
      'The member card is for members only. Create your profile to get your number and QR code.',
  'Choisissez votre indicatif, puis saisissez votre numéro local, sans indicatif.':
      'Choose your country code, then enter your local number, without the code.',
  'Indicatif': 'Country code',
  // Carte 86, 7 nov. 2026 : indicatif détecté automatiquement.
  'Indicatif détecté automatiquement selon votre appareil. Touchez pour le changer, puis saisissez votre numéro local, sans indicatif.':
      'Country code detected automatically from your device. Tap to change it, then type your local number, without the country code.',
  'Indicatif détecté automatiquement selon votre appareil. Touchez pour le changer, puis saisissez votre numéro local, sans indicatif, ou votre numéro complet avec +.':
      'Country code detected automatically from your device. Tap to change it, then type your local number, without the country code, or your full number with +.',
  'Changer la photo': 'Change the photo',
  'Enregistrer': 'Save',
  'Annuler': 'Cancel',
  // Carte 120, 9 nov. 2026 : signer une attestation dans l'application.
  'Signer': 'Sign',
  'Fermer': 'Close',
  'Copier': 'Copy',
  'Copie impossible pour le moment.': 'Copy not possible right now.',
  'Copier le secret': 'Copy the secret',
  'Message copié. Collez-le dans votre e-mail.':
      'Message copied. Paste it into your email.',
  'Votre message est prêt à être envoyé': 'Your message is ready to send',
  'Votre sujet part par e-mail vers la structure. Il reste privé : il n’est ni enregistré dans l’application, ni publié.':
      'Your request goes by email to the organisation. It stays private: it is neither saved in the app nor published.',
  'Écrivez votre sujet de prière.': 'Write your prayer request.',
  'Écrivez votre sujet…': 'Write your request…',
  'Sujet de prière': 'Prayer request',
  'Envoyer par e-mail': 'Send by email',
  'Connectez-vous pour envoyer un sujet de prière.':
      'Sign in to send a prayer request.',
  'Votre sujet de prière a été envoyé à la structure.':
      'Your prayer request has been sent to the organisation.',
  'Connexion internet requise pour envoyer un sujet de prière.':
      'An internet connection is required to send a prayer request.',
  'Votre sujet est trop long.': 'Your request is too long.',
  'Écrire à la structure': 'Write to the organisation',
  'Écrire': 'Write',
  'Aucune application e-mail trouvée.': 'No email app found.',
  'L’adresse e-mail de la structure n’est pas encore configurée.':
      'The organisation’s email address is not configured yet.',
  'Enseignements et musiques publiés par la structure.':
      'Teachings and songs published by the organisation.',
  'Aucun enseignement pour le moment. La structure les ajoute depuis son espace.':
      'No teachings yet. The organisation adds them from its space.',
  'Aucun enseignement publié pour le moment. La structure les ajoute depuis son espace.':
      'No teachings published yet. The organisation adds them from its space.',
  'Audio non fourni par la structure.':
      'Audio not provided by the organisation.',
  'Ouvrir les enseignements': 'Open the teachings',
  'Musique': 'Music',
  'Musique ou enseignement ?': 'Song or teaching?',
  'Enseignement': 'Teaching',
  'Artiste': 'Artist',
  'Orateur': 'Speaker',
  'Lien audio': 'Audio link',
  'Auteur': 'Author',
  'Titre': 'Title',
  'Description': 'Description',
  'Prix (FCFA)': 'Price (FCFA)',
  'Format': 'Format',
  'Format (PDF, EPUB…)': 'Format (PDF, EPUB…)',
  'Lien du fichier': 'File link',
  'Publier': 'Publish',
  'Publier une story ou un témoignage': 'Publish a story or a testimony',
  'Supprimer': 'Delete',
  'Supprimer ce compte': 'Delete this account',
  'Supprimer ce compte ?': 'Delete this account?',
  'Ce compte sera définitivement supprimé. Ses paiements et ses traces restent visibles sous « Compte supprimé », et son matricule ne sera jamais réutilisé.':
      'This account will be permanently deleted. Its payments and audit traces will remain visible as “Deleted account”, and its member number will never be reused.',
  'Compte supprimé': 'Deleted account',
  'Compte supprimé.': 'Account deleted.',
  'Ajouter': 'Add',
  'Commencer': 'Start',
  'S\'inscrire': 'Sign up',
  'Priez, Apprenez, Partagez...': 'Pray, Learn, Share...',
  'Ensemble pour Dieu': 'Together for God',
  'Création…': 'Creating…',
  'En cours…': 'In progress…',
  'Préparation…': 'Preparing…',
  'Ce rappel s’affiche chaque mois tant que la cotisation du mois n’est pas confirmée. ':
      'This reminder shows every month until the month’s subscription is confirmed. ',
  'Impossible d’ouvrir ce lien.': 'Could not open this link.',
  'Lien invalide.': 'Invalid link.',
  'Impossible de créer l’image de la carte.':
      'Could not create the card image.',
  'Impossible de partager la carte.': 'Could not share the card.',
  'La carte n’est pas encore affichée.': 'The card is not shown yet.',
  'Tournez votre téléphone en portrait, puis partagez de nouveau votre carte.':
      'Turn your phone to portrait, then share your card again.',
  'Présentez cette carte à l’entrée des activités.':
      'Show this card at the entrance to activities.',
  'Votre carte apparaîtra ici, avec son QR, dès que la structure aura validé votre paiement. En attendant, vous pouvez utiliser toute l’application sans carte : Bible, camps, librairie, dons, et le reste.':
      'Your card will appear here, with its QR code, once the organisation has validated your payment. Meanwhile you can use the whole app without a card: Bible, camps, bookshop, donations, and the rest.',
  'Accord pour afficher le contact ? (oui / non)':
      'Agreement to show contact details? (yes / no)',
  'Camp National Kairos ? (oui / non)': 'Camp National Kairos? (yes / no)',
  'Et ensuite ?': 'What next?',
  'Le lien Wave de la structure n’est pas encore configuré.':
      'The organisation’s Wave link is not configured yet.',
  'Le lien Orange Money de la structure n’est pas encore configuré.':
      'The organisation’s Orange Money link is not configured yet.',
  'Contribution par Wave, Orange Money ou PayPal':
      'Contribution by Wave, Orange Money or PayPal',
  'Lien Wave de la structure : à configurer avant la mise en service.':
      'Organisation Wave link: to configure before going live.',
  'Impossible de lire cet audio. Vérifiez votre connexion, puis réessayez.':
      'Could not play this audio. Check your connection, then try again.',
  'France': 'France',
  'Belgique': 'Belgium',
  'Suisse': 'Switzerland',
  'Royaume-Uni': 'United Kingdom',
  'Allemagne': 'Germany',
  'Espagne': 'Spain',
  'Italie': 'Italy',
  'Pays-Bas': 'Netherlands',
  // Carte 109, 8 nov. 2026 : pays où se tient une activité.
  'Pays': 'Country',
  'Aucun pays': 'No country',
  'Portugal': 'Portugal',
  'Cameroun': 'Cameroon',
  'Sénégal': 'Senegal',
  'Mali': 'Mali',
  'Burkina Faso': 'Burkina Faso',
  'Togo': 'Togo',
  'Bénin': 'Benin',
  'Ghana': 'Ghana',
  'Nigeria': 'Nigeria',
  'Congo': 'Congo',
  'RD Congo': 'DR Congo',
  'Maroc': 'Morocco',
  'Tunisie': 'Tunisia',
  'Algérie': 'Algeria',
  'Émirats arabes unis': 'United Arab Emirates',
  'Arabie saoudite': 'Saudi Arabia',
  'Brésil': 'Brazil',
  'Mexique': 'Mexico',
  // Carte 87, 7 nov. 2026 : le Canada et les États-Unis ont
  // chacun leur propre entrée d'indicatif, +1 tous les deux.
  'Canada': 'Canada',
  'États-Unis': 'United States',
  'Côte d’Ivoire': 'Côte d’Ivoire',
  'Français': 'French',
  'English': 'English',
  'Vous pouvez lire la Bible. Vous pouvez voir les camps, les annonces et les livres. Pour une carte de membre, inscrivez-vous.':
      'You can read the Bible. You can view camps, announcements and books. For a member card, sign up.',
  'Votre matricule et votre QR de présence, sur votre carte.':
      'Your number and attendance QR code, on your card.',
  '1000 FCFA / mois': '1,000 FCFA / month',
  'Ma carte de membre CONNEXION PROPHETIQUE':
      'My CONNEXION PROPHETIQUE member card',
  'Votre matricule unique et votre carte avec QR sont créés par le serveur à l’inscription.':
      'Your unique number and QR card are created by the server at registration.',
  'Retrouvez votre carte et votre matricule, déjà créés sur le serveur.':
      'Find your card and number, already created on the server.',
  'Utiliser l’application, contacter la structure.':
      'Use the app, contact the organisation.',
  'Création de carte de membre (paiement unique)':
      'Member card creation (one-off payment)',
  'Aucune demande en attente.': 'No pending requests.',
  'Effacer la recherche': 'Clear the search',
  'Tous': 'All',
  'Texte': 'Text',
  'Courte explication': 'Short explanation',
  'Référence du verset': 'Verse reference',
  'Aucun verset': 'No verse',
  'Vérifier mon paiement': 'Verify my payment',
  'Vérifier le reçu': 'Verify the receipt',
  'Vérifier': 'Verify',
  'En attente de vérification': 'Awaiting verification',
  'Aucun reçu téléchargeable avant confirmation.':
      'No receipt can be downloaded before confirmation.',
  'Copier la référence': 'Copy the reference',
  'Renommer l’établissement': 'Rename the establishment',
  'Nom de l’établissement': 'Establishment name',
  'Établissement renommé.': 'Establishment renamed.',
  'Référence copiée.': 'Reference copied.',
  'Aucun paiement pour le moment.': 'No payment yet.',
  'Code de paiement, montant, moyen, date et statut, pour chaque demande, même en attente.':
      'Payment code, amount, method, date and status, for every request, even while pending.',
  'Don': 'Donation',
  'Dictionnaire': 'Dictionary',
  'Vos services et les réglages de l’application, regroupés ici.':
      'Your services and the app settings, grouped here.',
  'Destinataire Wave enregistré.': 'Wave recipient saved.',
  'Numéro Wave confirmé. Il ne déclenche aucun paiement.':
      'Wave number confirmed. It triggers no payment.',
  'Confirmer ce numéro ?': 'Confirm this number?',
  'Numéro Wave invalide : vérifiez le format, puis recommencez.':
      'Invalid Wave number: check the format, then try again.',
  'Vérifier et confirmer ce numéro': 'Verify and confirm this number',
  'Enregistrer le destinataire attendu': 'Save the expected recipient',
  'Ce que fait l’application, les données gardées, les paiements et l’aide par module.':
      'What the app does, the data kept, payments and help by module.',
  'À propos & Aide': 'About & Help',
  'Paiements à valider et publications de la structure.':
      'Payments to validate and structure publications.',
  'Plan de lecture de 21 jours, journal privé et minuteur de prière.':
      '21-day reading plan, private journal and prayer timer.',
  'Achats en attente et achats confirmés, avec Télécharger et la facture.':
      'Pending and confirmed purchases, with Download and the invoice.',
  'Dîmes & offrandes': 'Tithes & offerings',
  'Achat': 'Purchase',
  'Livre ajouté en local sur cet appareil seulement. Connectez-vous au serveur avec un compte administrateur général pour le publier pour tous les membres.':
      'Book added locally on this device only. Log in to the server with a general administrator account to publish it for all members.',
  'Livre publié sur le serveur : visible dans le catalogue des membres connectés avec internet.':
      'Book published on the server: visible in the catalogue of members connected to the internet.',
  'Modification enregistrée en local sur cet appareil seulement.':
      'Change saved locally on this device only.',
  'Modification publiée sur le serveur : visible pour les membres connectés avec internet.':
      'Change published on the server: visible to members connected to the internet.',
  'Titre, auteur, description, prix, format, fichier. Publié sur le serveur si possible, sinon conservé en local.':
      'Title, author, description, price, format, file. Published on the server if possible, otherwise kept locally.',
  'Aucune annonce pour ce périmètre. Changez de périmètre pour voir les autres.':
      'No announcement for this scope. Change the scope to see the others.',
  'Votre sujet de prière reste privé : il ne sera pas publié sur un mur et ne sera pas enregistré dans l’application. Il sera transmis uniquement par e-mail à la structure, à l’adresse {email}, depuis votre propre messagerie.':
      'Your prayer request stays private: it will not be published on a wall and will not be saved in the app. It will only be sent by email to the organisation, at {email}, from your own mailbox.',
  'Voix de votre appareil, pas un enregistrement studio, aucune voix clonée.':
      'Your device voice, not a studio recording, no voice cloned.',
  'Chaque établissement a ses activités, événements et actualités.':
      'Each establishment has its activities, events and news.',
  'Camp publié sur le serveur : visible dans les camps des membres connectés avec internet.':
      'Camp published on the server: visible in the camps of members connected to the internet.',
  'Camp conservé en local sur cet appareil seulement. Publication serveur refusée. La route /admin/evenements est réservée au compte administrateur général.':
      'Camp kept locally on this device only. Server publication refused. The /admin/evenements route is reserved for the general administrator account.',
  'Actualité publiée sur le serveur : visible dans les actualités des membres connectés avec internet.':
      'News published on the server: visible in the news of members connected to the internet.',
  'Consultez la Bible, les camps et les livres en mode visiteur. Créez un compte gratuitement pour utiliser l’application comme membre. La carte de membre se crée avec un paiement unique de 1 000 FCFA par Wave ou par PayPal pour la diaspora, non obligatoire pour utiliser l’application. Un don ou un achat reste en attente tant que le moyen choisi n’a pas confirmé, ou tant que la structure n’a pas validé après contrôle de son compte.':
      'Browse the Bible, camps and books as a visitor. Create an account free of charge to use the app as a member. The member card is created with a one-off payment of 1,000 FCFA by Wave or by PayPal for the diaspora, not required to use the app. A donation or purchase stays pending until the chosen method confirms it, or the organisation validates it after checking its account.',
  'Le compte PayPal de la structure n’est pas encore configuré.':
      'The organisation PayPal account is not configured yet.',
  'Actualité conservée en local sur cet appareil seulement. Publication serveur refusée. La route /admin/actualites est réservée aux comptes administrateurs.':
      'News kept locally on this device only. Server publication refused. The /admin/actualites route is reserved for administrator accounts.',
  'Vérifier le retour PayPal': 'Check the PayPal return',
  'Retour PayPal confirmé : paiement confirmé, facture disponible.':
      'PayPal return confirmed: payment confirmed, receipt available.',
  'Retour PayPal non confirmé pour le moment : la demande reste en attente.':
      'PayPal return not confirmed yet: the request stays pending.',
  'Retour PayPal indisponible : vérifiez votre connexion, ou attendez la validation par la structure.':
      'PayPal return unavailable: check your connection, or wait for validation by the organisation.',
  'PayPal ouvert : approuvez le paiement, puis revenez dans l’application et vérifiez votre paiement, il doit apparaître confirmé.':
      'PayPal opened: approve the payment, then return to the app and check your payment, it should appear confirmed.',
  'Accès réservé aux administrateurs de la structure. Si vous faites partie de la structure, demandez à un administrateur de promouvoir votre compte, puis reconnectez-vous.':
      'Access reserved for structure administrators. If you are part of the structure, ask an administrator to promote your account, then log in again.',
  'Souligner ce verset': 'Underline this verse',
  'Souligner ce mot': 'Underline this word',
  'Versets soulignés': 'Underlined verses',
  'Ouvrir dans la Bible': 'Open in the Bible',
  'Ouvrir dans l’application d’authentification':
      'Open in the authenticator app',
  'Mots soulignés': 'Underlined words',
  'mot souligné': 'underlined word',
  'mots soulignés': 'underlined words',
  'Effacer mes soulignements de ce verset': 'Clear my underlines in this verse',
  'Touchez un mot pour le souligner, touchez-le de nouveau pour retirer le soulignement.':
      'Tap a word to underline it, tap it again to remove the underline.',
  'Mot copié': 'Word copied',
  'Verset copié': 'Verse copied',
  'Sens et origine': 'Meaning and origin',
  'Mot non encore dans le dictionnaire': 'Word not yet in the dictionary',
  'Ce mot n’a pas encore d’entrée dans le dictionnaire de l’application. Aucun sens inventé, cherchez-le par son numéro Strong dans le dictionnaire, ou demandez à la structure de l’ajouter.':
      'This word has no entry in the app dictionary yet. No meaning invented, look it up by its Strong number in the dictionary, or ask the structure to add it.',
  'Retirer le soulignement': 'Remove the underline',
  'Voir dans le dictionnaire': 'See in the dictionary',
  'Chercher dans le lexique de Strong': 'Search in the Strong lexicon',
  'Définition en anglais, telle que dans le lexique de Strong':
      'Definition in English, as in the Strong lexicon',
  'Lexique de Strong en hébreu, H1 à H8674, James Strong, 1894, édition Open Scriptures, 2010.':
      'Strong Hebrew lexicon, H1 to H8674, James Strong, 1894, Open Scriptures edition, 2010.',
  'Lexique de Strong en grec, G1 à G5624, 5 523 entrées, James Strong, 1890, édition Open Scriptures, 2009.':
      'Strong Greek lexicon, G1 to G5624, 5,523 entries, James Strong, 1890, Open Scriptures edition, 2009.',
  'Lexique de Strong': 'Strong lexicon',
  'entrées du lexique de Strong': 'Strong lexicon entries',
  'Chercher un numéro Strong, par exemple H7965, une translittération ou un mot anglais…':
      'Search a Strong number, for example H7965, a transliteration or an English word…',
  'Aucune entrée Strong trouvée.': 'No Strong entry found.',
  'Toucher un mot pour voir son sens, toucher long pour le souligner.':
      'Tap a word to see its meaning, long press to underline it.',
  'Plus 8 674 entrées du lexique de Strong (H1-H8674), en anglais, cherchez par numéro Strong, par exemple H7965.':
      'Plus 8,674 Strong lexicon entries (H1-H8674), in English, search by Strong number, for example H7965.',
  'Plus 8 674 entrées du lexique de Strong en hébreu (H1-H8674) et 5 523 en grec (G1-G5624), en anglais, cherchez par numéro Strong, par exemple H7965 ou G26.':
      'Plus 8,674 Strong Hebrew lexicon entries (H1-H8674) and 5,523 in Greek (G1-G5624), in English, search by Strong number, for example H7965 or G26.',
  'Plus 75 866 mots du dictionnaire Littré, en français, cherchez un mot ou parcourez par lettre, sans connexion une fois la lettre chargée.':
      'Plus 75,866 words from the Littré dictionary, in French, search a word or browse by letter, offline once the letter is loaded.',
  'Dictionnaire Littré, Émile Littré, 1863-1872, texte domaine public, numérisation François Gannaz, CC-BY-SA 3.0, littre.org.':
      'Littré dictionary, Émile Littré, 1863-1872, public domain text, digitisation by François Gannaz, CC-BY-SA 3.0, littre.org.',
  'Dictionnaire Littré': 'Littré dictionary',
  'Usages dans la version King James': 'Usages in the King James Version',
  'Origine': 'Derivation',
  'Journal personnel': 'Personal journal',
  'Vos notes personnelles, pour vous seul. Elles restent sur votre appareil, elles ne sont pas envoyées au serveur et ne sont jamais partagées.':
      'Your personal notes, for you alone. They stay on your device, they are never sent to the server and never shared.',
  'Ouvrir mon journal personnel': 'Open my personal journal',
  'Vos notes personnelles, prières, gratitudes et objectifs, pour vous seul.':
      'Your personal notes, prayers, gratitudes and goals, for you alone.',

  'Félicitations, votre objectif a été atteint.':
      'Congratulations, your goal has been reached.',

  'Tous les paiements des membres': 'All member payments',
  'Quand un membre clique sur Payer, sa demande apparaît ici en attente de validation. Validez seulement après avoir contrôlé votre compte Wave, puis l’application du membre se met à jour au prochain chargement, avec la facture si le paiement est confirmé.':
      'When a member taps Pay, their request appears here pending validation. Validate only after checking your Wave account, then the member app updates on next load, with the invoice if the payment is confirmed.',
  'Confirmés': 'Confirmed',
  'Refusés': 'Refused',
  'Actualiser': 'Refresh',
  'Aucun paiement dans cette catégorie pour le moment.':
      'No payment in this category for the moment.',
  'Paiement validé côté serveur, facture générée.':
      'Payment validated on the server, invoice generated.',
  'Paiement refusé.': 'Payment refused.',
  'Le membre le verra comme refusé au prochain chargement, pas comme en attente.':
      'The member will see it as refused on next load, not as pending.',
  'Refuser ce paiement ?': 'Refuse this payment?',
  'Livres achetés': 'Books purchased',
  'Aucun livre détaillé pour ce paiement.': 'No book detail for this payment.',
  'Identifiant Wave, facultatif': 'Wave ID, optional',
  'Refusé': 'Refused',
  'Nouveau': 'New',
  'En cours': 'In progress',
  'Corrigé': 'Fixed',
  'Rouvrir': 'Reopen',
  'Choisir une période': 'Choose a period',
  'Choisissez une période': 'Choose a period',
  'Confirmer': 'Confirm',
  // Présences, phase 1, 29 oct. 2026.
  'Scanner une présence': 'Scan attendance',
  'Choisir une activité': 'Choose an activity',
  'Aucune activité sur le serveur pour le moment.':
      'No activity on the server yet.',
  'Camp': 'Camp',
  'Présent': 'Present',
  'Annulé': 'Cancelled',
  'Absent': 'Absent',
  'Caméra indisponible, saisissez le matricule ci-dessous.':
      'Camera unavailable, type the member number below.',
  'Matricule non reconnu.': 'Member number not recognised.',
  'Marquer présent': 'Mark present',
  'Scanner une autre carte': 'Scan another card',
  'Présence marquée': 'Attendance marked',
  'Présence marquée.': 'Attendance marked.',
  'Voir la liste': 'See the list',
  'Liste de présence': 'Attendance list',
  'Scanner': 'Scan',
  'Exporter CSV': 'Export CSV',
  'Exporté': 'Exported',
  'Choisir un membre': 'Choose a member',
  'Aucun membre dans votre périmètre.': 'No member in your perimeter.',
  'Présence annulée.': 'Attendance cancelled.',
  'Annuler cette présence ?': 'Cancel this attendance?',
  'Annuler cette présence': 'Cancel this attendance',
  'La présence restera visible comme annulée, elle ne sera pas effacée.':
      'The attendance will stay visible as cancelled, it will not be deleted.',
  'Aucune présence pour le moment. Scannez une carte ou ajoutez un membre à la main.':
      'No attendance yet. Scan a card or add a member by hand.',
  'Aucune ligne à exporter.': 'Nothing to export.',
  'Matricule': 'Member number',
  'Statut': 'Status',
  'Date et heure': 'Date and time',
  'Méthode': 'Method',
  'Scan': 'Scan',
  'Manuel': 'By hand',
  'Oui': 'Yes',
  'Non': 'No',
  'Sans inscription': 'Not registered',
  'Présences': 'Attendance',
  // Prochain culte, tranche 1, 19 nov. 2026.
  'Prochain culte': 'Next service',
  'Culte': 'Service',
  'Culte dominical': 'Sunday service',
  'Je serai présent': 'I will be there',
  'Présence confirmée': 'Attendance confirmed',
  'Présence confirmée.': 'Attendance confirmed.',
  'Impossible de confirmer votre présence. Vérifiez votre connexion, puis réessayez.':
      'Could not confirm your attendance. Check your connection, then try again.',
  'Impossible d’annuler votre présence. Vérifiez votre connexion, puis réessayez.':
      'Could not cancel your attendance. Check your connection, then try again.',
  'Définir le prochain culte et voir ses présents.':
      'Set the next service and see who is coming.',
  'Définissez le prochain culte : il apparaîtra sur l’accueil des membres.':
      'Set the next service: it will appear on the members’ home.',
  'Nom du culte': 'Service name',
  'Date du culte': 'Service date',
  'Choisir une date': 'Pick a date',
  'Choisir une heure': 'Pick a time',
  'Lieu du culte': 'Service place',
  'Structure (tous)': 'Structure (all)',
  'Une date est nécessaire.': 'A date is required.',
  'Culte enregistré.': 'Service saved.',
  'Culte retiré.': 'Service removed.',
  'Retirer le culte': 'Remove the service',
  'Impossible d’enregistrer ce culte. Vérifiez votre connexion, puis réessayez.':
      'Could not save this service. Check your connection, then try again.',
  'Impossible de retirer ce culte. Vérifiez votre connexion, puis réessayez.':
      'Could not remove this service. Check your connection, then try again.',
  'Voir la liste des présents': 'See who is coming',
  'présents': 'attending',
  'Membres': 'Members',
  'Cotisations': 'Contributions',
  'Journal d’audit': 'Audit log',
  'Lecture seule : cette liste ne permet ni de créer, ni de modifier un membre.':
      'Read only: this list cannot create or edit a member.',
  'Dernier paiement': 'Last payment',
  'Aucun paiement de cotisation.': 'No contribution payment.',
  'Confirmée': 'Confirmed',
  'En attente': 'Pending',
  // Témoignages, compositeur unique, 21 nov. 2026.
  'Écris ton témoignage, avec une photo, une vidéo ou un audio si tu veux. Il sera visible dans le fil seulement après validation par le Bureau.':
      'Write your testimony, with a photo, a video or an audio if you want. It will appear in the feed only after validation by the Bureau.',
  'Écris ton témoignage': 'Write your testimony',
  'Audio': 'Audio',
  'Enregistrement audio': 'Audio recording',
  'Photo trop volumineuse : 5 Mo au plus.': 'Photo too large: 5 MB at most.',
  'Vidéo trop longue : 60 secondes au plus.':
      'Video too long: 60 seconds at most.',
  'Audio trop volumineux : 10 Mo au plus.': 'Audio too large: 10 MB at most.',
  'Audio trop long : 5 minutes au plus.': 'Audio too long: 5 minutes at most.',
  'Impossible de choisir le média.': 'Could not pick the media.',
  'Impossible de choisir l’audio.': 'Could not pick the audio.',
  'Impossible de lire cette photo.': 'Could not read this photo.',
  'Impossible de lire cet audio.': 'Could not play this audio.',
  'Témoignage': 'Testimony',
  // Chaîne de prière en direct, 21 nov. 2026, tranche 1.
  // « Annuler » existe déjà plus haut, pas de doublon.
  'Chaîne de prière': 'Prayer chain',
  // Programme du camp et cellules, 21 nov. 2026.
  'Programme du camp': 'Camp programme',
  'Programme disponible en ligne seulement, pour un camp publié.':
      'Programme available online only, for a published camp.',
  'Cellules disponibles en ligne seulement, pour un établissement publié.':
      'Cells available online only, for a published establishment.',
  'Cellules': 'Cells',
  'Nouvelle cellule': 'New cell',
  'Modifier la cellule': 'Edit the cell',
  'Nom de la cellule': 'Cell name',
  'Jour de la semaine': 'Day of the week',
  'Assigner une personne': 'Assign a person',
  'Assigner': 'Assign',
  'Personne assignée.': 'Nobody assigned.',
  'Cette semaine': 'This week',
  'Cette semaine seulement': 'This week only',
  'Annulée cette semaine': 'Cancelled this week',
  'Aucune cellule pour cet établissement. La structure les crée.':
      'No cell for this establishment. The structure creates them.',
  'Aucun créneau pour ce camp. La structure renseigne le programme.':
      'No slot for this camp. The structure fills in the programme.',
  'Ajouter un créneau': 'Add a slot',
  'Nouveau créneau': 'New slot',
  'Modifier le créneau': 'Edit the slot',
  'Supprimer ce créneau ?': 'Delete this slot?',
  'Supprimer cette cellule ?': 'Delete this cell?',
  'Appliquer le modèle ?': 'Apply the template?',
  'Appliquer le modèle du Word': 'Apply the Word template',
  'Appliquer': 'Apply',
  'Renseignez le titre.': 'Enter the title.',
  // Présence au culte, tranches 2 à 5, 21 nov. 2026.
  'facultatif': 'optional',
  'Temps forts': 'Highlights',
  'Ajouter un temps fort': 'Add a highlight',
  'Nouveau temps fort': 'New highlight',
  'Modifier le temps fort': 'Edit the highlight',
  'Supprimer ce temps fort ?': 'Delete this highlight?',
  'Aucun temps fort publié pour ce camp.':
      'No highlight published for this camp.',
  'Retirer la photo': 'Remove the photo',
  'J’aime': 'Like',
  'Commenter': 'Comment',
  'commentaire': 'comment',
  'commentaires': 'comments',
  'Aucun commentaire pour le moment.': 'No comment yet.',
  'Écrire un commentaire': 'Write a comment',
  'Supprimer ce commentaire': 'Delete this comment',
  'Mon mur': 'My wall',
  // Mur des membres, refonte totale, tranche 1, carte 176.
  'Mur des membres': 'Members wall',
  'Aucune publication pour le moment.': 'No posts yet.',
  // Mur des membres, refonte totale, tranche 2, carte 174.
  'Écrire quelque chose…': 'Write something…',
  'Publication publiée.': 'Post published.',
  'Impossible de charger le mur.': 'Unable to load the wall.',
  'Impossible de publier.': 'Unable to publish.',
  'Photo trop volumineuse.': 'Photo too large.',
  'Supprimer cette publication ?': 'Delete this post?',
  'La publication disparaîtra pour tous les membres.':
      'The post will disappear for all members.',
  'Publication supprimée.': 'Post deleted.',
  'Impossible de supprimer la publication.': 'Unable to delete the post.',
  'Enseignements, actualités, camps et témoignages':
      'Teachings, news, camps and testimonies',
  'Aucune activité pour le moment.': 'No activity yet.',
  'Impossible de charger Mon mur.': 'Unable to load My wall.',
  'Impossible de partager cet élément.': 'Unable to share this item.',
  'En storie': 'To story',
  'Verset publié en storie.': 'Verse posted to story.',
  'Impossible de publier le verset en storie.':
      'Unable to post the verse to story.',
  'Renseignez le nom.': 'Enter the name.',
  'Heures invalides : la fin doit être après le début.':
      'Invalid times: the end must be after the start.',
  'Heure invalide.': 'Invalid time.',
  'Heure': 'Time',
  'Aucun type': 'No type',
  'Rôle': 'Role',
  'Note': 'Note',
  'Programme du camp de votre enfant': "Your child's camp programme",
  'Programme des camps': 'Camp programmes',
  'Aucun camp pour cet enfant.': 'No camp for this child.',
  'Une heure de prière par jour, un membre par créneau.':
      'One hour of prayer a day, one member per slot.',
  'couvertes sur 24': 'covered out of 24',
  'Un membre par créneau, un créneau par membre et par jour.':
      'One member per slot, one slot per member per day.',
  'Libre': 'Free',
  'Ton créneau, touche pour le libérer.': 'Your slot, tap to release it.',
  'Libérer ce créneau ?': 'Release this slot?',
  'Ton créneau redeviendra libre pour un autre membre.':
      'Your slot will become free for another member.',
  'Libérer': 'Release',
  'Créneau pris. Merci pour ta prière.':
      'Slot booked. Thank you for your prayer.',
  'Créneau libéré.': 'Slot released.',
  // Refonte d'après la maquette, 21 nov. 2026.
  'Nuit': 'Night',
  'Matin': 'Morning',
  'Après-midi': 'Afternoon',
  'Soir': 'Evening',
  'Couvert': 'Covered',
  'Créneau libre': 'Free slot',
  'Votre créneau': 'Your slot',
  'Engagé': 'Committed',
  'Règle': 'Rule',
  'Fonctionnement': 'How it works',
  "J'ai compris": 'Got it',
  "M'inscrire": 'Sign me up',
  'Déplacer ici': 'Move here',
  'Libérer le créneau': 'Free the slot',
  "Aujourd'hui": 'Today',
  'Demain': 'Tomorrow',
  'Hier': 'Yesterday',
  'Dans {n} jours': 'In {n} days',
  'Il y a {n} jours': '{n} days ago',
  'Vous': 'You',
  'Jour précédent': 'Previous day',
  'Jour suivant': 'Next day',
  'Pour assurer une couverture continue de 24 heures dans la prière, la règle suivante s’applique :':
      'To keep 24 hours of continuous prayer, this rule applies:',
  'Réserver {heure} ?': 'Book {heure}?',
  'Vous vous engagez à prier durant le créneau de {heure} pour le {date}.':
      'You commit to pray during the {heure} slot on {date}.',
  'Inscription confirmée pour {heure} !': 'Signed up for {heure}!',
  'Déplacer votre créneau ?': 'Move your slot?',
  'La règle limite à un créneau par jour. Voulez-vous déplacer votre engagement de {ancien} vers {nouveau} ?':
      'The rule allows one slot per day. Do you want to move your commitment from {ancien} to {nouveau}?',
  'Créneau déplacé à {heure} !': 'Slot moved to {heure}!',
  'Libérer votre créneau ?': 'Free your slot?',
  'Ce créneau est déjà couvert par {prenom}.':
      'This slot is already covered by {prenom}.',
  'Ce jour est passé, lecture seule.': 'This day is past, read only.',
  'Encore {n} créneaux disponibles aujourd’hui.':
      '{n} slots still available today.',
  'Encore {n} créneaux disponibles ce jour-là.':
      '{n} slots still available that day.',
  'Encore 1 créneau disponible aujourd’hui.': '1 slot still available today.',
  'Encore 1 créneau disponible ce jour-là.': '1 slot still available that day.',
  'Tous les créneaux sont couverts.': 'All slots are covered.',
  // Défis de prière 7 jours, Carnet de Promesses et demandes de
  // prière avec suivi, 21 nov. 2026, tranches 1 à 3 de l'audit
  // du 17 nov. « Annuler », « Créer », « Supprimer » et
  // « Enregistrer » existent déjà plus haut, pas de doublon.
  'Défis de prière': 'Prayer challenges',
  '7 jours de prière en groupe, un rappel chaque matin.':
      '7 days of group prayer, a reminder every morning.',
  'Nouveau défi': 'New challenge',
  'Nouveau défi de prière': 'New prayer challenge',
  'Titre du défi': 'Challenge title',
  'Début :': 'Start:',
  '7 jours, un rappel chaque matin à 6 h pendant le défi.':
      '7 days, a reminder every morning at 6 a.m. during the challenge.',
  'Défi créé.': 'Challenge created.',
  'Aucun défi de prière pour le moment. Crée le premier, 7 jours, un rappel chaque matin à 6 h.':
      'No prayer challenge yet. Create the first one, 7 days, a reminder every morning at 6 a.m.',
  'participants': 'members',
  'Rejoindre ce défi': 'Join this challenge',
  'Tu participes à ce défi. Rappel chaque matin à 6 h.':
      'You joined this challenge. Reminder every morning at 6 a.m.',
  'Jour coché. Continue comme ça.': 'Day checked. Keep going.',
  'Carnet de Promesses': 'Book of Promises',
  'Tes promesses, pour toi seulement.': 'Your promises, for you only.',
  'Nouvelle promesse': 'New promise',
  'Note personnelle': 'Personal note',
  'Texte du verset, si la Bible ne l’affiche pas':
      'Verse text, if the Bible does not show it',
  'Promesse enregistrée.': 'Promise saved.',
  'Promesse supprimée.': 'Promise deleted.',
  'Supprimer cette promesse ?': 'Delete this promise?',
  'Ton carnet est vide. Enregistre une promesse, sa référence, ta note, et le texte vient de ta Bible quand elle est disponible.':
      'Your book is empty. Save a promise, its reference, your note, and the text comes from your Bible when available.',
  'Demandes de prière': 'Prayer requests',
  'Envoie une demande, suis son statut.': 'Send a request, follow its status.',
  'Nouvelle demande de prière': 'New prayer request',
  'Ta demande': 'Your request',
  'Envoyer': 'Send',
  'Demande envoyée. Le Bureau te répondra ici.':
      'Request sent. The office will answer you here.',
  'Tu n’as envoyé aucune demande de prière.':
      'You have not sent any prayer request.',
  'Aucune demande de prière pour le moment.': 'No prayer request yet.',
  'Mes demandes': 'My requests',
  'Toutes les demandes': 'All requests',
  'Suivi de la demande': 'Request follow-up',
  'Note de suivi': 'Follow-up note',
  'Note du Bureau :': 'Office note:',
  'Changer le statut': 'Change the status',
  'ouvert': 'open',
  'en cours': 'in progress',
  'exaucée': 'answered',
  // Parrainage jusqu'au baptême et culte en direct avec replay
  // chapitré, 21 nov. 2026, tranches 4 et 5 de l'audit du 17
  // nov. « Annuler », « Choisir », « Créer », « Supprimer »,
  // « en cours », « En direct », « Regarder » et « Chapitre »
  // existent déjà plus haut, pas de doublon.
  'Parrainage': 'Mentorship',
  'Ton parrain, tes filleuls, jusqu’au baptême.':
      'Your mentor, your mentees, until baptism.',
  'Mon parrain': 'My mentor',
  'Mes filleuls': 'My mentees',
  'Aucun parrain pour le moment.': 'No mentor yet.',
  'Aucun filleul pour le moment.': 'No mentee yet.',
  'Désigner un parrain': 'Assign a mentor',
  'Parrain': 'Mentor',
  'Filleul': 'Mentee',
  'Désigner ce parrain': 'Assign this mentor',
  'Parrain désigné.': 'Mentor assigned.',
  'Marquer le baptême': 'Mark the baptism',
  'Baptême marqué. Parrainage clos.': 'Baptism marked. Mentorship closed.',
  'Baptisé le': 'Baptised on',
  'baptisé': 'baptised',
  'Tous les parrainages': 'All mentorships',
  'Aucun parrainage pour le moment.': 'No mentorship yet.',
  'Culte en direct': 'Live service',
  'Culte à venir': 'Upcoming service',
  'Direct et replays chapitrés.': 'Live and chaptered replays.',
  'Nouveau culte': 'New service',
  'Titre du culte': 'Service title',
  'Date :': 'Date:',
  'Lien du direct': 'Live link',
  'Lien du replay': 'Replay link',
  'Les liens sont fournis par la structure.':
      'The links are provided by the church.',
  'Culte créé.': 'Service created.',
  'Nouveau chapitre': 'New chapter',
  'Titre du chapitre': 'Chapter title',
  'Début (mm:ss)': 'Start (mm:ss)',
  'Chapitre ajouté.': 'Chapter added.',
  'Chapitre supprimé.': 'Chapter deleted.',
  'Statut changé.': 'Status changed.',
  'Regarder en direct': 'Watch live',
  'Replay': 'Replay',
  'Replays': 'Replays',
  'Aucun culte en direct ni programmé pour le moment.':
      'No live or scheduled service yet.',
  'Impossible de lire ce replay.': 'Could not play this replay.',
  'Chapitres': 'Chapters',
  'Aucun chapitre pour ce replay.': 'No chapter for this replay.',
  'Ajouter un chapitre': 'Add a chapter',
  // Réactions « Amen », entraide entre membres et parcours
  // Bible 1 an, 21 nov. 2026, tranches 6 à 8 de l'audit du
  // 17 nov. « Titre », « Description », « Publier »,
  // « Annuler », « En cours », « Jour », « Marquer lu »,
  // « Catégorie » et « Un membre » existent déjà plus haut,
  // pas de doublon.
  'Entraide entre membres': 'Mutual help between members',
  'Offres et demandes entre membres.': 'Offers and requests between members.',
  'Offres': 'Offers',
  'Demandes': 'Requests',
  'Nouvelle publication': 'New post',
  'Nouvelle offre d’entraide': 'New help offer',
  'Nouvelle demande d’entraide': 'New help request',
  'Marquer résolue': 'Mark as resolved',
  'Contacter l’auteur': 'Contact the author',
  'Aucune offre d’entraide pour le moment. Publie la première.':
      'No help offer yet. Publish the first one.',
  'Aucune demande d’entraide pour le moment. Publie la première.':
      'No help request yet. Publish the first one.',
  'Publication créée.': 'Post created.',
  'Publication marquée résolue.': 'Post marked as resolved.',
  'Ouverte': 'Open',
  'Résolue': 'Resolved',
  'Conversation impossible pour le moment.':
      'Conversation unavailable right now.',
  'Parcours Bible 1 an': 'One-year Bible journey',
  'Toute la Bible en 1 an, quelques chapitres par jour.':
      'The whole Bible in 1 year, a few chapters a day.',
  'Toute la Bible en 1 an, quelques chapitres par jour, dans l’ordre.':
      'The whole Bible in 1 year, a few chapters a day, in order.',
  'Toute la Bible en 1 an, quelques chapitres par jour, dans l’ordre. Touchez un jour pour lire, puis marquez-le comme lu.':
      'The whole Bible in 1 year, a few chapters a day, in order. Tap a day to read, then mark it as read.',
  'Votre progression': 'Your progress',
  'Badges de lecture': 'Reading badges',
  'Voir les 365 jours': 'See all 365 days',
  '7 jours': '7 days',
  '30 jours': '30 days',
  '100 jours': '100 days',
  '365 jours': '365 days',
  'Plan terminé': 'Plan completed',
  'Lu': 'Read',
  'Ouvrir le parcours Bible 1 an': 'Open the one-year Bible journey',
  'Aucun badge de lecture pour le moment.': 'No reading badge yet.',
  'badge de lecture': 'reading badge',
  'badges de lecture': 'reading badges',
  'badge de lecture gagné': 'reading badge earned',
  'badges de lecture gagnés': 'reading badges earned',
  'Aucune': 'None',
  'Toutes les présences de votre périmètre, les plus récentes d’abord.':
      'All attendance in your perimeter, most recent first.',
  'Aucune présence pour le moment.': 'No attendance yet.',
  'Par': 'By',
  'Présence scannée': 'Attendance scanned',
  'Présence ajoutée à la main': 'Attendance added by hand',
  'Présence rétablie': 'Attendance restored',
  'Présence annulée': 'Attendance cancelled',
  'Qui a marqué, ajouté ou annulé une présence, et quand. Réservé à l’administrateur général.':
      'Who marked, added or cancelled an attendance, and when. General administrator only.',
  'Qui a marqué, ajouté ou annulé une présence, et quand.':
      'Who marked, added or cancelled an attendance, and when.',
  'Aucune entrée dans le journal pour le moment.': 'No entry in the log yet.',
  'Page séparée du scan de paiement : le QR de la carte marque la présence.':
      'Separate from the payment scan page: the card QR marks attendance.',
  'Inscrits pré-remplis, ajout manuel, annulation, export CSV.':
      'Pre-filled registrants, manual add, cancellation, CSV export.',
  'Liste en lecture seule de votre périmètre.':
      'Read-only list of your perimeter.',
  'Statut confirmé ou en attente, depuis les paiements existants.':
      'Confirmed or pending status, from existing payments.',
  // Anniversaires et messages saisonniers, 29 oct. 2026. Octobre
  // Rose reste tel quel : c'est le nom de la campagne.
  'Date de naissance': 'Date of birth',
  'Pour recevoir un message le jour de ton anniversaire.':
      'To receive a message on your birthday.',
  'Effacer': 'Clear',
  'Date de naissance non enregistrée sur le serveur : vérifiez votre connexion, puis réessayez.':
      'Date of birth not saved on the server: check your connection, then try again.',
  'Anniversaires': 'Birthdays',
  'Anniversaires du jour et du mois, jour et mois seulement, jamais l’année ni l’âge.':
      'Birthdays today and this month, day and month only, never the year or the age.',
  'Anniversaires du jour et du mois, jour et mois seulement. Aucune année de naissance, aucun âge n’est jamais affiché.':
      'Birthdays today and this month, day and month only. No birth year or age is ever shown.',
  'Aujourd’hui': 'Today',
  'Aucun anniversaire aujourd’hui.': 'No birthday today.',
  'Ce mois-ci': 'This month',
  'Aucun autre anniversaire ce mois-ci.': 'No other birthday this month.',
  'Fêtes de fin d’année': 'End of year celebrations',
  'Nouvelle année': 'New year',
  'Rentrée': 'Back to school',
  // Mot de passe temporaire, 29 oct. 2026.
  'Mot de passe oublié ?': 'Forgot your password?',
  'Saisis l’e-mail de ton compte : un code à 6 chiffres, valable 30 minutes, te sera envoyé.':
      'Enter your account email: a 6-digit code, valid for 30 minutes, will be sent to you.',
  'Sans e-mail sur ton compte, contacte la structure : un administrateur général te remettra un mot de passe temporaire.':
      'If your account has no email, contact the structure: a general administrator will give you a temporary password.',
  'Saisis le code reçu par e-mail, puis ton nouveau mot de passe.':
      'Enter the code received by email, then your new password.',
  'Code à 6 chiffres': '6-digit code',
  'Saisis un e-mail valide.': 'Enter a valid email.',
  'Si un compte est associé à cet e-mail, un code a été envoyé.':
      'If an account is linked to this email, a code has been sent.',
  'Serveur injoignable. Vérifie ta connexion, puis réessaie.':
      'Server unreachable. Check your connection, then try again.',
  'Envoyer le code': 'Send the code',
  'Renvoyer le code': 'Resend the code',
  'Un nouveau code a été envoyé.': 'A new code has been sent.',
  'Saisis le code à 6 chiffres reçu par e-mail.':
      'Enter the 6-digit code received by email.',
  'Mot de passe changé': 'Password changed',
  'Connecte-toi avec ton nouveau mot de passe.':
      'Log in with your new password.',
  'Changer mon mot de passe': 'Change my password',
  'Contacte la structure : un administrateur général te remettra un mot de passe temporaire, valable 24 heures, à changer à ta première connexion. Aucun e-mail n’est envoyé.':
      'Contact the structure: a general administrator will give you a temporary password, valid for 24 hours, to change at your first login. No email is sent.',
  'Compris': 'Understood',
  'Mot de passe oublié': 'Forgotten password',
  'Générer un mot de passe temporaire ?': 'Generate a temporary password?',
  'Générer': 'Generate',
  'Mot de passe temporaire': 'Temporary password',
  'Ce mot de passe ne s’affichera plus après fermeture. Transmets-le en personne ou par appel, puis touche J’ai transmis. L’ancien mot de passe ne fonctionne plus, et ce temporaire est valable 24 heures.':
      'This password will not be shown again after closing. Pass it on in person or by phone call, then tap I passed it on. The old password no longer works, and this temporary password is valid for 24 hours.',
  'Copié.': 'Copied.',
  'Secret copié.': 'Secret copied.',
  'J’ai transmis, effacer': 'I passed it on, clear it',
  'Choisis un membre, puis génère un mot de passe temporaire à lui transmettre hors application. Son ancien mot de passe cessera de fonctionner dès la génération.':
      'Pick a member, then generate a temporary password to pass on outside the app. Their old password will stop working as soon as it is generated.',
  'Rechercher par nom ou matricule': 'Search by name or member number',
  'Aucun membre trouvé.': 'No member found.',
  'Accès réservé à l’administrateur général.':
      'Reserved for the general administrator.',
  'Nouveau mot de passe': 'New password',
  'Tu t’es connecté avec un mot de passe temporaire. Choisis un nouveau mot de passe pour continuer. L’ancien ne fonctionne plus.':
      'You logged in with a temporary password. Choose a new password to continue. The old one no longer works.',
  'Nouveau mot de passe (au moins 8 caractères)':
      'New password (at least 8 characters)',
  'Confirmer le nouveau mot de passe': 'Confirm the new password',
  'Le nouveau mot de passe doit avoir au moins 8 caractères.':
      'The new password must be at least 8 characters.',
  'Les deux mots de passe ne correspondent pas.':
      'The two passwords do not match.',
  'Serveur injoignable. Vérifiez votre connexion, puis réessayez.':
      'Server unreachable. Check your connection, then try again.',
  'Choisir ce mot de passe': 'Use this password',
  'Mot de passe oublié d’un membre': 'A member’s forgotten password',
  'Génère un mot de passe temporaire, affiché une seule fois, à transmettre hors application.':
      'Generate a temporary password, shown only once, to pass on outside the app.',
  // Retour en haut, case « Rester connecté » et autorisations du
  // premier lancement, 29 oct. 2026.
  'Rester connecté': 'Stay signed in',
  'Rester connecté sur cet appareil, sans retaper ton mot de passe à chaque ouverture.':
      'Stay signed in on this device, without retyping your password at every opening.',
  'Bienvenue': 'Welcome',
  'Pour que tout fonctionne du premier coup, l’application a besoin de trois autorisations sur ce téléphone. Android ne permet pas de les demander pendant l’installation, c’est donc ici qu’elles se demandent.':
      'So everything works right away, the app needs three permissions on this phone. Android does not allow asking for them during installation, so they are asked here.',
  // Page de bienvenue des autorisations, carte 71 : une seule
  // autorisation, les notifications. La version Android n'avait
  // pas de traduction anglaise, ajoutée ici avec la version iOS,
  // 7 nov. 2026, sinon le texte restait en français en anglais.
  'Pour recevoir tes rappels, l’application a besoin d’une seule autorisation au lancement : les notifications. Android ne permet pas de la demander pendant l’installation, c’est donc ici qu’elle se demande.':
      'To receive your reminders, the app needs a single permission at launch: notifications. Android does not allow asking for it during installation, so it is asked here.',
  'Pour recevoir tes rappels, l’application a besoin d’une seule autorisation au lancement : les notifications. iOS ne permet pas de la demander pendant l’installation, c’est donc ici qu’elle se demande.':
      'To receive your reminders, the app needs a single permission at launch: notifications. iOS does not allow asking for it during installation, so it is asked here.',
  'Tu peux les refuser : l’application les redemandera au moment de l’utilisation, ou tu pourras les activer dans les réglages du téléphone.':
      'You can refuse them: the app will ask again when you use the feature, or you can enable them in the phone settings.',
  'Appareil photo': 'Camera',
  'Scanner le QR de la carte de membre et les présences aux activités.':
      'Scan the member card QR code and attendance at activities.',
  'Photos et médias': 'Photos and media',
  'Enregistrer ta carte et ton badge dans la galerie, et choisir ta photo de profil.':
      'Save your card and badge to the gallery, and choose your profile photo.',
  'Verset du jour chaque matin à 7 h, anniversaires, rappels de cotisation et alertes de paiement.':
      'Daily verse every morning at 7 a.m., birthdays, contribution reminders and payment alerts.',
  'À demander': 'Not requested',
  'Autorisée': 'Granted',
  'Refusée': 'Denied',
  'Refusée définitivement': 'Permanently denied',
  'Autoriser': 'Allow',
  'Ouvrir les réglages': 'Open settings',
  'Tout demander': 'Request all',
  'Passer': 'Skip',
  'Continuer': 'Continue',
  // Annonces audio, 29 oct. 2026.
  'Annonces audio': 'Audio announcements',
  'Annonce audio': 'Audio announcement',
  'Nouvelle annonce audio': 'New audio announcement',
  'Texte court': 'Short text',
  'Retirer cette annonce ?': 'Remove this announcement?',
  'L’annonce disparaîtra pour tous les membres.':
      'The announcement will disappear for all members.',
  'Annonce retirée pour tous les membres.':
      'Announcement removed for all members.',
  'Aucune annonce audio publiée pour le moment.':
      'No audio announcement published yet.',
  'Annonce publiée, visible sur l’accueil des membres.':
      'Announcement published, visible on members’ home.',
  'Réservé à l’administrateur général.':
      'Reserved for the general administrator.',
  'Connectez-vous au serveur pour publier une annonce pour tous les membres.':
      'Connect to the server to publish an announcement for all members.',
  'Ajoutez un fichier audio ou un lien audio.':
      'Add an audio file or an audio link.',
  'Le titre est requis.': 'A title is required.',
  'Audios courts pour les membres : mise à jour ou fonctionnement. Cartes sur l’accueil, disparition après écoute ou sur X.':
      'Short audios for members: updates or how things work. Cards on home, gone after listening or on X.',
  'Visible sur l’accueil jusqu’à écoute ou fermeture avec le X, ou retrait ici.':
      'Visible on the home until listened to or dismissed with the X, or removed here.',
  'Visible sur l’accueil des membres connectés, sur téléphone seulement, jusqu’à fermeture avec le X, ou retrait ici.':
      'Visible on connected members’ home, phone only, until dismissed with the X, or removed here.',
  // Programmation façon Facebook, 30 oct. 2026.
  'Publication': 'Publication',
  'Publication immédiate. Sans date choisie, l’élément apparaît tout de suite pour les membres.':
      'Immediate publication. Without a chosen date, the item appears right away for members.',
  'Programmer une date et une heure': 'Schedule a date and time',
  'Changer la date et l’heure': 'Change the date and time',
  'Publier immédiatement': 'Publish immediately',
  'Choisissez une date de publication': 'Choose a publication date',
  'Choisissez une heure de publication': 'Choose a publication time',
  // Carte 107, 8 nov. 2026 : dates au format de l'inscription.
  'Date du rapport': 'Report date',
  'Choisissez une date.': 'Choose a date.',
  'Choisissez des dates valides.': 'Choose valid dates.',
  'Date de naissance (JJ/MM/AAAA, facultative)':
      'Date of birth (DD/MM/YYYY, optional)',
  'Programmer cette annonce': 'Schedule this announcement',
  'Programmer': 'Schedule',
  'Annonce publiée immédiatement.': 'Announcement published immediately.',
  'Annonce programmée pour le': 'Announcement scheduled for',
  'Actualité programmée pour le': 'News scheduled for',

  'Voir la carte': 'See the card',
  'Imprimer': 'Print',
  'Toutes les cartes': 'All cards',
  'Badges d’un camp': 'Camp badges',
  'Badges imprimables des inscrits à un camp, plusieurs par page.':
      'Printable badges for camp registrants, several per page.',
  'Exporter les fiches (CSV)': 'Export member sheets (CSV)',
  'Fiches imprimables': 'Printable sheets',
  'Fiches des membres': 'Member sheets',
  'Quel camp ?': 'Which camp?',
  'Aucun camp publié.': 'No camp published.',
  'Aucun inscrit pour ce camp.': 'No registrant for this camp.',
  'Imprimer les badges': 'Print badges',
  'Tous les établissements': 'All establishments',
  'Périmètre': 'Scope',
  'Préparation des cartes…': 'Preparing cards…',
  'Préparation des fiches…': 'Preparing sheets…',
  'Préparation des badges…': 'Preparing badges…',
  'Préparation': 'Preparation',
  'Aucune carte à imprimer.': 'No card to print.',
  'Fiches exportées.': 'Sheets exported.',
  'Carte téléchargée.': 'Card downloaded.',
  'Téléphone': 'Phone',
  'E-mail': 'Email',
  'Inscrit le': 'Registered on',
  'Valide jusqu’au': 'Valid until',
  'Cotisation': 'Contribution',
  'Cotisation de': 'Contribution for',
  'Impossible de préparer les badges.': 'Could not prepare badges.',
  'Badges non préparés': 'Badges not prepared',
  'Badge PNG': 'Badge PNG',
  'Badge JPG': 'Badge JPG',
  'Administrateur': 'Administrator',
  'Vérification officielle': 'Official verification',
  'Bâtir ensemble pour un impact durable':
      'Building together for lasting impact',
  'Membre': 'Member',
  'Membre introuvable.': 'Member not found.',
  'Partager le verset du jour': 'Share the verse of the day',
  'Partager le verset': 'Share the verse',
  'Partager en carte': 'Share as a card',
  'Partager la méditation': 'Share the meditation',
  'Méditation du jour': 'Meditation of the day',
  'Impossible de créer l’image du verset.': 'Unable to create the verse image.',
  'Impossible de créer l’image de la méditation.':
      'Unable to create the meditation image.',
  'Impossible de partager l’image du verset.':
      'Unable to share the verse image.',
  'Impossible de partager l’image de la méditation.':
      'Unable to share the meditation image.',
  'Impossible de télécharger l’image du verset.':
      'Unable to download the verse image.',
  'Impossible de télécharger l’image de la méditation.':
      'Unable to download the meditation image.',
  'Sur le web, WhatsApp reçoit l’image directement si votre navigateur sait partager un fichier, sinon elle est téléchargée : joignez-la dans la conversation.':
      'On the web, WhatsApp receives the image directly if your browser can share a file, otherwise it is downloaded: attach it in the conversation.',
  'Image téléchargée.': 'Image downloaded.',
  'Image enregistrée dans Téléchargements.': 'Image saved to Downloads.',
  'Image enregistrée dans la galerie.': 'Image saved to the gallery.',
  'Image téléchargée, joignez-la dans WhatsApp.':
      'Image downloaded, attach it in WhatsApp.',
  'Impossible d’ouvrir WhatsApp.': 'Unable to open WhatsApp.',
  'Sur le web, WhatsApp télécharge l’image : joignez-la dans la conversation.':
      'On the web, WhatsApp downloads the image: attach it in the conversation.',
  'WhatsApp : choisissez WhatsApp dans la liste pour envoyer l’image.':
      'WhatsApp: choose WhatsApp in the list to send the image.',
  'Taux de présence': 'Attendance rate',
  'Aucun inscrit pour le moment.': 'No registrations yet.',
  'Certificat': 'Certificate',
  'Impossible de créer le certificat.': 'Unable to create the certificate.',
  'Liste': 'List',
  'Calendrier': 'Calendar',
  'Mois en cours': 'Current month',
  'Camps sans date précise': 'Camps without a set date',
  'Activités des établissements': 'School activities',
  'Aucun camp ce jour.': 'No camp on this day.',
  'Défi de la semaine': 'Weekly challenge',
  'Participation comptée pour le défi de la semaine.':
      'Participation counted for the weekly challenge.',
  'Déjà comptée cette semaine.': 'Already counted this week.',
  'Vous n’avez pas encore joué cette semaine.':
      'You have not played yet this week.',
  'Classement de la semaine': 'This week’s ranking',
  'Seule la première partie de la semaine compte.':
      'Only the first game of the week counts.',
  'Moyenne': 'Average',
  'Participants': 'Players',
  'Aucun joueur cette semaine.': 'No players this week.',
  'Semaine du': 'Week of',
  'Votre score compté': 'Your counted score',
  'Voir le défi de la semaine': 'See the weekly challenge',
  'Impossible de charger le classement. Vérifiez votre connexion, puis réessayez.':
      'Unable to load the ranking. Check your connection, then try again.',
  'Impossible de charger cette page. Vérifiez votre connexion, puis réessayez.':
      'Unable to load this page. Check your connection, then try again.',
  'Votre score ne compte pour aucun établissement.':
      'Your score does not count toward any establishment.',
  'Paiement en 6 fois': 'Payment in 6 instalments',
  'versements payés sur 6': 'instalments paid out of 6',
  'Déjà payé': 'Already paid',
  'Reste à payer': 'Remaining to pay',
  'Total': 'Total',
  'Versement en attente de validation': 'Instalment awaiting validation',
  'sur 6': 'out of 6',
  'Payer le versement suivant': 'Pay the next instalment',
  'Versement': 'Instalment',
  'Le pass sera généré quand la totalité sera payée.':
      'The pass will be generated once the full amount is paid.',
  'Voir mes versements': 'See my instalments',
  'Versement du camp': 'Camp instalment',
  'Payer la totalité en une fois': 'Pay the full amount at once',
  'Paiement du camp en une fois': 'One-time camp payment',
  'Paiement en attente de validation': 'Payment awaiting validation',
  'Paiement en une fois': 'One-time payment',
  'Serveur injoignable. Paiement non enregistré.':
      'Server unreachable. Payment not recorded.',
  'Offrir ce camp': 'Gift this camp',
  // Lot 6, 11 déc. 2026 : programme dans le détail du camp,
  // inscription pour plusieurs personnes en six échéances.
  'Programme': 'Schedule',
  'Gérer le programme': 'Manage the schedule',
  'Règlement intérieur du camp': 'Camp rules',
  'À lire avant le camp.': 'Read before the camp.',
  'Nombre de personnes': 'Number of people',
  'personnes': 'people',
  'Bénéficiaire': 'Beneficiary',
  'Tarif par personne': 'Price per person',
  'Total estimé': 'Estimated total',
  'Total du plan': 'Plan total',
  'Reste à valider': 'Remaining to validate',
  'Prochaine échéance': 'Next instalment',
  'Échéance': 'Instalment',
  'échéances de': 'instalments of',
  '6 échéances de': '6 instalments of',
  'Payer l’échéance': 'Pay instalment',
  'Plan pour': 'Plan for',
  'Les six échéances sont validées.': 'All six instalments are validated.',
  'don en attente de compte': 'gift awaiting an account',
  'inscrits': 'registered',
  'places': 'places',
  'pour vous': 'for you',
  'reste': 'remaining',
  'vous': 'you',
  'Connectez-vous comme membre pour vous inscrire.':
      'Sign in as a member to register.',
  'Connectez-vous comme membre pour payer une échéance.':
      'Sign in as a member to pay an instalment.',
  'Chaque bénéficiaire doit être une personne distincte.':
      'Each beneficiary must be a different person.',
  'Indiquez le nom du bénéficiaire.': 'Enter the beneficiary name.',
  'Indiquez le numéro ou l’e-mail du bénéficiaire.':
      'Enter the beneficiary phone number or email.',
  'Numéro invalide.': 'Invalid phone number.',
  'Chaque personne supplémentaire reçoit ce camp offert. Son inscription sera à son nom, vous payez en six échéances.':
      'Each extra person receives this camp as a gift. Their registration will be in their name, you pay in six instalments.',
  'Le paiement se fait en 6 échéances, le pass est disponible après la validation complète. Aucun montant n’est payé avant validation.':
      'Payment is in 6 instalments, the pass is available after full validation. No amount is paid before validation.',
  'Le paiement se fait en 6 échéances seulement, sans paiement en une fois. Chaque bénéficiaire est inscrit à son nom et reçoit une notification. Son pass sera disponible après la validation complète. Si un bénéficiaire est déjà inscrit, le plan couvre son reste à payer, le total exact du serveur peut donc être inférieur. Si un bénéficiaire n’est pas encore membre, le don reste en attente sur son numéro ou son e-mail.':
      'Payment is in 6 instalments only, with no one-time payment. Each beneficiary is registered in their own name and receives a notification. Their pass will be available after full validation. If a beneficiary is already registered, the plan covers their remaining balance, so the exact server total may be lower. If a beneficiary is not a member yet, the gift stays pending on their phone number or email.',
  'Chaque pass sera disponible après la validation complète. Aucun montant n’est payé avant validation.':
      'Each pass will be available after full validation. No amount is paid before validation.',
  'Chaque pass sera disponible après la validation complète. Une demande en attente n’est pas un paiement payé.':
      'Each pass will be available after full validation. A pending request is not a paid payment.',
  'Badge disponible après la validation complète du paiement.':
      'Badge available after full payment validation.',
  'Votre badge sera disponible après la validation complète du paiement. Aucun montant n’est payé avant validation.':
      'Your badge will be available after full payment validation. No amount is paid before validation.',
  'Demandes en attente gardées. Reprenez cette échéance quand vous voulez, sans doublon.':
      'Pending requests kept. Resume this instalment whenever you want, with no duplicate.',
  'demande(s), une par personne': 'request(s), one per person',
  'Si la personne est déjà inscrite, le don couvre son reste à payer.':
      'If the person is already registered, the gift covers their remaining balance.',
  'Nom du bénéficiaire': 'Beneficiary name',
  'Numéro ou e-mail du bénéficiaire': 'Beneficiary phone number or email',
  'Message pour le bénéficiaire (facultatif)':
      'Message for the beneficiary (optional)',
  'Le bénéficiaire recevra son pass dès que la structure aura validé votre paiement.':
      'The beneficiary will receive their pass once the structure has validated your payment.',
  'Continuer vers le paiement': 'Continue to payment',
  'Indiquez le nom et le numéro ou l’e-mail du bénéficiaire.':
      'Enter the beneficiary name and phone number or email.',
  'Serveur injoignable. Don non enregistré.':
      'Server unreachable. Gift not recorded.',
  'Don de camp': 'Camp gift',
  'Taille du texte': 'Text size',
  'Petite': 'Small',
  'Normale': 'Normal',
  'Grande': 'Large',
  'Très grande': 'Very large',
  'Normale, grande ou très grande, pour toute l’application.':
      'Normal, large or very large, for the whole app.',
  'Choisissez la taille du texte de toute l’application. Le réglage s’applique tout de suite et reste gardé sur cet appareil, pour vos prochaines ouvertures.':
      'Choose the text size for the whole app. The setting applies right away and stays saved on this device, for your next openings.',
  'Aperçu : la Bible, les enseignements, les annonces et tous les écrans suivent la taille choisie ici.':
      'Preview: the Bible, the teachings, the announcements and all screens follow the size chosen here.',
  'Petite, normale, grande ou très grande, pour la Bible, le verset du jour et le quiz.':
      'Small, normal, large or very large, for the Bible, the verse of the day and the quiz.',
  'Choisissez la taille du texte de lecture. La taille actuelle est le niveau Normale.':
      'Choose the reading text size. The current size is the Normal level.',
  'Exemple de texte de lecture.': 'Reading text sample.',
  'Les boutons et les libellés gardent leur taille, seule la lecture change.':
      'Buttons and labels keep their size, only reading text changes.',
  'Réduire la taille du texte': 'Decrease text size',
  'Agrandir la taille du texte': 'Increase text size',
  'Don de camp reçu': 'Camp gift received',
  'Don pour': 'Gift for',
  'Tableau de bord': 'Dashboard',
  'Paiements en attente de validation': 'Payments awaiting validation',
  'Événements publiés': 'Published events',
  'Responsables au Bureau': 'Board members',
  'Livres au catalogue': 'Books in the catalogue',
  'Exemple de texte à cette taille.': 'Sample text at this size.',
  'Choisissez la taille du texte de lecture. Le réglage s’applique tout de suite et reste gardé sur cet appareil, pour vos prochaines ouvertures.':
      'Choose the reading text size. The setting applies at once and stays saved on this device, for your next openings.',
  'Aperçu : la Bible, les enseignements, les annonces et les écrans de lecture suivent la taille choisie ici. Les boutons et les libellés gardent leur taille.':
      'Preview: the Bible, teachings, announcements and reading screens follow the size chosen here. Buttons and labels keep their size.',
  'Petite, normale, grande ou très grande, pour la lecture : Bible, verset du jour et quiz.':
      'Small, normal, large or very large, for reading: Bible, verse of the day and quiz.',
  'Nommer un administrateur d’établissement ou le révoquer.':
      'Appoint a school administrator or revoke one.',
  'Administrateurs': 'Administrators',
  'Nommer': 'Appoint',
  'Révoquer': 'Revoke',
  'Révoquer cet administrateur ? Il redeviendra simple membre.':
      'Revoke this administrator? They will become a regular member again.',
  'Administrateur nommé.': 'Administrator appointed.',
  'Administrateur révoqué.': 'Administrator revoked.',
  // Carte 75, 7 nov. 2026 : fonctions clés d'administrateur.
  'Fonction clé': 'Key role',
  'Quelle fonction clé ?': 'Which key role?',
  'Administrateur d’établissement, toutes les actions de son établissement':
      'Establishment administrator, all actions for their establishment',
  'Modérateur': 'Moderator',
  'Éditeur': 'Editor',
  'Trésorier': 'Treasurer',
  'Fonction clé modifiée.': 'Key role updated.',
  'Changer la fonction': 'Change the role',
  'Cette fonction clé ne permet pas cette action.':
      'This key role does not allow this action.',
  'Seul l’administrateur général nomme les administrateurs. Une fonction clé restreint l’écriture, jamais la lecture de son établissement.':
      'Only the general administrator appoints administrators. A key role restricts writing, never reading their establishment.',
  'Modérateur : présences, liste d’attente, nouveaux membres.':
      'Moderator: attendance, waiting list, new members.',
  'Éditeur : actualités, documents, rapports, activités.':
      'Editor: news, documents, reports, activities.',
  'Responsable : tout cela, plus plannings, matériel, suivis et attestations, sans l’argent.':
      'Manager: all of that, plus schedules, equipment, follow-ups and certificates, without money.',
  'Trésorier : valider un paiement et enregistrer une cotisation, rien d’autre.':
      'Treasurer: validate a payment and record a contribution, nothing else.',
  'Aucun membre pour le moment.': 'No member yet.',
  'Vue large pour ordinateur, chiffres réels et accès rapide aux pages existantes.':
      'Wide view for computers, real figures and quick access to existing pages.',
  'Vue d’ensemble de votre périmètre, avec les chiffres réels du serveur.':
      'Overview of your scope, with real figures from the server.',
  'paiements confirmés': 'confirmed payments',
  'à valider': 'to validate',
  'Membres du périmètre': 'Members in your scope',
  'Camps publiés': 'Published camps',
  'Chiffre indisponible pour le moment.': 'Figure unavailable for the moment.',
  'Derniers paiements en attente': 'Latest pending payments',
  'Aucun paiement en attente.': 'No payment pending.',
  'Ouvrir la validation': 'Open validation',
  'La validation se fait dans l’Espace structure, après contrôle du paiement reçu.':
      'Validation happens in the Structure space, after checking the payment received.',
  'Voir les membres': 'See members',
  'Prochains anniversaires': 'Upcoming birthdays',
  'Aucun anniversaire aujourd’hui ni ce mois-ci.':
      'No birthday today or this month.',
  'Voir les anniversaires': 'See birthdays',
  'Camps à venir': 'Upcoming camps',
  'Voir les camps': 'See camps',
  'Chargement du tableau de bord…': 'Loading the dashboard…',
  'Liste indisponible pour le moment.': 'List unavailable for the moment.',
  'Un membre apparaît quand il ouvre l’application.':
      'A member appears when they open the app.',
  'Camps publiés sur le serveur, dans votre périmètre.':
      'Camps published on the server, in your scope.',
  'pour': 'for',
  'de': 'from',
  'Importer des membres': 'Import members',
  'Créer des comptes en masse depuis un fichier CSV, avec rapport ligne par ligne.':
      'Create accounts in bulk from a CSV file, with a line-by-line report.',
  'Exports complets': 'Full exports',
  'Membres, paiements, présences et inscriptions par camp, au format CSV.':
      'Members, payments, attendance and camp registrations, as CSV.',
  'Format du fichier CSV': 'CSV file format',
  'Le fichier utilise le point-virgule comme séparateur, avec une première ligne d’en-têtes.':
      'The file uses semicolons as separators, with a header row first.',
  'Nom complet (obligatoire)': 'Full name (required)',
  'Téléphone ou Email (au moins un des deux)':
      'Phone or Email (at least one of the two)',
  'Établissement (nom exact, ou vide)': 'Establishment (exact name, or empty)',
  'Fonction (parmi la liste, ou vide pour Membre)':
      'Role (from the list, or empty for Member)',
  'Date de naissance (AAAA-MM-JJ, facultative)':
      'Birth date (YYYY-MM-DD, optional)',
  'Établissements connus': 'Known establishments',
  'La ligne d’exemple du modèle est fictive, supprimez-la avant d’importer.':
      'The template example row is fictitious, delete it before importing.',
  'Un membre déjà existant (téléphone ou e-mail) est ignoré, jamais écrasé.':
      'An already existing member (phone or email) is skipped, never overwritten.',
  'Votre périmètre : seules les lignes de votre établissement seront importées.':
      'Your scope: only rows for your establishment will be imported.',
  'Télécharger le modèle': 'Download the template',
  'Modèle téléchargé.': 'Template downloaded.',
  'Choisir un fichier CSV': 'Choose a CSV file',
  'lignes prêtes à importer': 'rows ready to import',
  'Importer ces membres': 'Import these members',
  'Import en cours…': 'Importing…',
  'Le fichier est vide.': 'The file is empty.',
  'Les en-têtes ne correspondent pas au modèle attendu.':
      'The headers do not match the expected template.',
  'Aucune ligne à importer.': 'No rows to import.',
  'Le fichier dépasse 500 lignes.': 'The file exceeds 500 rows.',
  'Import terminé.': 'Import finished.',
  'Rapport téléchargé.': 'Report downloaded.',
  'Télécharger le rapport (CSV)': 'Download the report (CSV)',
  'Les temporaires ne s’affichent qu’ici, transmettez-les hors application.':
      'Temporary passwords only show here, pass them on outside the app.',
  'Importé': 'Imported',
  'Ignoré': 'Skipped',
  'Rejeté': 'Rejected',
  'Ligne': 'Row',
  'Motif': 'Reason',
  'Exporter les membres du périmètre': 'Export members in scope',
  'Exporter les paiements du périmètre': 'Export payments in scope',
  'Exporter les présences du camp': 'Export camp attendance',
  'Exporter les inscriptions du camp': 'Export camp registrations',
  'Choisissez un camp pour les exports par camp.':
      'Choose a camp for camp exports.',
  'Aucune donnée à exporter.': 'No data to export.',
  'Export téléchargé.': 'Export downloaded.',
  'Les listes serveur sont plafonnées (membres 500, paiements 200).':
      'Server lists are capped (members 500, payments 200).',
  'Aucune donnée médicale dans ces exports.':
      'No medical data in these exports.',
  'Pass disponible': 'Pass available',
  'Paiement en cours': 'Payment in progress',
  'Date d’inscription': 'Registration date',
  'Export en cours…': 'Exporting…',
  'Nom complet invalide.': 'Invalid full name.',
  'Un téléphone ou un e-mail est requis.':
      'A phone number or an email is required.',
  'Téléphone invalide.': 'Invalid phone number.',
  'E-mail invalide.': 'Invalid email.',
  'Date de naissance invalide.': 'Invalid birth date.',
  'Fonction inconnue.': 'Unknown role.',
  'Établissement inconnu.': 'Unknown establishment.',
  'Cet établissement ne fait pas partie de votre périmètre.':
      'This establishment is outside your scope.',
  'Déjà existant.': 'Already exists.',
  'Déjà existant dans ce fichier.': 'Already exists in this file.',
  'Mode projection': 'Projection mode',
  'Diapositives plein écran pour une assemblée : verset du jour, camps et actualités, rien que du contenu public.':
      'Full screen slides for an assembly: verse of the day, camps and news, public content only.',
  'Plein écran': 'Full screen',
  'Quitter': 'Exit',
  'Précédent': 'Previous',
  'Suivant': 'Next',
  'Aucun contenu à projeter pour le moment.': 'No content to project for now.',
  'Certains contenus n’ont pas pu être chargés.':
      'Some content could not be loaded.',
  'Le plein écran n’est pas disponible dans ce navigateur.':
      'Full screen is not available in this browser.',
  // Vitrine d’accueil visiteur, 1er nov. 2026 : écran d’accueil de
  // l’application quand aucun compte n’est connecté. Données en
  // direct (verset, camps, établissements, actualités) ou renvois
  // vers les écrans existants, jamais de contenu figé inventé.
  'Une structure, une Bible, un chemin.': 'One structure, one Bible, one path.',
  'une Bible,': 'one Bible,',
  'Carte de membre, lecture de la Bible, quiz, camps, enseignements et librairie, réunis dans une seule application.':
      'Member card, Bible reading, quiz, camps, teachings and library, brought together in one application.',
  'Ouvrir l’application': 'Open the application',
  // Redirection site vers application, 12 déc. 2026.
  'Ouvrir dans l’application': 'Open in the application',
  'Ouvrir l’app': 'Open the app',
  'Rester sur le site': 'Stay on the website',
  'Ouvrir le camp dans l’application': 'Open the camp in the application',
  'Ouvrir le direct dans l’application':
      'Open the live stream in the application',
  'Ouvrir la carte dans l’application': 'Open the card in the application',
  'Ouvrir le verset dans l’application': 'Open the verse in the application',
  'Ouvrir l’accueil dans l’application':
      'Open the home page in the application',
  'Voir ce qu’elle contient': 'See what it contains',
  'Accès membre': 'Member access',
  'Un verset nouveau chaque jour, dans l’application.':
      'A new verse every day, in the application.',
  'Tout ce qui nourrit la foi, dans une seule application.':
      'Everything that feeds faith, in one application.',
  'Une même application pour lire, prier, apprendre, s’inscrire et soutenir la structure. Le contenu est publié par la structure et mis à jour en direct.':
      'One application to read, pray, learn, register and support the structure. Content is published by the organization and updated live.',
  'La Bible complète, dans deux traductions, avec recherche, favoris et lecture audio.':
      'The complete Bible, in two translations, with search, favorites and audio reading.',
  'Un parcours de lecture guidé, jour après jour, pour progresser dans la foi.':
      'A guided reading journey, day after day, to grow in faith.',
  'Confier un sujet en privé, par courriel, sans publication.':
      'Share a prayer request privately, by email, with nothing published.',
  'Musiques et enseignements publiés par la structure, à écouter dans l’application.':
      'Music and teachings published by the organization, to listen to in the application.',
  'S’inscrire à un camp ou à une retraite, recevoir son pass et son badge.':
      'Register for a camp or retreat, and receive a pass and badge.',
  'Les livres publiés par la structure, à lire après achat.':
      'Books published by the organization, to read after purchase.',
  'Votre carte de membre, avec photo, matricule et validité.':
      'Your member card, with photo, number and validity.',
  'Camps, actualités et établissements, en direct.':
      'Camps, news and establishments, live.',
  'Ce que la structure publie dans l’application, visible ici aussi. L’inscription et le pass numérique se font dans l’application, après connexion.':
      'What the organization publishes in the application, visible here too. Registration and the digital pass happen in the application, after sign-in.',
  'Prochain camp': 'Next camp',
  'Actualité': 'News',
  'Les activités par école, dans l’application.':
      'Activities by school, in the application.',
  'Les camps et retraites de la structure, dans l’application.':
      'The structure camps and retreats, in the application.',
  'Les camps et retraites de la structure : inscription et pass d’accès.':
      'The structure camps and retreats: registration and access pass.',
  'Publier un document pour toute la structure ou pour votre établissement.':
      'Publish a document for the whole structure or for your establishment.',
  'Car de la structure': 'Structure bus',
  'Les actualités de la structure, dans l’application.':
      'Structure news, in the application.',
  'Participation :': 'Participation:',
  'Testez ce que vous savez de la Bible.':
      'Test what you know about the Bible.',
  'Le quiz complet couvre 21 personnages, du plus connu au plus discret. Chaque partie se joue dans l’application.':
      'The full quiz covers 21 characters, from the best known to the least known. Each game is played in the application.',
  'Lancer le quiz complet': 'Start the full quiz',
  'Lire, chercher, écouter.': 'Read, search, listen.',
  'La Bible complète, dans deux traductions, avec un verset différent à chaque ouverture de l’application. Chaque chapitre peut aussi être écouté.':
      'The complete Bible, in two translations, with a different verse each time the application opens. Every chapter can also be listened to.',
  'Dans toute la Bible': 'Across the whole Bible',
  'Intégré à la lecture': 'Built into reading',
  'Chapitres déjà consultés': 'Chapters already read',
  'Traductions': 'Translations',
  'Recherche': 'Search',
  'Hors connexion': 'Offline',
  'Ouvrir la Bible': 'Open the Bible',
  'Donner, simplement.': 'Give, simply.',
  'Chaque paiement est clair : le montant exact s’affiche avant de payer, et la facture suit une fois le paiement confirmé.':
      'Every payment is clear: the exact amount shows before you pay, and the receipt follows once the payment is confirmed.',
  'Choisir': 'Choose',
  'Le montant, libre ou guidé par l’appel.':
      'The amount, free or guided by the appeal.',
  'Préciser': 'Specify',
  'Le destinataire, camp, don ou cotisation.':
      'The recipient: camp, gift or contribution.',
  'Demander': 'Ask',
  'Un lien de paiement, au montant exact.':
      'A payment link, for the exact amount.',
  'Recevoir': 'Receive',
  'La facture, une fois le paiement confirmé.':
      'The receipt, once the payment is confirmed.',
  'Faire un don dans l’application': 'Give in the application',
  'FCFA par mois, cotisation de membre': 'FCFA per month, member contribution',
  'de validité pour la carte de membre': 'of validity for the member card',
  'Une association chrétienne, créée en 2019 en Côte d’Ivoire, pour la jeunesse et les communautés qui en ont le plus besoin.':
      'A Christian association, created in 2019 in Côte d’Ivoire, for young people and the communities that need it most.',
  'Formation spirituelle': 'Spiritual formation',
  'Enseignements, prière et lecture de la Bible, pour grandir dans la foi.':
      'Teachings, prayer and Bible reading, to grow in faith.',
  'Milieu scolaire': 'School life',
  'Agir contre les grossesses en milieu scolaire et accompagner les élèves.':
      'Acting against pregnancies in schools and supporting pupils.',
  'Réinsertion': 'Reintegration',
  'Accompagner les jeunes en dépendance vers une vie nouvelle.':
      'Supporting young people in addiction toward a new life.',
  'Scolarisation': 'Schooling',
  'Aider des enfants défavorisés à aller à l’école et à y rester.':
      'Helping disadvantaged children go to school and stay there.',
  'Association chrétienne à but non lucratif, fondée en 2019 en Côte d’Ivoire.':
      'Christian non-profit association, founded in 2019 in Côte d’Ivoire.',
  'Application': 'Application',
  'Menu': 'Menu',
  'Sujet de prière, dans l’application': 'Prayer request, in the application',
  'Qui sommes-nous': 'About us',
  'Voir ce camp': 'See this camp',
  'Voir les actualités': 'See the news',
  'Voir les établissements': 'See the establishments',
  // Écran d'ouverture APK, 1er nov. 2026.
  'Bienvenue sur': 'Welcome to',
  'Une structure chrétienne unie pour prier, apprendre et partager la foi.':
      'A Christian structure united to pray, learn and share the faith.',
  'La création de la carte est un paiement unique de 1 000 FCFA, par Wave, ou par PayPal pour la diaspora, non obligatoire pour utiliser l’application.':
      'Card creation is a one-off payment of 1,000 FCFA, by Wave, or by PayPal for the diaspora, not required to use the app.',
  // Tranche carte de membre, 4 nov. 2026 : Wave et PayPal, espèces en complément.
  'Contribution par Wave ou PayPal': 'Contribution by Wave or PayPal',
  'Espace Membre': 'Member space',
  'Notifications de paiement et de cotisation':
      'Payment and contribution notifications',
  'Aucune notification de paiement ou de cotisation pour le moment.':
      'No payment or contribution notification for the moment.',
  'Voir toutes les notifications': 'See all notifications',
  'Orange Money n’est plus proposé': 'Orange Money is no longer offered',
  'Orange Money n’est plus proposé : votre demande reste visible pour la structure, ou refaites une demande par Wave ou PayPal.':
      'Orange Money is no longer offered: your request stays visible to the organisation, or create a new request by Wave or PayPal.',
  'La carte n’apparaîtra qu’après validation du paiement par la structure, après contrôle de son compte.':
      'The card will only appear after the organisation validates the payment, after checking its account.',
  'Contacts affichés avec accord.': 'Contacts shown with consent.',
  'Déjà un compte ?': 'Already have an account?',
  'Rejoindre': 'Join',
  'En direct': 'Live',
  'À venir': 'Upcoming',
  'Terminée': 'Ended',
  'Bientôt': 'Soon',
  'Date à confirmer': 'Date to be confirmed',
  'Planifier': 'Schedule',
  'Description (facultatif)': 'Description (optional)',
  'Le titre, la date et l’heure sont requis.':
      'Title, date and time are required.',
  'Action prise': 'Action taken',
  'Activité existante': 'Existing activity',
  'Activité libre': 'Free activity',
  'Activité liée': 'Linked activity',
  'Ajouter une dépense': 'Add an expense',
  'Après validation, le rapport reste modifiable par un administrateur, avec une trace, mais il ne sera jamais supprimé.':
      'After validation, the report stays editable by an administrator, with a trace, but it is never deleted.',
  'Aucun rapport pour ce mois.': 'No report for this month.',
  'Aucun établissement précis': 'No specific establishment',
  'Autre': 'Other',
  'Brouillon': 'Draft',
  'Catégorie': 'Category',
  'Chaque dépense demande un libellé et un montant positif.':
      'Each expense needs a label and a positive amount.',
  'Choisir l’orateur parmi les membres': 'Choose the speaker from the members',
  'Choisir un orateur': 'Choose a speaker',
  'Cocher les présents': 'Tick the people present',
  'Compté par': 'Counted by',
  'Date': 'Date',
  'Date du rapport (AAAA-MM-JJ)': 'Report date (YYYY-MM-DD)',
  'Dépenses': 'Expenses',
  'Dépenses (FCFA)': 'Expenses (FCFA)',
  'Dépenses du jour, en option': 'Expenses of the day, optional',
  'Enregistrer le rapport': 'Save the report',
  'Impossible de valider le rapport.': 'Could not validate the report.',
  'Impossible d’enregistrer le rapport.': 'Could not save the report.',
  'Incident': 'Incident',
  'Incident signalé': 'Incident reported',
  'La date doit être au format AAAA-MM-JJ.':
      'The date must use the YYYY-MM-DD format.',
  'Le montant de l’offrande doit être un nombre positif.':
      'The offering amount must be a positive number.',
  'Le nombre de participants doit être un nombre positif.':
      'The number of participants must be a positive number.',
  'Matériel': 'Equipment',
  'Modifier le rapport': 'Edit the report',
  'Montant (FCFA)': 'Amount (FCFA)',
  'Montant de l’offrande (FCFA)': 'Offering amount (FCFA)',
  'Net': 'Net',
  'Net (FCFA)': 'Net (FCFA)',
  'Nom de la personne qui a compté': 'Name of the person who counted',
  'Nom de l’activité libre': 'Free activity name',
  'Nombre de participants': 'Number of participants',
  'Non précisé': 'Not specified',
  'Nouveau rapport': 'New report',
  'Observations libres': 'Free observations',
  'Offrande': 'Offering',
  'Offrande (FCFA)': 'Offering (FCFA)',
  'Offrande du jour': 'Offering of the day',
  'Offrandes': 'Offerings',
  'Personnes concernées': 'People concerned',
  'Présences reprises.': 'Attendance recovered.',
  'Présents cochés': 'People ticked as present',
  'Présents, en option': 'People present, optional',
  'Rapport du jour, offrande, dépenses et incidents, par mois et par établissement.':
      'Daily report, offering, expenses and incidents, by month and by establishment.',
  'Rapport enregistré.': 'Report saved.',
  'Rapport validé, toute modification est journalisée.':
      'Report validated, every change is logged.',
  'Rapport validé.': 'Report validated.',
  'Rapports exportés.': 'Reports exported.',
  'Rapports journaliers': 'Daily reports',
  'Reprendre les présences scannées': 'Recover the scanned attendance',
  'Retirer cette dépense': 'Remove this expense',
  'Section séparée, réservée à l’administration, jamais visible par les membres.':
      'Separate section, for administrators only, never visible to members.',
  'Seuls les rapports de votre établissement sont affichés.':
      'Only the reports of your establishment are shown.',
  'Suivi demandé': 'Follow-up requested',
  'Terminé': 'Done',
  'Thème': 'Theme',
  'Totaux du mois, pour la trésorerie': 'Month totals, for the treasury',
  'Transport': 'Transport',
  'Type d’incident': 'Incident type',
  'Un rapport validé reste modifiable par un administrateur, avec une trace, mais il n’est jamais supprimé.':
      'A validated report stays editable by an administrator, with a trace, but it is never deleted.',
  'Valider ce rapport': 'Validate this report',
  'Valider ce rapport ?': 'Validate this report?',
  'Vide, le nombre est rempli par les présences scannées, si une activité est liée. Sinon, saisissez le nombre à la main.':
      'When empty, the number is filled from the scanned attendance, if an activity is linked. Otherwise, type the number by hand.',
  'Votre établissement sera appliqué par le serveur.':
      'Your establishment will be applied by the server.',
  'Afficher': 'Show',
  'Classe': 'Class',
  'Résultat': 'Result',
  'Changer': 'Change',
  'Admis': 'Passed',
  'Ajourné': 'Failed',
  'Trimestre 1': 'Term 1',
  'Trimestre 2': 'Term 2',
  'Trimestre 3': 'Term 3',
  'Année scolaire': 'School year',
  'Département scolaire': 'School department',
  'À accompagner': 'To support',
  'Moyenne annuelle': 'Annual average',
  'Moyennes par trimestre, classes d’examen et alertes, par établissement.':
      'Term averages, exam classes and alerts, by establishment.',
  'Les moyennes sont saisies par un responsable de la structure, jamais par le membre lui-même. Elles ne sont visibles que dans ce périmètre, jamais sur une carte ni sur un mur.':
      'Averages are entered by an organisation manager, never by the member. They are only visible within this scope, never on a card or a wall.',
  'Seuls les suivis de votre établissement sont affichés.':
      'Only the follow-ups of your establishment are shown.',
  'Membres du Bureau seulement': 'Bureau members only',
  'Nouveau suivi': 'New follow-up',
  'Suivis exportés.': 'Follow-ups exported.',
  'suivis à accompagner, avec une moyenne en dessous de 10 sur 20.':
      'follow-ups to support, with an average below 10 out of 20.',
  '1 suivi à accompagner, avec une moyenne en dessous de 10 sur 20.':
      '1 follow-up to support, with an average below 10 out of 20.',
  'Aucun suivi pour cette année.': 'No follow-up for this year.',
  'Non noté': 'Not graded',
  'Classe d’examen': 'Exam class',
  'Type d’examen': 'Exam type',
  'Résultat d’examen': 'Exam result',
  'Modifier le suivi': 'Edit the follow-up',
  'Classe libre': 'Free class',
  'Moyenne du trimestre 1, sur 20': 'Term 1 average, out of 20',
  'Moyenne du trimestre 2, sur 20': 'Term 2 average, out of 20',
  'Moyenne du trimestre 3, sur 20': 'Term 3 average, out of 20',
  'Laissez vide un trimestre non encore noté. La moyenne annuelle se calcule quand les trois trimestres sont renseignés.':
      'Leave an ungraded term empty. The annual average is calculated when all three terms are filled in.',
  'Enregistrer le suivi': 'Save the follow-up',
  'Suivi enregistré.': 'Follow-up saved.',
  'Impossible d’enregistrer le suivi.': 'Could not save the follow-up.',
  'Choisissez d’abord un membre.': 'Choose a member first.',
  'Choisissez d’abord une classe.': 'Choose a class first.',
  'Précisez la classe libre.': 'Specify the free class.',
  'L’année scolaire est requise.': 'The school year is required.',
  'Chaque moyenne doit être entre 0 et 20.':
      'Each average must be between 0 and 20.',
  'Choisissez le type d’examen.': 'Choose the exam type.',
  'Seul un responsable saisit ces moyennes, jamais le membre lui-même. Une fiche ne se supprime pas, elle se corrige par modification.':
      'Only a manager enters these averages, never the member. A record is not deleted, it is corrected by editing.',
  'Mes résultats scolaires': 'My school results',
  'Mes moyennes par trimestre, pour moi seulement.':
      'My term averages, for me only.',
  'Ces moyennes sont saisies par un responsable de la structure, elles ne se modifient pas ici. Seules vos propres moyennes sont affichées.':
      'These averages are entered by an organisation manager, they cannot be changed here. Only your own averages are shown.',
  'Aucune moyenne enregistrée pour le moment.': 'No average recorded yet.',
  'Comptabilité mensuelle': 'Monthly accounting',
  'Synthèse pour la trésorerie, par mois et par établissement.':
      'Summary for the treasury, by month and by establishment.',
  'Seuls les lignes de votre établissement sont affichées.':
      'Only the lines of your establishment are shown.',
  'Entrées': 'Income',
  'Solde': 'Balance',
  'Dépense': 'Expense',
  'Source': 'Source',
  'Montant FCFA': 'Amount FCFA',
  'Référence ou Statut': 'Reference or Status',
  'Offrandes validées': 'Validated offerings',
  'Cotisations enregistrées': 'Recorded contributions',
  'Dépenses validées': 'Validated expenses',
  'Offrandes en brouillon': 'Draft offerings',
  'Dépenses en brouillon': 'Draft expenses',
  'Seuls les rapports validés et les paiements confirmés comptent dans les totaux. Les brouillons sont montrés à part, sans compter dans les totaux officiels.':
      'Only validated reports and confirmed payments count in the totals. Drafts are shown separately, and do not count in the official totals.',
  'Détail par catégorie': 'Breakdown by category',
  'Lignes de détail': 'Detail lines',
  'Aucune ligne pour ce mois.': 'No line for this month.',
  'Brouillons, hors totaux officiels': 'Drafts, outside the official totals',
  'Aucun brouillon pour ce mois.': 'No draft for this month.',
  'Comptabilité exportée.': 'Accounting exported.',
  'Cotisation enregistrée': 'Recorded contribution',
  'Rapport validé': 'Validated report',
  'Rapport brouillon': 'Draft report',
  'membre(s) avec à la fois un paiement de cotisation confirmé et une cotisation enregistrée pour ce mois. Les deux lignes sont gardées distinctes, rien n’est fusionné ni supprimé, à rapprocher.':
      'member(s) with both a confirmed contribution payment and a recorded contribution for this month. Both lines are kept separate, nothing is merged or deleted, to reconcile.',
  'Suivi des versements de camp': 'Camp instalment tracking',
  'Qui a payé combien sur 6, ce qui reste, le versement suivant et les pass débloqués, par camp.':
      'Who paid how much out of 6, what remains, the next instalment and the unlocked passes, by camp.',
  'Solde restant seulement': 'Outstanding balance only',
  'Inscrits en versements': 'Registered on instalments',
  'Total restant': 'Total remaining',
  'Pass débloqués': 'Unlocked passes',
  'Versements en attente': 'Pending instalments',
  'Seules les inscriptions en 6 versements sont listées. Les paiements en une fois et les dons de camp ne font pas de ligne propre, un don pour un bénéficiaire compte pour ce bénéficiaire.':
      'Only registrations on 6 instalments are listed. One-off payments and camp donations do not get their own line; a donation for a beneficiary counts for that beneficiary.',
  'Versements validés sur 6': 'Instalments validated out of 6',
  'Payé FCFA': 'Paid FCFA',
  'Restant FCFA': 'Remaining FCFA',
  'Versement suivant': 'Next instalment',
  'Montant suivant FCFA': 'Next instalment amount FCFA',
  'Versement en attente': 'Pending instalment',
  'Pass': 'Pass',
  'Débloqué': 'Unlocked',
  'Suivi des versements exporté.': 'Instalment tracking exported.',
  'Versements validés': 'Validated instalments',
  'Payé': 'Paid',
  'Pass débloqué': 'Pass unlocked',
  'Pass en attente': 'Pass pending',
  'Rappel mensuel': 'Monthly reminder',
  'Actif': 'Active',
  'Arrêté': 'Stopped',
  'Aucun versement suivant, pass débloqué.':
      'No next instalment, pass unlocked.',
  'Aucune inscription en versements pour ce camp.':
      'No instalment registration for this camp.',
  'Aucun membre avec un solde restant pour ce camp.':
      'No member with an outstanding balance for this camp.',
  'Attestations': 'Certificates',
  // Carte 106, 9 nov. 2026 : annulation non destructive des attestations.
  'Annulée': 'Cancelled',
  'Annuler cette attestation ?': 'Cancel this certificate?',
  'Cette attestation restera consultable, marquée annulée.':
      'This certificate will stay available, marked as cancelled.',
  'Attestation annulée.': 'Certificate cancelled.',
  // Carte 120, 9 nov. 2026 : attestations en vrai PDF, signature
  // dans l'application et suppression définitive.
  'Attestation téléchargée.': 'Certificate downloaded.',
  'Impossible de télécharger l’attestation.':
      'Could not download the certificate.',
  // Carte 121, 10 nov. 2026 : certificat affiché dans
  // l'application, choix télécharger ou recevoir par mail.
  'Mon certificat d’adhésion': 'My membership certificate',
  'Télécharger ou recevoir par mail': 'Download or receive by email',
  'Recevoir par mail': 'Receive by email',
  'Certificat envoyé par mail.': 'Certificate sent by email.',
  'Impossible d’envoyer le certificat par mail.':
      'Could not send the certificate by email.',
  'Attestation envoyée par mail.': 'Certificate sent by email.',
  'Attestation envoyée par mail au membre.':
      'Certificate sent to the member by email.',
  'Impossible d’envoyer l’attestation par mail.':
      'Could not send the certificate by email.',
  'Impossible d’afficher le certificat.': 'Could not display the certificate.',
  'Le visualiseur PDF n’est pas disponible sur cet appareil.':
      'The PDF viewer is not available on this device.',
  'Télécharger le certificat': 'Download the certificate',
  'Signer cette attestation': 'Sign this certificate',
  'Utiliser ma signature enregistrée': 'Use my saved signature',
  'Dessiner une nouvelle signature': 'Draw a new signature',
  'Dessinez votre signature ici pour signer cette attestation.':
      'Draw your signature here to sign this certificate.',
  'Attestation signée.': 'Certificate signed.',
  'Aucune signature enregistrée. Dessinez-la ou enregistrez-la dans Ma signature.':
      'No saved signature. Draw it or save it in My signature.',
  'Supprimer cette attestation ?': 'Delete this certificate?',
  'Cette attestation sera supprimée définitivement. Cette action est irréversible.':
      'This certificate will be permanently deleted. This action cannot be undone.',
  'Attestation supprimée.': 'Certificate deleted.',
  'Télécharger le PDF': 'Download the PDF',
  'Retour': 'Back',
  'Bénévolat et participation, modèle unique avec le monogramme officiel, délivrées par l’administration seulement.':
      'Volunteering and participation, single model with the official monogram, issued by the administration only.',
  'Une attestation délivrée reste consultable, marquée annulée si vous l’annulez. En cas d’erreur, annulez-la, supprimez-la définitivement, ou délivrez-en une nouvelle.':
      'An issued certificate stays available, marked as cancelled if you cancel it. If there is a mistake, cancel it, delete it permanently, or issue a new one.',
  'Délivrer une attestation': 'Issue a certificate',
  // Carte 95, 8 nov. 2026 : signature dessinée de l'administrateur.
  'Ma signature': 'My signature',
  'Ma signature, enregistrée': 'My signature, saved',
  'Dessinez votre signature ici.': 'Draw your signature here.',
  'Dessinez votre signature au doigt ou à la souris.':
      'Draw your signature with your finger or mouse.',
  'Signature visuelle, pour les documents internes de la structure. Ce n’est pas une signature électronique certifiée.':
      'Visual signature, for the structure’s internal documents. It is not a certified electronic signature.',
  'Signature enregistrée': 'Signature saved',
  'Nouvelle signature': 'New signature',
  'Dessinez d’abord votre signature.': 'Draw your signature first.',
  'Impossible d’enregistrer la signature.': 'Could not save the signature.',
  'Signature enregistrée.': 'Signature saved.',
  // Carte 117, 9 nov. 2026 : messages distincts de l'enregistrement.
  'Dessinez votre signature avant d’enregistrer.':
      'Draw your signature before saving.',
  'Signature illisible ou trop lourde. Redessinez-la plus simplement.':
      'Signature unreadable or too heavy. Draw it again, more simply.',
  'Signature gardée sur cet appareil seulement, envoi au serveur impossible.':
      'Signature kept on this device only, sending it to the server failed.',
  'Supprimer ma signature': 'Delete my signature',
  'Supprimer la signature enregistrée ?': 'Delete the saved signature?',
  'Signature supprimée.': 'Signature deleted.',
  'La signature enregistrée est gardée côté serveur : elle vous suit sur tous vos appareils et apparaît sur les attestations et les certificats, à la place de la ligne vide.':
      'The saved signature is kept on the server: it follows you on all your devices and appears on the certificates, in place of the blank line.',
  'Impossible de supprimer la signature pour le moment.':
      'Could not delete the signature right now.',
  'Tous les types': 'All types',
  'Aucune attestation délivrée pour le moment.': 'No certificate issued yet.',
  'Modèle unique en vrai PDF, une par attestation.':
      'Single model as a real PDF, one per certificate.',
  'L’attestation ouverte est celle du serveur, en vrai PDF. Une attestation délivrée reste consultable, marquée annulée si vous l’annulez. En cas d’erreur, annulez-la, supprimez-la définitivement, ou délivrez-en une nouvelle.':
      'The opened certificate is the server one, as a real PDF. An issued certificate stays available, marked as cancelled if you cancel it. If there is a mistake, cancel it, delete it permanently, or issue a new one.',
  'Attestation de bénévolat': 'Volunteering certificate',
  'Attestation de participation': 'Participation certificate',
  'Choisissez d’abord un type.': 'Choose a type first.',
  'Activité ou service': 'Activity or service',
  'L’activité ou le service est requis.':
      'The activity or service is required.',
  'Les dates doivent être au format AAAA-MM-JJ.':
      'Dates must use the YYYY-MM-DD format.',
  'Date de début, facultative': 'Start date, optional',
  'Date de fin, facultative': 'End date, optional',
  'Rôle ou service rendu, facultatif': 'Role or service provided, optional',
  'Délivrer l’attestation': 'Issue the certificate',
  'Impossible de délivrer l’attestation.': 'Could not issue the certificate.',
  'Seule l’administration délivre une attestation, jamais le membre lui-même. L’attestation ne porte aucune signature inventée.':
      'Only the administration issues a certificate, never the member. The certificate carries no invented signature.',
  'Mes attestations': 'My certificates',
  'Bénévolat et participation délivrés par la structure, pour moi seulement.':
      'Volunteering and participation issued by the organization, for me only.',
  'Ces attestations ont été délivrées par la structure, elles ne se créent pas ici. Seules vos propres attestations sont affichées.':
      'These certificates were issued by the organization, they are not created here. Only your own certificates are shown.',
  'Rôle ou service rendu': 'Role or service provided',
  'Du': 'From',
  'au': 'to',
  'Délivrée le': 'Issued on',
  'Planning des responsables': 'Managers planning',
  'Qui fait quoi, quel jour, avec avertissement en cas de chevauchement, jamais un blocage.':
      'Who does what, on which day, with a warning in case of overlap, never a block.',
  'Un avertissement de conflit ne bloque jamais : il signale seulement que le même responsable a déjà une activité le même jour, aux mêmes horaires ou sans horaires.':
      'A conflict warning never blocks: it only signals that the same manager already has an activity on the same day, at the same times or without times.',
  'Ajouter au planning': 'Add to the planning',
  'Tous les responsables': 'All managers',
  'Responsable': 'Manager',
  'Aucun planning pour ce mois.': 'No planning for this month.',
  'Exporter en CSV': 'Export as CSV',
  'Planning exporté.': 'Planning exported.',
  'En conflit avec': 'In conflict with',
  'Suivi des nouveaux membres': 'New members follow-up',
  'Qui est contacté, qui attend un rappel à 7 ou 30 jours, sans e-mail ni SMS automatique.':
      'Who has been contacted, who is due a reminder at 7 or 30 days, with no automatic email or SMS.',
  'Aucun contact noté': 'No contact recorded',
  'Dernier contact': 'Last contact',
  'Jours écoulés': 'Days since registration',
  'Contacté': 'Contacted',
  'Rappel 7 jours': '7-day reminder',
  'Rappel 30 jours': '30-day reminder',
  'En suivi': 'In follow-up',
  'Tous les statuts': 'All statuses',
  'Noter un contact': 'Record a contact',
  'Date du contact': 'Contact date',
  'Canal': 'Channel',
  'Appel': 'Call',
  // Appels audio et vidéo dans la messagerie, 16 nov. 2026.
  'Appel audio': 'Audio call',
  'Appel vidéo': 'Video call',
  'Appel manqué': 'Missed call',
  'Appel sans réponse': 'No answer',
  'Rappeler': 'Call back',
  'Appel entrant': 'Incoming call',
  'Appel vidéo entrant': 'Incoming video call',
  'Appel terminé': 'Call ended',
  'Appel refusé': 'Call declined',
  'Appel annulé': 'Call cancelled',
  'Pas de réponse': 'No answer',
  'La connexion a été perdue.': 'The connection was lost.',
  'L’appel n’a pas pu aboutir.': 'The call could not go through.',
  'Connexion…': 'Connecting…',
  'Appel en cours…': 'Call in progress…',
  'Muet': 'Mute',
  'Haut-parleur': 'Speaker',
  'Caméra': 'Camera',
  'Basculer': 'Switch',
  'Raccrocher': 'Hang up',
  'Plus': 'More',
  'La vidéo n’est pas disponible pendant un appel audio.':
      'Video is not available during an audio call.',
  'Accepter': 'Accept',
  'Appels': 'Calls',
  'Autorise le micro et la caméra pour appeler en vidéo.':
      'Allow the microphone and camera to make a video call.',
  'Autorise le micro pour appeler.': 'Allow the microphone to make a call.',
  'Appel introuvable ou déjà terminé.': 'Call not found or already ended.',
  'Configuration d’appel indisponible. Vérifie ta connexion, puis réessaie.':
      'Call setup unavailable. Check your connection, then try again.',
  'Ce navigateur ne peut pas démarrer l’appel. Essaie depuis l’application.':
      'This browser cannot start the call. Try from the app instead.',
  'Visite': 'Visit',
  'Message': 'Message',
  'Note, facultative': 'Note, optional',
  'Contact noté.': 'Contact recorded.',
  'Aucun nouveau membre dans votre périmètre.': 'No new member in your scope.',
  'Nouveaux membres exportés.': 'New members exported.',
  'Un rappel affiché n’envoie aucun e-mail ni SMS : c’est une liste à traiter, pas une notification automatique.':
      'A displayed reminder sends no email or SMS: it is a list to work through, not an automatic notification.',
  'La date du contact doit être au format AAAA-MM-JJ.':
      'The contact date must be in YYYY-MM-DD format.',
  'Conflit': 'Conflict',
  'Rôle ou service': 'Role or service',
  'Aucun événement': 'No event',
  'L’activité est requise.': 'The activity is required.',
  'Les heures doivent être au format HH:MM.':
      'Times must use the HH:MM format.',
  'L’heure de fin ne peut pas précéder l’heure de début.':
      'The end time cannot be before the start time.',
  'Planning enregistré.': 'Planning saved.',
  'Planning enregistré, avec un avertissement de conflit.':
      'Planning saved, with a conflict warning.',
  'Impossible d’enregistrer le planning.': 'Could not save the planning.',
  'Modifier le planning': 'Edit the planning',
  'Enregistrer le planning': 'Save the planning',
  'Heure de début, facultative': 'Start time, optional',
  'Heure de fin, facultative': 'End time, optional',
  'Rôle ou service, facultatif': 'Role or service, optional',
  'Événement, facultatif': 'Event, optional',
  'Le responsable ne se change pas en modification : créez un planning pour l’autre responsable. Un conflit signalé ne bloque jamais l’enregistrement.':
      'The manager cannot be changed when editing: create a planning entry for the other manager. A reported conflict never blocks saving.',
  'Début': 'Start',
  'Fin': 'End',
  'Liste d’attente de camp': 'Camp waiting list',
  'Places fixées par camp, file d’attente dans l’ordre d’arrivée, sans inscription ni paiement automatique.':
      'Places set per camp, waiting queue in arrival order, with no automatic registration or payment.',
  'La liste d’attente n’existe que si l’administration a fixé un nombre de places ; elle ne crée ni inscription ni paiement.':
      'The waiting list only exists when the administration has set a number of places; it creates neither registration nor payment.',
  'Capacité fixée': 'Fixed capacity',
  'Nombre de places': 'Number of places',
  'Vide pour retirer le nombre de places':
      'Leave empty to remove the number of places',
  'Fixer le nombre de places': 'Set the number of places',
  'Le nombre de places doit être un entier positif, ou vide pour le retirer.':
      'The number of places must be a positive integer, or left empty to remove it.',
  'Capacité enregistrée.': 'Capacity saved.',
  'Inscrits': 'Registered',
  'Places restantes': 'Remaining places',
  'Non fixée': 'Not set',
  'Aucune personne sur la liste d’attente pour ce camp.':
      'Nobody on the waiting list for this camp.',
  'Position': 'Position',
  'Place proposée': 'Place offered',
  'Proposer une place': 'Offer a place',
  'Place proposée, sans inscription ni paiement automatique.':
      'Place offered, with no automatic registration or payment.',
  'Rejoindre la liste d’attente': 'Join the waiting list',
  'Demande enregistrée sur la liste d’attente.':
      'Request recorded on the waiting list.',
  'Serveur injoignable. Demande non enregistrée.':
      'Server unreachable. Request not recorded.',
  'Inventaire du matériel': 'Equipment inventory',
  'Chaque matériel de la structure, son état et son lieu, sans valeur financière dans cette version.':
      'Each item of the structure equipment, its condition and its location, with no financial value in this version.',
  'Ajouter un matériel': 'Add an item',
  'Aucun matériel dans l’inventaire.': 'No item in the inventory.',
  'Quantité': 'Quantity',
  'Non précisée': 'Not specified',
  'Bon': 'Good',
  'À réparer': 'To repair',
  'Hors service': 'Out of service',
  'Tous les états': 'All conditions',
  'Catégorie, facultative': 'Category, optional',
  'Quantité, facultative': 'Quantity, optional',
  'Lieu, facultatif': 'Location, optional',
  'Aucun établissement': 'No establishment',
  'Le nom est requis.': 'The name is required.',
  'La quantité doit être un entier positif, ou vide pour ne pas la préciser.':
      'The quantity must be a positive integer, or left empty to leave it unspecified.',
  'Matériel enregistré.': 'Item saved.',
  'Impossible d’enregistrer le matériel.': 'Could not save the item.',
  'Modifier le matériel': 'Edit the item',
  'Enregistrer le matériel': 'Save the item',
  'Inventaire exporté.': 'Inventory exported.',
  'Une erreur se corrige en modifiant la fiche : aucun matériel n’est effacé dans cette version.':
      'A mistake is corrected by editing the item: no item is deleted in this version.',
  'Matériel rattaché à votre établissement.':
      'Item attached to your establishment.',
  // Présentation après inscription, 3 nov. 2026.
  'Revoir la présentation': 'Review the presentation',
  'Ta carte de membre': 'Your member card',
  'Ta carte de membre, avec ton matricule et ton QR, est dans ton profil.':
      'Your member card, with your member number and QR code, is in your profile.',
  'Le paiement unique de 1 000 FCFA par Wave n’est pas obligatoire pour utiliser l’application, et la carte complète reste masquée tant que la structure n’a pas validé ton paiement.':
      'The one-off payment of 1,000 FCFA by Wave is not required to use the app, and the full card stays hidden until the organisation has validated your payment.',
  'Les camps de la structure, avec inscription, pass et badge.':
      'The organisation’s camps, with registration, pass and badge.',
  'Inscris-toi en un formulaire : ton pass et ton badge Kairos se créent automatiquement.':
      'Register with a single form: your pass and Kairos badge are created automatically.',
  'Bible, quiz et verset du jour': 'Bible, quiz and verse of the day',
  'La Bible complète, le quiz et le verset du jour.':
      'The full Bible, the quiz and the verse of the day.',
  'Lis, cherche un passage et mets-le en favori pour le retrouver vite.':
      'Read, search for a passage and bookmark it to find it again quickly.',
  'Enseignements et librairie': 'Teachings and bookshop',
  'Les enseignements à écouter et les livres de la librairie.':
      'Teachings to listen to and books from the bookshop.',
  'Écoute un enseignement sans achat, ou achète un livre comme LE VOYAGEUR à 500 FCFA, qui ne s’ouvre qu’après la confirmation du paiement.':
      'Listen to a teaching with no purchase, or buy a book such as LE VOYAGEUR at 500 FCFA, which only opens after payment confirmation.',
  'Dons et sujets de prière': 'Donations and prayer requests',
  'Les dons et les sujets de prière privés.':
      'Donations and private prayer requests.',
  'Donne par Wave depuis la page Don, et envoie ton sujet de prière par e-mail seulement : il n’est jamais publié sur un mur, ni enregistré.':
      'Give by Wave from the Donation page, and send your prayer request by email only: it is never published on a wall, nor recorded.',
  // Rappels prière du matin et Bible non lue, 3 nov. 2026.
  'As-tu prié ce matin ?': 'Have you prayed this morning?',
  'Prends 5 minutes pour prier avant de commencer ta journée.':
      'Take 5 minutes to pray before starting your day.',
  'Confie ta journée au Seigneur avant de sortir.':
      'Entrust your day to the Lord before going out.',
  'Commence ta journée par la prière, même quelques minutes.':
      'Start your day with prayer, even for a few minutes.',
  'As-tu pris un moment pour prier aujourd’hui ?':
      'Have you taken a moment to pray today?',
  'Prier d’abord, puis commencer ta journée.':
      'Pray first, then start your day.',
  'Un moment de prière ce matin pour confier ta journée à Dieu.':
      'A moment of prayer this morning to entrust your day to God.',
  'Tu n’as pas encore lu ta Bible aujourd’hui. Prends un moment pour lire un passage.':
      'You have not read your Bible yet today. Take a moment to read a passage.',
  'Rappel de prière du matin': 'Morning prayer reminder',
  'Rappel Bible non lue': 'Unread Bible reminder',
  'Chaque matin à 6 h 30, un message varié pour prier.':
      'Every morning at 6:30 a.m., a varied message to pray.',
  'Chaque soir à 20 h, seulement si la Bible n’a pas été ouverte ce jour-là.':
      'Every evening at 8 p.m., only if the Bible has not been opened that day.',
  'Rappels locaux': 'Local reminders',
  'Sur le web, les rappels locaux n’existent pas : les notifications se trouvent dans le tiroir, Notifications.':
      'On the web, local reminders do not exist: notifications are in the drawer, Notifications.',
  // Import du Bureau, 3 nov. 2026.
  'Importer le Bureau': 'Import the Office',
  'Importer un fichier': 'Import a file',
  'Importer des responsables du Bureau depuis un fichier Word ou PDF, avec aperçu avant création.':
      'Import Office members from a Word or PDF file, with a preview before creation.',
  'Déposez une liste Word .docx avec un tableau, ou un PDF texte, 6 Mo maximum, 500 lignes maximum.':
      'Upload a Word .docx list with a table, or a text PDF, 6 MB maximum, 500 lines maximum.',
  'Colonnes attendues : N°, Nom et prénom, Fonction, Contact. Le contact peut être vide.':
      'Expected columns: No., Full name, Role, Contact. Contact may be empty.',
  'Aucun compte membre, aucune carte, aucun paiement n’est créé par cet import.':
      'No member account, no card, no payment is created by this import.',
  'Le contact n’est jamais public par défaut, même s’il figure dans le fichier.':
      'Contact is never public by default, even if it appears in the file.',
  'Un titre inconnu est gardé tel quel et signalé comme à vérifier, jamais remplacé.':
      'An unknown title is kept as is and flagged for checking, never replaced.',
  'Un PDF dont le texte n’est pas extractible sera refusé : utilisez alors le fichier Word.':
      'A PDF whose text cannot be extracted will be refused: use the Word file instead.',
  'Choisir un fichier Word ou PDF': 'Choose a Word or PDF file',
  'Analyse en cours…': 'Analysing…',
  'Aucune ligne exploitable dans ce fichier.': 'No usable line in this file.',
  'lignes à vérifier': 'lines to check',
  'Tout sélectionner': 'Select all',
  'Tout désélectionner': 'Deselect all',
  'Aucun contact': 'No contact',
  'Contact présent': 'Contact present',
  'À vérifier': 'To check',
  // Compte à rebours Kairos, 3 nov. 2026.
  'Compte à rebours': 'Countdown',
  'Jours': 'Days',
  'Heures': 'Hours',
  'Secondes': 'Seconds',
  'Le camp a commencé.': 'The camp has started.',
  'Le camp est terminé.': 'The camp has ended.',
  'Cochez au moins une ligne à importer.': 'Tick at least one line to import.',
  'Importer les lignes cochées': 'Import the ticked lines',
  'Lignes rejetées à l’analyse :': 'Lines rejected during analysis:',
  'Nom manquant ou trop long.': 'Missing or too long name.',
  'Fonction manquante ou trop longue.': 'Missing or too long role.',
  'Contact trop long.': 'Contact too long.',
  'Ligne incomplète.': 'Incomplete line.',
  'Déjà présent dans ce fichier.': 'Already present in this file.',
  'Déjà présent.': 'Already present.',
  // Restructuration comptabilité et Structure, 3 nov. 2026.
  'Comptabilité': 'Accounting',
  'Cotisations, versements de camp, scanner.':
      'Contributions, camp instalments, scanner.',
  'Scanner un paiement': 'Scan a payment',
  'Versements de camp': 'Camp instalments',
  'Validez seulement après contrôle du paiement reçu.':
      'Validate only after checking the payment received.',
  'Validé → Comptabilité. Refusé → Refusés, jamais dans les totaux.':
      'Validated → Accounting. Refused → Refused, never in the totals.',
  'Actualisé toutes les 30 s.': 'Refreshed every 30 s.',
  'Paiement refusé. Le membre est invité à refaire sa demande.':
      'Payment refused. The member is invited to submit a new request.',
  'Ce paiement refusé disparaît de la file, il ne compte jamais dans les totaux, et le membre est invité à refaire sa demande.':
      'This refused payment leaves the queue, it never counts in the totals, and the member is invited to submit a new request.',
  'Hors totaux. Le membre est invité à refaire sa demande.':
      'Outside the totals. The member is invited to submit a new request.',
  'Aucun paiement refusé.': 'No refused payment.',
  'Demande refusée. Vous pouvez refaire une demande.':
      'Request refused. You can submit a new request.',
  'Les refus ne restent visibles que 72 heures.':
      'Refusals stay visible for 72 hours only.',
  'Hors totaux. Le membre est invité à refaire sa demande. Les refus ne restent visibles que 72 heures.':
      'Outside totals. The member is invited to submit a new request. Refusals stay visible for 72 hours only.',
  'Votre établissement seulement.': 'Your establishment only.',
  'Seuls les confirmés comptent.': 'Only confirmed payments count.',
  'membres avec cotisation confirmée et enregistrée, à rapprocher.':
      'members with a confirmed and a recorded contribution, to reconcile.',
  'Par catégorie': 'By category',
  'Brouillons, hors totaux': 'Drafts, outside the totals',
  'Aucun paiement.': 'No payment.',
  'Validation des paiements réservée à l’administrateur général.':
      'Payment validation is reserved for the general administrator.',
  'Validation après contrôle du compte Wave.':
      'Validation after checking the Wave account.',
  'Dans le détail de l’opération, Historique.':
      'In the operation detail, History.',
  'Rechercher…': 'Search…',
  'Camp sur plusieurs jours': 'Multi-day camp',
  'Les refus disparaissent après 72 heures, comme dans l’historique des refus.':
      'Refusals disappear after 72 hours, as in the refusal history.',
  'Programme à venir': 'Upcoming programme',
  'Activité ajoutée en local sur cet appareil seulement. Elle sera publiée pour tous les membres quand l’établissement viendra du serveur et que vous serez connecté avec un compte administrateur.':
      'Activity added locally on this device only. It will be published for all members when the establishment comes from the server and you are signed in with an administrator account.',
  'Activité publiée sur le serveur : visible pour les membres connectés avec internet.':
      'Activity published on the server: visible to members signed in with internet.',
  'Voir mes attestations': 'See my certificates',
  // Carte 53, 6 nov. 2026 : lecteur audio, podcasts, hors ligne.
  'Podcast': 'Podcast',
  'Podcasts': 'Podcasts',
  'Musique, enseignement ou podcast ?': 'Music, teaching or podcast?',
  'Nouveau podcast': 'New podcast',
  'Modifier le podcast': 'Edit podcast',
  'Animateur': 'Host',
  'Hors ligne': 'Offline',
  'Télécharger pour écouter hors ligne': 'Download to listen offline',
  'Téléchargé, écoutable hors ligne.': 'Downloaded, listenable offline.',
  'Téléchargement impossible. Vérifiez votre connexion, puis réessayez.':
      'Download failed. Check your connection, then try again.',
  'Supprimer le téléchargement': 'Delete download',
  'Supprimer le téléchargement ?': 'Delete the download?',
  'Le fichier sera supprimé de cet appareil, le contenu reste sur le serveur.':
      'The file will be deleted from this device, the content stays on the server.',
  'Téléchargement hors ligne : en ligne seulement sur le web.':
      'Offline download: online only on the web.',
  'Reprendre à': 'Resume at',
  'Reculer de 15 secondes': 'Back 15 seconds',
  'Avancer de 15 secondes': 'Forward 15 seconds',
  'Vitesse': 'Speed',
  'Minuteur d’arrêt': 'Sleep timer',
  'Minuteur': 'Timer',
  'min': 'min',
  'minutes': 'minutes',
  'Fin de l’épisode': 'End of episode',
  'Lecture enchaînée': 'Autoplay',
  'Épisodes': 'Episodes',
  'À suivre': 'Up next',
  'Rien dans cette catégorie pour le moment.': 'Nothing in this category yet.',
  // Carte 76, 7 nov. 2026 : élections, visibles seulement pendant la période.
  'Élections': 'Elections',
  'Élection': 'Election',
  'Votez pour vos responsables, un seul vote par membre.':
      'Vote for your leaders, one vote per member.',
  'Confirmer votre vote': 'Confirm your vote',
  'Voter pour': 'Vote for',
  'Voter': 'Vote',
  'Un seul vote par membre, il ne peut pas être modifié.':
      'One vote per member, it cannot be changed.',
  'Votre vote est enregistré.': 'Your vote has been recorded.',
  'Vous avez voté pour': 'You voted for',
  'Choisissez un candidat, puis touchez Voter. Un seul vote par membre.':
      'Choose a candidate, then tap Vote. One vote per member.',
  'Aucun candidat pour le moment.': 'No candidate yet.',
  'Les résultats ne sont pas affichés pendant le vote.':
      'Results are not shown while voting is open.',
  'Aucune élection en cours. La fonctionnalité Élections n’apparaît que pendant la période décidée par la structure.':
      'No election is open. The Elections feature only appears during the period decided by the organisation.',
  'Impossible de charger l’élection. Vérifiez votre connexion, puis réessayez.':
      'Could not load the election. Check your connection, then try again.',
  'Impossible d’enregistrer votre vote. Vérifiez votre connexion, puis réessayez.':
      'Could not record your vote. Check your connection, then try again.',
  'Au': 'To',
  'Créer une élection, ajouter des candidats, voir les résultats.':
      'Create an election, add candidates, see the results.',
  'Nouvelle élection': 'New election',
  'Une seule élection à la fois : une nouvelle période ne doit pas chevaucher une élection existante.':
      'Only one election at a time: a new period must not overlap an existing election.',
  'Aucune élection créée pour le moment.': 'No election created yet.',
  'Élection introuvable.': 'Election not found.',
  'Candidats': 'Candidates',
  'candidats': 'candidates',
  'votes': 'votes',
  'voix': 'votes',
  'En tête': 'In the lead',
  'Égalité en tête entre': 'Tie in the lead between',
  'Ajouter un candidat': 'Add a candidate',
  'Par matricule, celui de sa carte de membre. Les candidats ne peuvent plus être ajoutés après le début.':
      'By matricule, the one on their member card. Candidates can no longer be added once voting has started.',
  'Matricule du candidat': 'Candidate matricule',
  'Ajouter ce candidat': 'Add this candidate',
  'Ajout…': 'Adding…',
  'Saisissez le matricule du candidat, celui de sa carte de membre.':
      'Enter the candidate matricule, the one on their member card.',
  'Candidat ajouté.': 'Candidate added.',
  'Clore l’élection maintenant': 'Close the election now',
  'Le vote s’arrête aussitôt. Les résultats restent visibles ici pour la structure.':
      'Voting stops right away. The results stay visible here for the organisation.',
  'Clore l’élection': 'Close the election',
  'Élection clôturée.': 'Election closed.',
  'Élection en cours : les candidats ne peuvent plus être ajoutés. Les résultats sont visibles ici pour la structure seulement, jamais pour les membres pendant le vote.':
      'Election in progress: candidates can no longer be added. Results are visible here for the organisation only, never for members while voting is open.',
  'Élection terminée. Les résultats ci-dessus sont ceux de la structure ; pour les annoncer aux membres, publiez une actualité.':
      'Election ended. The results above are for the organisation; to announce them to members, publish a news item.',
  'Modifier l’élection': 'Edit the election',
  'Poste': 'Position',
  'Par exemple Élection du Bureau': 'For example Bureau election',
  'Par exemple Président': 'For example President',
  'Début du vote': 'Voting starts',
  'Fin du vote': 'Voting ends',
  'Choisissez la date de début': 'Choose the start date',
  'Choisissez la date de fin': 'Choose the end date',
  'Aucune date choisie.': 'No date chosen.',
  'Choisir une date et une heure': 'Choose a date and time',
  'Le vote est ouvert du début à la fin, bornes comprises. Hors période, les membres ne voient rien.':
      'Voting is open from start to end, both included. Outside that period, members see nothing.',
  'Candidats, par matricule': 'Candidates, by matricule',
  'Le matricule est celui de la carte de membre. Le nom et la fonction affichés sont ceux du membre.':
      'The matricule is the one on the member card. The name and position shown are the member’s.',
  'Enregistrer les modifications': 'Save changes',
  'Créer l’élection': 'Create the election',
  'Élection créée.': 'Election created.',
  'Élection modifiée.': 'Election updated.',
  'Saisissez le titre de l’élection.': 'Enter the election title.',
  'Choisissez les dates de début et de fin.': 'Choose the start and end dates.',
  'La date de fin doit être après la date de début.':
      'The end date must be after the start date.',
  'Ajoutez au moins un candidat, par son matricule.':
      'Add at least one candidate, by matricule.',
  // Cartes 91 et 92, 7 nov. 2026 : suppression douce de son
  // propre compte, 30 jours pour annuler.
  'Supprimer mon compte': 'Delete my account',
  'Supprimer mon compte ?': 'Delete my account?',
  'Mot de passe': 'Password',
  'Supprimer définitivement': 'Delete permanently',
  'Ton compte est désactivé pendant 30 jours, tu peux te reconnecter pour annuler, après 30 jours tes données sont totalement effacées, paiements et audit conservés affichés compte supprimé, matricule jamais réutilisé.':
      'Your account is deactivated for 30 days, you can log back in to cancel, after 30 days your data is fully deleted, payments and audit records are kept and shown as deleted account, your matricule is never reused.',
  'Saisis ton mot de passe pour confirmer la suppression.':
      'Enter your password to confirm the deletion.',
  'Suppression demandée': 'Deletion requested',
  'Ton compte est désactivé pendant 30 jours. Tu peux annuler la suppression maintenant, ou te déconnecter.':
      'Your account is deactivated for 30 days. You can cancel the deletion now, or log out.',
  'Annuler la suppression': 'Cancel the deletion',
  'Suppression annulée. Ton compte est réactivé.':
      'Deletion cancelled. Your account is active again.',
  'Impossible de supprimer ton compte. Vérifie ta connexion, puis réessaie.':
      'Could not delete your account. Check your connection, then try again.',
  'Impossible d’annuler la suppression. Vérifie ta connexion, puis réessaie.':
      'Could not cancel the deletion. Check your connection, then try again.',
  // Carte 113, 9 nov. 2026 : playlist, tous les audios.
  // 'Lecture', 'Aucun audio' et 'Aucun audio publié pour le
  // moment.' existent déjà dans la table, pas de doublon ici.
  'Playlist': 'Playlist',
  'Tous les audios de la structure, enseignements, musiques et podcasts.':
      'All the structure’s audio: teachings, music and podcasts.',
  // Configuration de version, 16 nov. 2026 : écran de mise à jour obligatoire.
  'Mise à jour requise': 'Update required',
  'Une nouvelle version de l’application est disponible. Mets à jour pour continuer.':
      'A new version of the app is available. Update to continue.',
  'Version installée': 'Installed version',
  'Version requise': 'Required version',
  'Mettre à jour': 'Update now',
  'Aléatoire': 'Shuffle',
  // Librairie moderne, 19 nov. 2026.
  'Rechercher un titre, un auteur...': 'Search a title, an author...',
  'Nouveautés': 'New releases',
  'ouvrage disponible': 'book available',
  'ouvrages disponibles': 'books available',
  'Format numérique (PDF)': 'Digital format (PDF)',
  'Aucun livre trouvé': 'No book found',
  'Essayez un autre mot-clé ou réinitialisez les filtres.':
      'Try another keyword or reset the filters.',
  'Afficher tout le catalogue': 'Show the whole catalogue',
  'Accès immédiat après paiement': 'Immediate access after payment',
  'Fichier débloqué • Prêt à lire': 'File unlocked • Ready to read',
  'Déjà dans le panier': 'Already in the cart',
  "Lire l'ouvrage": 'Read the book',
  'Total à régler': 'Total to pay',
  'Confirmer et débloquer': 'Confirm and unlock',
  'audio': 'audio',
  'audios': 'audios',
  'enseignement': 'teaching',
  'enseignements': 'teachings',
  'musique': 'music',
  'musiques': 'music',
  'podcast': 'podcast',
  'podcasts': 'podcasts',
  // Sauvegarde de toute l'application, 20 nov. 2026.
  'Sauvegarde': 'Backup',
  'Journal, magnétophone et réglages sur votre Google Drive':
      'Journal, recorder and settings on your Google Drive',
  'Compte Google': 'Google account',
  'Aucun compte lié': 'No account linked',
  'Lier mon compte Google': 'Link my Google account',
  'Dissocier': 'Unlink',
  'Compte Google lié.': 'Google account linked.',
  'Compte Google dissocié.': 'Google account unlinked.',
  'Connexion Google annulée.': 'Google sign-in cancelled.',
  // 5 déc. 2026 : échec réel de liaison, pas une annulation.
  'La connexion Google a échoué. Réessayez.':
      'Google sign-in failed. Try again.',
  // Connexion Google, 5 déc. 2026 : sans fusion automatique.
  'Se connecter avec Google': 'Sign in with Google',
  'Un compte existe déjà avec cet e-mail.':
      'An account already exists with this email.',
  'Lier à mon compte existant': 'Link to my existing account',
  'Créer un compte séparé': 'Create a separate account',
  'À configurer : la connexion Google n’est pas encore activée.':
      'To set up: Google sign-in is not enabled yet.',
  'Saisis le mot de passe de ton compte existant pour le lier à Google.':
      'Enter the password of your existing account to link it to Google.',
  'Ton compte Google sera lié à ton compte existant.':
      'Your Google account will be linked to your existing account.',
  'Crée un compte séparé avec un autre e-mail.':
      'Create a separate account with a different email.',
  'Nom complet incomplet : écris ton prénom et ton nom.':
      'Incomplete full name: write your first and last name.',
  'Lier': 'Link',
  'ou': 'or',
  'Mot de passe de sauvegarde': 'Backup password',
  '8 caractères minimum. Sans lui, aucune restauration sur un autre téléphone.':
      'At least 8 characters. Without it, no restore on another phone.',
  'Définir le mot de passe': 'Set the password',
  'Modifier le mot de passe': 'Change the password',
  'Mot de passe trop court, 8 caractères minimum.':
      'Password too short, at least 8 characters.',
  'Mot de passe enregistré.': 'Password saved.',
  'Mot de passe impossible à enregistrer. Réessayez.':
      'Could not save the password. Try again.',
  'Dernière sauvegarde': 'Last backup',
  'Aucune sauvegarde': 'No backup yet',
  'Sauvegarder maintenant': 'Back up now',
  // 5 déc. 2026 : ligne Sauvegarde des Paramètres branchée.
  'À configurer': 'To set up',
  'Sauvegarde en cours…': 'Backing up…',
  'La liaison du compte Google n’a pas abouti.':
      'Google account linking did not complete.',
  'Restaurer': 'Restore',
  'Sauvegarde terminée.': 'Backup done.',
  'Sauvegarde impossible. Vérifiez votre connexion, puis réessayez.':
      'Backup failed. Check your connection, then try again.',
  'Restauration terminée.': 'Restore done.',
  'Restauration impossible. Vérifiez le mot de passe, puis réessayez.':
      'Restore failed. Check the password, then try again.',
  'Saisissez votre mot de passe de sauvegarde.': 'Enter your backup password.',
  'Sauvegarde automatique chaque jour quand l’application s’ouvre, journal, enregistrements et réglages chiffrés sur votre Google Drive.':
      'Automatic backup every day when the app opens, journal, recordings and settings encrypted on your Google Drive.',
  'Retrouver une sauvegarde': 'Find a backup',
  'Si vous avez déjà sauvegardé l’application sur Google Drive, liez votre compte Google pour la retrouver.':
      'If you already backed up the app on Google Drive, link your Google account to find it.',
  'Plus tard': 'Later',
  // Bandeau hors ligne, 21 nov. 2026 : toasts transitoires web et 429.
  'Serveur injoignable, nouvel essai…': 'Server unreachable, retrying…',
  'Serveur occupé, nouvel essai dans un instant…':
      'Server busy, retrying in a moment…',
  // Espace structure, lot tout conforme, 1er déc. 2026.
  'Tableau de Bord': 'Dashboard',
  'Accès rapide': 'Quick access',
  'Quotidien': 'Daily',
  'Gouvernance et réglages': 'Governance and settings',
  'Demandes de prière à suivre': 'Prayer requests to follow',
  'Aucune demande pour le moment.': 'No request for now.',
  'Espace structure, réservé aux administrateurs.':
      'Organisation space, for administrators only.',
  'Gérer les membres n’est pas disponible.': 'Manage members is not available.',
  'Encaissements, validations QR, trésorerie & journal':
      'Receipts, QR validations, treasury & journal',
  'Modifier ou supprimer une publication': 'Edit or delete a publication',
  'Inscriptions et badges du camp': 'Camp registrations and badges',
  'Présences des membres': 'Member attendance',
  'Documents de la structure': 'Organisation documents',
  'Traçabilité des actions, à confirmer':
      'Traceability of actions, to be confirmed',
  'Membres, présences et inscriptions': 'Members, attendance and registrations',
  'Exports complets : export demandé, à confirmer.':
      'Full exports: export requested, to be confirmed.',
  'Administrateurs de la structure': 'Organisation administrators',
  'Nominations des responsables': 'Officer appointments',
  'Scrutins et résultats': 'Ballots and results',
  'Liens entre parents et enfants': 'Links between parents and children',
  'Département scolaire de la structure': 'Organisation school department',
  'Accompagnement professionnel': 'Career support',
  'Membres inscrits': 'Registered members',
  'Présences ce mois': 'Attendance this month',
  'Cotisations, FCFA': 'Contributions, FCFA',
  'Inscriptions au camp': 'Camp registrations',
  'Demandes en attente': 'Pending requests',
  'écran à confirmer': 'screen to be confirmed',
  // Comptabilité, lot tout conforme, 1er déc. 2026.
  'Créer': 'Create',
  'Voir': 'View',
  'Ouvrir file': 'Open queue',
  'Refusés 72h': 'Refused · 72h',
  // 6 déc. 2026 : libellés retirés avec le bouton QR pleine
  // largeur, les anciens onglets et la carte objectif.
  // Comptabilité, 6 déc. 2026 : onglets raccourcis, zone QR.
  'Encaissements': 'Receipts',
  'États': 'Statements',
  'Créer un objectif de don': 'Create a donation goal',
  'Flux financier': 'Cash flow',
  'sur': 'of',
  'Historique complet & Export CSV': 'Full history & CSV export',
  'Ouvrir la recherche, filtres et reçus': 'Open search, filters and receipts',
  'Nouvelle opération': 'New transaction',
  'Enregistrer une recette ou une dépense': 'Record income or an expense',
  'Validations en attente': 'Pending validations',
  'Double contrôle des encaissements et dépenses':
      'Double-check of receipts and expenses',
  'Trésorerie & Comptes': 'Cash & Accounts',
  'Caisse espèces, Mobile Money & Banque': 'Cash box, Mobile Money & Bank',
  'Budgets & Départements': 'Budgets & Departments',
  'Prévu, engagé, payé et solde analytique':
      'Planned, committed, paid and analytical balance',
  'Multi-devises': 'Multi-currency',
  'Devise principale FCFA (XOF)': 'Main currency FCFA (XOF)',
  'Journal comptable': 'Accounting journal',
  'Écritures en partie double & grand livre':
      'Double-entry bookkeeping & general ledger',
  'Bilan et résultats': 'Balance sheet and results',
  'Synthèse financière OBNL et flux nets':
      'NPO financial summary and net flows',
  'Rapports & Export CSV': 'Reports & CSV export',
  'Télécharger le relevé comptable complet':
      'Download the full accounting statement',
  'Rôles & Audit': 'Roles & Audit',
  'Traçabilité des validations et clôtures':
      'Validation and closing traceability',
  'Tout valider': 'Validate all',
  'Valider ce paiement': 'Validate this payment',
  'Refuser ce paiement': 'Refuse this payment',
  'Réintégrer': 'Reinstate',
  'Aucun paiement dans cet état.': 'No payment in this state.',
  'Exporter la comptabilité (CSV)': 'Export accounting (CSV)',
  'Rechercher une transaction…': 'Search a transaction…',
  'Export fait.': 'Export done.',
  'Paiement validé.': 'Payment validated.',
  'Validation impossible.': 'Validation not possible.',
  'Refus impossible.': 'Refusal not possible.',
  'Paiement réintégré, à valider.': 'Payment reinstated, to validate.',
  'Réintégration impossible.': 'Reinstatement not possible.',
  'Référence Wave (facultatif)': 'Wave reference (optional)',
  'La facture est émise par le serveur après validation.':
      'The invoice is issued by the server after validation.',
  'Motif (facultatif)': 'Reason (optional)',
  'Valider les': 'Validate the',
  'paiements en attente ?': 'pending payments?',
  'paiements validés,': 'payments validated,',
  'en échec.': 'failed.',
  'paiements validés.': 'payments validated.',
  'Objectif en FCFA': 'Goal in FCFA',
  'Indiquez un libellé et un objectif en FCFA.':
      'Enter a label and a goal in FCFA.',
  'janvier': 'January',
  'février': 'February',
  'mars': 'March',
  'avril': 'April',
  'mai': 'May',
  'juin': 'June',
  'juillet': 'July',
  'août': 'August',
  'septembre': 'September',
  'octobre': 'October',
  'novembre': 'November',
  'décembre': 'December',

  // Lot « tout conforme », écrans Publier, Actualités, Camp,
  // Scanner, 1er déc. 2026 : libellés de la maquette.
  'Publier une actualité': 'Publish a news post',
  'Brouillons': 'Drafts',
  'Actualité texte': 'Text news',
  'Gras': 'Bold',
  'Italique': 'Italic',
  'Écris ton actualité ici…': 'Write your news here…',
  'Image de couverture': 'Cover image',
  'Importer la vidéo': 'Import the video',
  'Message audio': 'Audio message',
  'Capsule vidéo': 'Video capsule',
  'Importer audio': 'Import audio',
  'Durée': 'Duration',
  'Miniature de la vidéo': 'Video thumbnail',
  'Horaire': 'Time',
  'Inscription en ligne': 'Online registration',
  'Affiche': 'Poster',
  'Diffusion': 'Distribution',
  'Audience': 'Audience',
  'Épingler': 'Pin',
  'Notification push': 'Push notification',
  'Publication immédiate': 'Publish immediately',
  'Choisir un format': 'Choose a format',
  'Aperçu avant publication': 'Preview before publishing',
  'Rien à afficher pour le moment, ajoutez un titre ou un contenu.':
      'Nothing to show yet, add a title or some content.',
  'Supprimé automatiquement après 10 jours':
      'Automatically deleted after 10 days',
  'Supprimer ce brouillon ?': 'Delete this draft?',
  'Supprimer cette actualité ?': 'Delete this news post?',
  'Vie de l’église': 'Church life',
  'Jeunesse & Campus': 'Youth & Campus',
  'Urgence': 'Urgent',
  'Tous les membres': 'All members',
  'Responsables & Ouvriers': 'Leaders & Workers',
  'Jeunes & Étudiants': 'Youth & Students',
  'Parents': 'Parents',
  'Fil d’actualités': 'News feed',
  'Accueil et fil': 'Home and feed',
  'Veillée': 'Vigil',
  'Retraite': 'Retreat',
  'Conférence': 'Conference',
  'Culte spécial': 'Special service',
  'Aucun brouillon.': 'No drafts.',
  'Compte officiel de la structure': 'Official account of the organisation',
  'Retirer le fichier': 'Remove the file',
  'Retirer la miniature': 'Remove the thumbnail',
  'Retirer l’affiche': 'Remove the poster',
  'Titre *': 'Title *',
  'Date *': 'Date *',
  'Lieu *': 'Venue *',
  'Actualité publiée.': 'News post published.',
  'Actualité modifiée.': 'News post updated.',
  'Brouillon supprimé.': 'Draft deleted.',
  'Actualité supprimée.': 'News post deleted.',
  'Modifié le': 'Modified on',
  'Aucun brouillon pour le moment.': 'No drafts for now.',
  'Aucune actualité publiée pour le moment.': 'No news post published yet.',
  'Badges du camp': 'Camp badges',
  '+ Inscrire': '+ Register',
  'Scanner QR espèces': 'Scan QR for cash',
  'Scanner QR': 'Scan QR',
  'QR Actif': 'QR active',
  'En attente paiement': 'Waiting for payment',
  'Aucune inscription pour ce camp.': 'No registrations for this camp.',
  'Aucun camp à venir.': 'No upcoming camp.',
  'Scanne un QR ou saisis un matricule.':
      'Scan a QR code or enter a pass number.',
  'Pass ou matricule': 'Pass or member number',
  'Cotisation espèces · 1 000 FCFA': 'Cash contribution · 1,000 FCFA',
  'Reçu de caisse : cotisation espèces enregistrée, 1 000 FCFA.':
      'Cash receipt: cash contribution recorded, 1,000 FCFA.',
  'La caméra ne démarre pas. Saisis le matricule.':
      'The camera does not start. Enter the member number.',
  'Ouverture de la caméra…': 'Opening the camera…',
  'Reçu disponible après validation par la structure.':
      'Receipt available after validation by the organisation.',
  'Reçu indisponible pour le moment.': 'Receipt unavailable for now.',
  'Reçu téléchargé.': 'Receipt downloaded.',
  'Scanne le pass ou saisis un matricule.':
      'Scan the pass or enter a member number.',
  'Un versement est déjà en attente de validation.':
      'A payment is already awaiting validation.',
  'Encaisser la carte · 1 000 FCFA': 'Collect the card · 1,000 FCFA',
  'Carte enregistrée, 1 000 FCFA, en attente de validation.':
      'Card recorded, 1,000 FCFA, awaiting validation.',
  'Encaisser le versement': 'Collect the instalment',
  'Encaisser le reste': 'Collect the rest',
  'Versement enregistré, en attente de validation.':
      'Payment recorded, awaiting validation.',
  'Reçu de caisse disponible après validation.':
      'Cash receipt available after validation.',
  'Télécharger le reçu': 'Download the receipt',
  'Rechercher l’inscrit': 'Find the member',
  'Marquer la présence': 'Mark attendance',
  'Pass introuvable.': 'Pass not found.',
  'Impossible pour le moment.': 'Not possible right now.',
  'Annonce audio publiée.': 'Audio announcement published.',
  'Enseignement audio publié.': 'Audio teaching published.',
  'Audio publié dans les actualités.': 'Audio published in the news.',
  'Capsule vidéo publiée.': 'Video capsule published.',
  // Lot « tout conforme », écrans Démarche, Don et entraide,
  // Mon journal personnel, 1er déc. 2026 : libellés de la
  // maquette. Les données d'exemple ne sont pas traduites.
  '+ Collecte d’entraide': '+ Mutual aid collection',
  '+ Nouvelle note': '+ New note',
  'Absence': 'Absence',
  'Accroche': 'Hook',
  'Alimentaire': 'Food',
  'Attestation de membre': 'Membership certificate',
  'Aucun': 'None',
  'Aucun don pour le moment.': 'No donations yet.',
  'Aucun objectif de don pour le moment.': 'No donation goal for now.',
  'Aucun type choisi': 'No type selected',
  'Aucune collecte d’entraide en cours.':
      'No mutual aid collection in progress.',
  'Aucune demande d’aide.': 'No help requests.',
  'Aucune demande reçue.': 'No requests received.',
  'Aucune entrée pour le moment.': 'No entries yet.',
  'Aucune nouvelle entrée à importer.': 'No new entries to import.',
  'Aucune rubrique choisie': 'No section selected',
  'Autre demande': 'Other request',
  'Bilan privé': 'Private summary',
  'Bénéficiaire protégé': 'Protected beneficiary',
  'Carte de membre à jour': 'Up-to-date membership card',
  'Ce fichier n’est pas une sauvegarde de journal.':
      'This file is not a journal backup.',
  "Certificat d'établissement": 'Establishment certificate',
  'Cet onglet seulement': 'This tab only',
  'Changer ▾': 'Change ▾',
  'Chargement impossible.': 'Could not load.',
  'Choisir une démarche': 'Choose a procedure',
  'Choisir ▾': 'Choose ▾',
  'Choisis d’abord un type de démarche...': 'Choose a procedure type first...',
  'Choisis la rubrique, la note se crée et son formulaire s’ouvre aussitôt.':
      'Choose the section, the note is created and its form opens right away.',
  'Choisis un type de démarche, les pièces requises s’affichent aussitôt.':
      'Choose a procedure type, the required documents appear right away.',
  'Collectes d’entraide en cours': 'Mutual aid collections in progress',
  'Conclusion': 'Conclusion',
  'Confirmé par': 'Confirmed by',
  'Contribuer & Entraide': 'Contribute & Mutual aid',
  'Copier le texte': 'Copy the text',
  'Cotisation : 1 000 F': 'Contribution: 1,000 F',
  'Créer et ouvrir': 'Create and open',
  'Demande envoyée à la structure.': 'Request sent to the organisation.',
  'Demande particulière à la structure': 'Specific request to the organisation',
  'Demande validée.': 'Request approved.',
  'Demander une aide': 'Ask for help',
  'Demandes reçues': 'Requests received',
  'Description courte de votre besoin...': 'Short description of your need...',
  'Don et entraide': 'Donations and mutual aid',
  'Don libre, Camp, Action sociale…': 'Free donation, Camp, Social action…',
  'Décrivez votre demande...': 'Describe your request...',
  'En attente du type': 'Waiting for the type',
  'Enregistré.': 'Saved.',
  'Entraide structure': 'Organisation mutual aid',
  'Envoi impossible pour le moment. Réessaie plus tard.':
      'Could not send right now. Try again later.',
  'Envoi privé à la structure. Rien de public.':
      'Private message to the organisation. Nothing public.',
  'Envoyer la demande': 'Send the request',
  'Envoyer ma demande': 'Send my request',
  'Exporter': 'Export',
  'Faire un don ou cotiser': 'Make a donation or contribute',
  'Fichier illisible.': 'Unreadable file.',
  'Financière': 'Financial',
  'Illustration': 'Illustration',
  'Importer': 'Import',
  'Indiquez le motif ou la précision.': 'Enter the reason or details.',
  'Interprétation :': 'Interpretation:',
  'Joindre': 'Attach',
  'Journal vide, rien à exporter.': 'Journal empty, nothing to export.',
  "Justificatif d'appartenance à la structure":
      'Proof of belonging to the organisation',
  'Justificatif de cotisation': 'Proof of contribution',
  'Le titre est obligatoire.': 'A title is required.',
  'Lier à un message': 'Link to a message',
  'Lié à :': 'Linked to:',
  'Logement': 'Housing',
  'Mes demandes d’aide': 'My help requests',
  'Mes dons & Demandes': 'My donations & Requests',
  'Message créé à partir de cette entrée.': 'Message created from this entry.',
  'Messages': 'Messages',
  'Montant libre': 'Any amount',
  'Montant · FCFA': 'Amount · FCFA',
  'Motif ou précision': 'Reason or details',
  'Notes libres': 'Free notes',
  'Nouvelle note': 'New note',
  'Objet du don (facultatif)': 'Donation purpose (optional)',
  'Orientation': 'Guidance',
  'Orientations': 'Guidance',
  'Orientations accomplies :': 'Guidance completed:',
  'Pièce indisponible pour le moment.': 'Document unavailable for now.',
  'Pièce trop volumineuse : 5 Mo au plus.': 'Document too large: 5 MB at most.',
  'Pièces justificatives requises': 'Required supporting documents',
  'Pièces pour :': 'Documents for:',
  'Points': 'Points',
  'Projet': 'Project',
  'Projets': 'Projects',
  'Précisez le camp ou le programme concerné...':
      'Specify the camp or programme concerned...',
  'Précisez l’établissement concerné...':
      'Specify the establishment concerned...',
  'Public :': 'Audience:',
  'Rattachement à un établissement de la structure':
      'Attachment to an establishment of the organisation',
  'Rechercher par mot, date, catégorie…': 'Search by word, date, category…',
  'Reprise : prochaine étape,': 'Resume: next step,',
  'Reçu': 'Receipt',
  'Reçue': 'Received',
  'Rubrique :': 'Section:',
  'Réponse :': 'Answer:',
  'Révélation': 'Revelation',
  'Rêve': 'Dream',
  'Rêves': 'Dreams',
  'Santé': 'Health',
  'Scolarité': 'Schooling',
  'Signaler une absence à un camp ou à un programme':
      'Report an absence from a camp or programme',
  'Soumise le': 'Submitted on',
  'Supprimer cette entrée ?': 'Delete this entry?',
  'Sur cet appareil seulement, rien n’est envoyé ni publié.':
      'On this device only, nothing is sent or published.',
  'Symboles': 'Symbols',
  'Toutes les catégories': 'All categories',
  'Type de démarche': 'Procedure type',
  'Un message que tu prépares': 'A message you are preparing',
  'Un projet à suivre': 'A project to follow',
  'Un rêve à garder': 'A dream to keep',
  'Une note simple, titre et texte': 'A simple note, title and text',
  'Une orientation reçue': 'Guidance received',
  'Validation impossible pour le moment.': 'Approval impossible for now.',
  'Vérifiez votre connexion, puis réessayez.':
      'Check your connection, then try again.',
  'donateurs': 'donors',
  'entrée(s) importée(s).': 'entr(ies) imported.',
  'jointes': 'attached',
  'résultat': 'result',
  'résultats': 'results',
  '← Retour à la liste': '← Back to the list',
  // Lot « tout conforme », écrans 7 et 8, 1er déc. 2026.
  // Établissements : seuls les libellés d'interface sont
  // traduits, jamais les noms d'établissements ni les
  // sous-titres ville et membres de la maquette, qui sont
  // des données d'exemple.
  'Rechercher un établissement...': 'Search for an establishment...',
  'Mon établissement': 'My establishment',
  'Renommer': 'Rename',
  'Aucun établissement pour le moment.': 'No establishment for now.',
  'Aucun établissement trouvé.': 'No establishment found.',
  'La structure ne se renomme pas depuis cet écran.':
      'The organisation cannot be renamed from this screen.',
  // Planning des responsables.
  '+ Nouveau créneau': '+ New slot',
  'Plage horaire': 'Time slot',
  'Rôle de service (facultatif)': 'Service role (optional)',
  'Créneau pour': 'Slot for',
  'Aucun créneau planifié.': 'No slot scheduled.',
  'Créneau créé.': 'Slot created.',
  'Créneau modifié.': 'Slot updated.',
  'Création impossible.': 'Creation failed.',
  'Modification impossible.': 'Update failed.',
  'L’activité est obligatoire.': 'Activity is required.',
  // Documents.
  'Aucun document pour le moment.': 'No document for now.',
  'Document retiré.': 'Document removed.',
  'Suppression impossible.': 'Deletion failed.',
  // Nos élections.
  'Nos élections': 'Our elections',
  '+ Nouvelle élection': '+ New election',
  'Aucune élection en cours.': 'No election in progress.',
  'Titre et premier candidat sont obligatoires.':
      'Title and first candidate are required.',
  // Journal d'audit.
  'Aucune entrée d’audit pour le moment.': 'No audit entry for now.',
  'Traçabilité des actions de la structure. Contenu à confirmer.':
      'Traceability of the organisation’s actions. Content to be confirmed.',
  // Phase 5, lot « tout conforme », écrans 9, 10 et 11,
  // 1er déc. 2026. Les données d'exemple ne sont pas
  // traduites : noms de camp, pays, nom d'appareil.
  // Messagerie.
  'Messagerie': 'Messaging',
  'Aucune conversation pour le moment.': 'No conversation for now.',
  'Échanges modérés par la structure, pas de chiffrement de bout en bout en version 1. Contenu à confirmer.':
      'Exchanges moderated by the structure, no end-to-end encryption in version 1. Content to be confirmed.',
  // Chatbox Assistant, fil aide, 2 déc. 2026 : mention
  // complète et réponses rapides de la structure.
  'Échanges modérés par la structure, pas de chiffrement de bout en bout en version 1':
      'Exchanges moderated by the structure, no end-to-end encryption in version 1.',
  'Merci, c’est noté': 'Thank you, noted.',
  'Je transmets au Bureau': 'I will pass it on to the Board.',
  'Pouvez-vous préciser ?': 'Could you clarify?',
  'C’est réglé': 'It is taken care of.',
  'Je reviens vers vous': 'I will get back to you.',
  'Merci pour votre patience': 'Thank you for your patience.',
  'Merci': 'Thank you',
  'J’ai une autre question': 'I have another question.',
  // Parrainage & Prières. Le compteur de filleuls est
  // dynamique, sa partie fixe est traduite au singulier
  // et au pluriel.
  'Parrainage & Prières': 'Mentorship & Prayers',
  'Filiation spirituelle': 'Spiritual filiation',
  'membre suivi': 'member followed',
  'membres suivis': 'members followed',
  'Écrire ma demande de prière confidentielle...':
      'Write my confidential prayer request...',
  'Mes demandes de prière': 'My prayer requests',
  "Reçue par l'intercession": 'Received by the intercession',
  // Paramètres.
  'Apparence': 'Appearance',
  'Clair': 'Light',
  'Sombre': 'Dark',
  'Inscriptions ouvertes, places limitées.':
      'Registrations open, limited places.',
  'Petit': 'Small',
  'Normal': 'Normal',
  'Grand': 'Large',
  'Vie spirituelle & Programmes': 'Spiritual life & Programs',
  'Annonces et actualités': 'Announcements and news',
  "Rappels d'événements et veillées": 'Event and vigil reminders',
  'Trésorerie & Cotisations': 'Treasury & Contributions',
  'Paiement validé ou refusé': 'Payment approved or refused',
  'Administration & Démarches': 'Administration & Procedures',
  'Nouvelle demande reçue': 'New request received',
  'Sauvegarde des données': 'Data backup',
  "Dernière sauvegarde aujourd'hui": 'Last backup today',
  'Appareils connectés': 'Connected devices',
  '1 actif': '1 active',
  'Double authentification (2FA)': 'Two-factor authentication (2FA)',
  'Protection renforcée du compte': 'Enhanced account protection',
  'Zone sensible': 'Sensitive area',
  "Réinitialiser le cache local de l'application sur cet appareil.":
      'Reset the application local cache on this device.',
  'Vider le cache local': 'Clear local cache',
  // Lot 1er déc. 2026, base 22d4fca, tout traduire.
  '+ Ajouter': '+ Add',
  '+ Référence': '+ Reference',
  '+15 s': '+15 s',
  '0 h': '12 AM',
  '01 · Informations personnelles': '01 · Personal information',
  '02 · Études et situation professionnelle':
      '02 · Studies and professional situation',
  '03 · Informations médicales, confidentielles':
      '03 · Medical information, confidential',
  '04 · Contact en cas d’urgence': '04 · Emergency contact',
  '05 · Observations': '05 · Notes',
  '100 000 FCFA par an, pour les établissements':
      '100,000 FCFA per year, for establishments',
  '12 h': '12 PM',
  '18 h': '6 PM',
  '30 s au plus. Seul l’auteur l’entendra.':
      '30 s max. Only the author will hear it.',
  '6 h': '6 AM',
  '76 créneaux, 5 h à 23 h.': '76 slots, 5 a.m. to 11 p.m.',
  'AAAA-MM-JJ': 'YYYY-MM-DD',
  'Abonnement': 'Subscription',
  'Abonnement Plateforme': 'Platform Subscription',
  'Abonnés': 'Followers',
  'Absence enregistrée.': 'Absence recorded.',
  'Absence retirée.': 'Absence removed.',
  'Accompli': 'Accomplished',
  'Accroche et introduction': 'Hook and introduction',
  'Accès membre officiel Connexion Prophétique':
      'Official Connexion Prophétique member access',
  'Accès rapides': 'Quick access',
  'Activation demandée, mais aucun QR reçu. Réessayez.':
      'Activation requested, but no QR code received. Try again.',
  'Activation impossible pour le moment.':
      'Activation is not possible right now.',
  'Activation impossible. Vérifiez votre connexion, puis réessayez.':
      'Activation failed. Check your connection, then try again.',
  'Activation membre': 'Member activation',
  'Activation unique à 1 000 FCFA • Badge numérique & QR':
      'One-time activation at 1,000 FCFA • Digital badge & QR',
  'Activer': 'Activate',
  'Activer dans les réglages': 'Enable in settings',
  'Activer la double authentification': 'Enable two-factor authentication',
  'Activité publiée.': 'Activity published.',
  'Activité, facultatif': 'Activity, optional',
  'Activité, pour le rapport par événement': 'Activity, for the event report',
  'Activités à venir': 'Upcoming activities',
  'Actualité de la structure': 'News from the structure',
  'Adhésion non validée': 'Membership not validated',
  'Adhésion suspendue': 'Membership suspended',
  'Adhésion validée': 'Membership validated',
  'Admin': 'Admin',
  'Administrateur désigné.': 'Administrator appointed.',
  'Administrateur d’établissement': 'Establishment administrator',
  'Administrateur général': 'General administrator',
  'Adresse e-mail': 'Email address',
  'Afficher en CAD': 'Show in CAD',
  'Afficher en XOF': 'Show in XOF',
  'Afficher plus': 'Show more',
  'Afghanistan': 'Afghanistan',
  'Afrique du Sud': 'South Africa',
  'Aide et contact': 'Help and contact',
  'Ajout impossible.': 'Could not add.',
  'Ajoute une légende': 'Add a caption',
  'Ajouter la matière': 'Add the subject',
  'Ajouter la note': 'Add the grade',
  'Ajouter l’absence': 'Add the absence',
  'Ajouter un verset': 'Add a verse',
  'Ajoutez un mot de passe d’au moins 8 caractères.':
      'Add a password of at least 8 characters.',
  'Albanie': 'Albania',
  'Alerte 70 %': '70% alert',
  'Alerte 90 %': '90% alert',
  'Alerte budget': 'Budget alert',
  'Alertes à 70, 90 et 100 %': 'Alerts at 70, 90 and 100%',
  'Andorre': 'Andorra',
  'Angola': 'Angola',
  'Anguilla': 'Anguilla',
  'Annuel': 'Annual',
  'Annulation impossible.': 'Could not cancel.',
  'Annuler cette attestation': 'Cancel this certificate',
  'Antarctique': 'Antarctica',
  'Antigua-et-Barbuda': 'Antigua and Barbuda',
  'Antécédents médicaux': 'Medical history',
  'Aperçu': 'Preview',
  'Aperçu déverrouillé • Validez à 1 000 FCFA':
      'Preview unlocked • Confirm at 1,000 FCFA',
  'Appel en attente…': 'Call on hold…',
  'Appel sortant': 'Outgoing call',
  'Appel vocal': 'Voice call',
  'Appeler': 'Call',
  'Appeler le secrétariat': 'Call the secretariat',
  'Application impossible.': 'Could not apply the template.',
  'Appliquer le modèle': 'Apply the template',
  'Approuvé': 'Approved',
  'Appuyez sur l’icône + à côté d’un audio pour l’ajouter ici.':
      'Tap the + icon next to an audio to add it here.',
  'Argentine': 'Argentina',
  'Arménie': 'Armenia',
  'Arrêter et envoyer': 'Stop and send',
  'Arrêter la lecture': 'Stop playback',
  'Arrêter le partage': 'Stop sharing',
  'Aruba': 'Aruba',
  'Assistant CP': 'CP Assistant',
  'CP assistant': 'CP assistant',
  'Atelier 1 à 4, Évangélisation, Journée sportive':
      'Workshops 1 to 4, Evangelism, Sports day',
  'Attestation délivrée.': 'Certificate issued.',
  'Attestations délivrées': 'Certificates issued',
  'Attribuer': 'Assign',
  'Attribuer un rôle': 'Assign a role',
  'Attribuer un rôle comptable': 'Assign an accounting role',
  'Au quotidien': 'Daily life',
  'Aucun administrateur désigné.': 'No administrator appointed.',
  'Aucun ajout récent.': 'No recent additions.',
  'Aucun appel pour le moment.': 'No calls yet.',
  'Aucun audio au catalogue.': 'No audio in the catalogue.',
  'Aucun audio en lecture.': 'No audio playing.',
  'Aucun audio enregistré hors ligne pour l’instant.':
      'No audio saved offline yet.',
  'Aucun audio pour l’instant. La structure publiera ici ses enseignements, podcasts et musiques.':
      'No audio yet. The structure will publish its teachings, podcasts and music here.',
  'Aucun audio trouvé': 'No audio found',
  'Aucun audio à télécharger.': 'No audio to download.',
  'Aucun budget défini.': 'No budget defined.',
  'Aucun camp ni retraite pour le moment.':
      'No camp or retreat for the moment.',
  'Aucun candidat.': 'No candidate.',
  'Aucun certificat pour le moment.': 'No certificate for now.',
  'Aucun compte enregistré.': 'No account registered.',
  'Aucun compte pour saisir un solde initial.':
      'No account to enter an opening balance.',
  'Aucun créneau pour ce camp.': 'No slots for this camp.',
  'Aucun département.': 'No department.',
  'Aucun enfant lié pour le moment.': 'No linked child yet.',
  'Aucun enregistrement pour l’instant.': 'No recordings yet.',
  'Aucun fichier audio valide sélectionné.': 'No valid audio file selected.',
  'Aucun fichier audio.': 'No audio file.',
  'Aucun fichier local importé. Sélectionnez un audio depuis votre téléphone pour l’écouter ou l’ajouter à une playlist.':
      'No local file imported. Select an audio from your phone to listen to it or add it to a playlist.',
  'Aucun fichier à télécharger.': 'No file to download.',
  'Aucun justificatif joint.': 'No supporting document attached.',
  'Aucun lien en attente de validation.': 'No link awaiting validation.',
  'Aucun livre trouvé.': 'No book found.',
  'Aucun membre.': 'No member.',
  'Aucun message pour le moment.': 'No messages yet.',
  'Aucun orateur pour l’instant.': 'No speaker yet.',
  'Aucun programme pour ce camp.': 'No programme for this camp.',
  'Aucun relevé importé pour ce compte.':
      'No statement imported for this account.',
  'Aucun responsable pour ce filtre.': 'No manager for this filter.',
  'Aucun résultat scolaire.': 'No school results.',
  'Aucun résultat.': 'No results.',
  'Aucun rôle comptable configuré.': 'No accounting role configured.',
  'Aucun suivi scolaire.': 'No school record.',
  'Aucun verset favori pour l’instant.': 'No favorite verse yet.',
  'Aucun vote pour le moment.': 'No vote yet.',
  'Aucune absence.': 'No absences.',
  'Aucune activité pour cet établissement.':
      'No activity for this establishment.',
  'Aucune activité rattachée.': 'No activity attached.',
  'Aucune attestation.': 'No certificate.',
  'Aucune cotisation': 'No contribution',
  'Aucune cotisation.': 'No contribution.',
  'Aucune demande en attente à cette étape.':
      'No requests pending at this step.',
  'Aucune devise configurée.': 'No currency configured.',
  'Aucune donnée pour cette période.': 'No data for this period.',
  'Aucune entrée trouvée pour ce mot.': 'No entry found for this word.',
  'Aucune fonction trouvée.': 'No role found.',
  'Aucune information pour le moment.': 'No information for now.',
  'Aucune inscription à un camp pour le moment.':
      'No camp registration for now.',
  'Aucune ligne valable.': 'No valid line.',
  'Aucune moyenne par matière.': 'No average per subject.',
  'Aucune nomination.': 'No nomination.',
  'Aucune note.': 'No marks.',
  'Aucune offre pour le moment.': 'No opportunity yet.',
  'Aucune offre publiée pour le moment. La structure publie les offres depuis le Bureau, elles apparaissent ici selon votre pays.':
      'No offer published for now. The structure publishes offers from the Office; they appear here according to your country.',
  'Aucune opération ce mois-ci.': 'No transactions this month.',
  'Aucune playlist. Créez-en une avec le bouton Nouvelle.':
      'No playlist. Create one with the New button.',
  'Aucune présence scannée.': 'No scanned attendance.',
  'Aucune présence sur cette activité.': 'No attendance for this activity.',
  'Aucune présence.': 'No attendance.',
  'Aucune responsabilité affectée.': 'No responsibility assigned.',
  'Aucune sélection pour l’instant.': 'No selection yet.',
  'Aucune trace d’audit pour cette période.': 'No audit trail for this period.',
  'Aucune transaction pour ces filtres.': 'No transactions for these filters.',
  'Aucune transaction sur ce compte, le pointage demande la transaction correspondante.':
      'No transaction on this account, matching requires the corresponding transaction.',
  'Aucune validation enregistrée.': 'No validation recorded.',
  'Aucune écriture liée pour le moment.': 'No linked entry yet.',
  'Aucune écriture sur cette période.': 'No entry for this period.',
  'Audio 60 s au plus.': 'Audio, 60 s max.',
  'Audio local sans titre': 'Untitled local audio',
  'Audio modifié.': 'Audio updated.',
  'Audio publié.': 'Audio published.',
  'Audio retiré du catalogue.': 'Audio removed from the catalogue.',
  'Audios de la sélection': 'Audios in the selection',
  'Audit': 'Audit',
  'Auditeur': 'Auditor',
  'Australie': 'Australia',
  'Automatique': 'Automatic',
  'Autorisation refusée : tu pourras l’activer plus tard dans les réglages du téléphone.':
      'Permission denied: you can enable it later in the phone settings.',
  'Autorise le micro pour enregistrer.': 'Allow the microphone to record.',
  'Autoriser les notifications': 'Allow notifications',
  'Autres besoins': 'Other needs',
  'Autriche': 'Austria',
  'Avantages membre actifs': 'Active member benefits',
  'Azerbaïdjan': 'Azerbaijan',
  'Badge disponible après le paiement complet.':
      'Badge available after full payment.',
  'Votre badge sera disponible après le paiement complet.':
      'Your badge will be available after full payment.',
  'Badge enregistré dans la galerie.': 'Badge saved to the gallery.',
  'Badge téléchargé.': 'Badge downloaded.',
  'Badges de camp': 'Camp badges',
  'Bahamas': 'Bahamas',
  'Bahreïn': 'Bahrain',
  'Balance': 'Trial balance',
  'Balance déséquilibrée, à régulariser.':
      'Unbalanced trial balance, to be corrected.',
  'Balance générale': 'General trial balance',
  'Balance vide pour cette période.': 'Empty trial balance for this period.',
  'Balance équilibrée.': 'Balanced trial balance.',
  'Bangladesh': 'Bangladesh',
  'Banque': 'Bank',
  'Barbade': 'Barbados',
  'Belize': 'Belize',
  'Bermudes': 'Bermuda',
  'Besoins médicaux': 'Medical needs',
  'Bhoutan': 'Bhutan',
  'Bilan': 'Balance sheet',
  'Bilan annuel consolidé': 'Consolidated annual balance sheet',
  'Bilan vide pour cet exercice.':
      'Empty balance sheet for this financial year.',
  'Birmanie (Myanmar)': 'Myanmar (Burma)',
  'Biélorussie': 'Belarus',
  'Bolivie': 'Bolivia',
  'Bosnie-Herzégovine': 'Bosnia and Herzegovina',
  'Botswana': 'Botswana',
  'Brunei': 'Brunei',
  'Budget': 'Budget',
  'Budget consommé': 'Budget used',
  'Budget créé.': 'Budget created.',
  'Budget dépassé': 'Budget exceeded',
  'Budget modifié.': 'Budget modified.',
  'Bulgarie': 'Bulgaria',
  'Bulletin téléchargé.': 'Report card downloaded.',
  'Bureau national': 'National office',
  'Bureau à déplacer': 'Office to move',
  'Burundi': 'Burundi',
  'Bénéficiaire ou fournisseur': 'Beneficiary or supplier',
  'Bénévolat': 'Volunteering',
  'CATALOGUE DE LA PLATEFORME': 'PLATFORM CATALOGUE',
  'COLLECTION PERSONNELLE': 'PERSONAL COLLECTION',
  'CONNEXION PROPHÉTIQUE': 'CONNEXION PROPHÉTIQUE',
  'Cache en cours de vidage…': 'Clearing cache…',
  'Cache local vidé.': 'Local cache cleared.',
  'Caisse': 'Cash',
  'Cambodge': 'Cambodia',
  'Camp KAIROS 2027': 'Camp KAIROS 2027',
  'Camp National Kairos': 'Camp National Kairos',
  'Camp modifié.': 'Camp updated.',
  'Camp publié.': 'Camp published.',
  'Camps': 'Camps',
  'Cap-Vert': 'Cape Verde',
  'Carte active & vérifiée': 'Active & verified card',
  'Carte bancaire': 'Bank card',
  'Carte verrouillée': 'Card locked',
  'Catalogue complet': 'Full catalogue',
  'Catalogue indisponible hors ligne.': 'Catalogue unavailable offline.',
  'Catalogue indisponible.': 'Catalogue unavailable.',
  'Catégorie : ': 'Category: ',
  'Ce compte du plan ne peut pas être modifié.':
      'This chart account cannot be modified.',
  'Ce paiement ne peut pas être ouvert.': 'This payment cannot be opened.',
  'Ce paiement n’est pas encore confirmé. Un lien ou une capture seul ne suffit jamais à le marquer comme payé. La structure le vérifie après contrôle de son compte, puis le valide. Communiquez-lui cette référence. Aucun reçu téléchargeable avant confirmation.':
      'This payment is not confirmed yet. A link or a screenshot alone is never enough to mark it as paid. The structure checks it against its account, then validates it. Share this reference with them. No receipt can be downloaded before confirmation.',
  'Ce profil ne peut pas être chargé pour le moment.':
      'This profile cannot be loaded right now.',
  'Certains champs n’ont pas pu être envoyés au serveur.':
      'Some fields could not be sent to the server.',
  'Cette autorisation est refusée sur ce téléphone. Active-la dans les réglages du téléphone pour utiliser cette fonctionnalité.':
      'This permission is denied on this phone. Enable it in the phone settings to use this feature.',
  'Cette playlist est encore vide': 'This playlist is still empty',
  'Cette publication ne peut pas être ouverte.': 'This post cannot be opened.',
  'Champ obligatoire.': 'Required field.',
  'Chaque opération garde son montant d’origine, son taux historique et son montant converti.':
      'Each transaction keeps its original amount, its historical rate and its converted amount.',
  'Charge': 'Expense',
  'Chargement des membres…': 'Loading members…',
  'Chargement…': 'Loading…',
  'Chercher': 'Search',
  'Chili': 'Chile',
  'Chine': 'China',
  'Choisir la transaction': 'Choose the transaction',
  'Choisir un verset': 'Choose a verse',
  'Choisir une personne': 'Choose a person',
  'Choisis la date de l’absence.': 'Choose the date of the absence.',
  'Choisis la date de l’événement.': 'Choose the date of the event.',
  'Choisis un fichier MP4 ou un lien.': 'Choose an MP4 file or a link.',
  'Choisis un fichier audio ou un lien.': 'Choose an audio file or a link.',
  'Choisis un fichier audio à publier.': 'Choose an audio file to publish.',
  'Choisissez le moyen de contact.': 'Choose how to contact them.',
  'Choisissez un camp.': 'Choose a camp.',
  'Choisissez un établissement.': 'Choose an establishment.',
  'Choisissez une fonction dans la liste.': 'Choose a role from the list.',
  'Choix du fichier impossible.': 'File selection failed.',
  'Chronogramme officiel, semaine type dimanche à samedi':
      'Official schedule, standard week Sunday to Saturday',
  'Chypre': 'Cyprus',
  'Clôturer une période': 'Close a period',
  'Clôturée': 'Closed',
  'Cochez le consentement pour vous inscrire.':
      'Tick the consent box to register.',
  'Code de vérification': 'Verification code',
  'Code et libellé requis.': 'Code and label required.',
  'Code invalide ou expiré. Vérifie le code reçu.':
      'Invalid or expired code. Check the code you received.',
  'Code pass': 'Pass code',
  'Code refusé. Vérifiez et réessayez.': 'Code refused. Check and try again.',
  'Code renvoyé.': 'Code resent.',
  'Code, unique': 'Code, unique',
  'Colombie': 'Colombia',
  'Commentaires du mur': 'Wall comments',
  'Comores': 'Comoros',
  'Comptabilisée': 'Posted',
  'Comptabilisées': 'Posted',
  'Comptable': 'Accountant',
  'Compte': 'Account',
  'Compte cible': 'Target account',
  'Compte crédité, code': 'Credited account, code',
  'Compte créé.': 'Account created.',
  'Compte de résultat': 'Income statement',
  'Compte de résultat vide pour cet exercice.':
      'Empty income statement for this financial year.',
  'Compte du plan créé.': 'Chart account created.',
  'Compte du plan modifié.': 'Chart account modified.',
  'Compte débité, code': 'Debited account, code',
  'Compte lié :': 'Linked account:',
  'Compte source': 'Source account',
  'Confirmation impossible. Vérifiez votre connexion, puis réessayez.':
      'Confirmation failed. Check your connection, then try again.',
  'Confirmer l’activation': 'Confirm activation',
  'Confirmer l’inscription': 'Confirm registration',
  'Confirmé par (parole, conseil, témoignage)':
      'Confirmed by (word, advice, testimony)',
  'Connectez-vous pour voir votre carte.': 'Sign in to see your card.',
  'Connectez-vous pour voir votre profil.': 'Sign in to see your profile.',
  'Connexion': 'Connection',
  'Connexion Prophétique': 'Connexion Prophétique',
  'Consolidation sans doublon': 'Consolidation without duplicates',
  'Contact (facultatif)': 'Contact (optional)',
  'Contact affiché publiquement': 'Contact shown publicly',
  'Contact d’urgence, lien': 'Emergency contact, relationship',
  'Contact d’urgence, nom': 'Emergency contact, name',
  'Contact d’urgence, téléphone': 'Emergency contact, phone',
  'Contacter le membre': 'Contact the member',
  'Contre écriture enregistrée.': 'Reversing entry recorded.',
  'Contrôles appliqués côté serveur, pas seulement dans l’interface. Un administrateur technique n’est pas automatiquement approbateur comptable.':
      'Checks are enforced server-side, not only in the interface. A technical administrator is not automatically an accounting approver.',
  'Conversation pastorale': 'Pastoral conversation',
  'Convertir': 'Convert',
  'Convertisseur de contrôle': 'Control converter',
  'Corée du Nord': 'North Korea',
  'Corée du Sud': 'South Korea',
  'Costa Rica': 'Costa Rica',
  'Cotisation confirmée': 'Contribution confirmed',
  'Cotisation en attente': 'Contribution pending',
  'Cotisation impossible pour le moment. Réessaie plus tard.':
      'Contribution not possible right now. Try again later.',
  'Courrier électronique': 'Email',
  'Court terme': 'Short term',
  'Courte explication (facultative)': 'Short explanation (optional)',
  'Croatie': 'Croatia',
  'Croissance spirituelle': 'Spiritual growth',
  'Création en attente': 'Creation pending',
  'Crédit, unités mineures': 'Credit, minor units',
  'Créer ma carte membre': 'Create my membership card',
  'Créer ma carte • 1 000 FCFA': 'Create my card • 1,000 FCFA',
  'Créneau ajouté.': 'Slot added.',
  'Créneau retiré.': 'Slot removed.',
  'Cuba': 'Cuba',
  'Culte d’ouverture, Soirée d’édification, Mise en place pour la veillée':
      'Opening service, Edification evening, Setting up for the vigil',
  'Curaçao': 'Curaçao',
  'Danemark': 'Denmark',
  'Dans sa présence': 'In His presence',
  'Date de l’absence *': 'Date of the absence *',
  'Date, AAAA-MM-JJ': 'Date, YYYY-MM-DD',
  'Dates : À confirmer': 'Dates: to be confirmed',
  'Demande de prière privée': 'Private prayer request',
  'Demande envoyée en validation.': 'Request sent for validation.',
  'Demande envoyée à la structure. Elle reste privée.':
      'Request sent to the structure. It stays private.',
  'Demande envoyée. La structure la valide après contrôle de son compte Wave.':
      'Request sent. The structure validates it after checking its Wave account.',
  'Demande envoyée. Un responsable la valide.':
      'Request sent. A manager will validate it.',
  'Demande impossible pour le moment. Réessaie plus tard.':
      'Request not possible right now. Try again later.',
  'Demander le lien': 'Request the link',
  'Dernières opérations': 'Latest transactions',
  'Des vies changées en vidéo, partagées par les membres.':
      'Lives changed on video, shared by members.',
  'Dettes à court terme': 'Short-term liabilities',
  'Deux comptes sont nécessaires pour un transfert.':
      'Two accounts are needed for a transfer.',
  'Devise': 'Currency',
  'Devise acceptée en opération': 'Currency accepted for transactions',
  'Devise de référence': 'Reference currency',
  'Devise de référence, bilans consolidés':
      'Reference currency, consolidated statements',
  'Devise par défaut': 'Default currency',
  'Devise par défaut des opérations': 'Default currency for transactions',
  'Dimanche de la semaine': 'Sunday of the week',
  'Dimanche invalide : un jour AAAA-MM-JJ.':
      'Invalid Sunday: enter a date as YYYY-MM-DD.',
  'Disponible': 'Available',
  'Dissocier mon compte Google': 'Unlink my Google account',
  'Djibouti': 'Djibouti',
  'Dominique': 'Dominica',
  'Don impossible pour le moment. Réessaie plus tard.':
      'Donation not possible right now. Try again later.',
  'Dortoir collectif': 'Shared dormitory',
  'Dossier de carte en cours de validation': 'Card file being validated',
  'Double authentification': 'Two-factor authentication',
  'Double authentification activée.': 'Two-factor authentication enabled.',
  'Double authentification désactivée.': 'Two-factor authentication disabled.',
  'Double authentification déjà activée.':
      'Two-factor authentication is already enabled.',
  'Durée (par exemple 12:34)': 'Duration (e.g. 12:34)',
  'Durée estimée (minutes)': 'Estimated duration (minutes)',
  'Dès 1 lettre, un prénom ou un mot du nom suffit.':
      'From 1 letter, a first name or a word of the name is enough.',
  'Débit, unités mineures': 'Debit, minor units',
  'Débloquer': 'Unblock',
  'Début (HH:MM)': 'Start (HH:MM)',
  'Décrivez votre besoin en quelques mots.':
      'Describe your need in a few words.',
  'Décroche d’abord pour passer en vidéo.': 'Answer first to switch to video.',
  'Définir un rôle': 'Define a role',
  'Définition impossible.': 'Could not define.',
  'Délivrance impossible.': 'Could not issue.',
  'Démarrage : soldes initiaux saisis à l’ouverture, puis import des historiques disponibles. Cotisations, dons et versements déjà en base restent en continuité, sans ressaisie et sans double comptage, RG10.':
      'Getting started: opening balances entered at opening, then import of available history. Contributions, donations and payments already in the database carry over, with no re-entry and no double counting, RG10.',
  'Départ, Éco-Évangile, Évangélisation, Jeux biblique':
      'Departure, Eco-Gospel, Evangelism, Bible games',
  'Département, facultatif': 'Department, optional',
  'Département, requis pour un responsable':
      'Department, required for a manager',
  'Départements': 'Departments',
  'Dépense approuvée deux fois': 'Expense approved twice',
  'Dépense rejetée, motif envoyé au demandeur.':
      'Expense rejected, reason sent to the requester.',
  'Dépenses payées': 'Expenses paid',
  'Déplacement impossible.': 'Move not possible.',
  'Désactivation impossible. Vérifiez votre connexion, puis réessayez.':
      'Deactivation failed. Check your connection, then try again.',
  'Désactiver': 'Disable',
  'Désactiver la double authentification': 'Disable two-factor authentication',
  'Déséquilibrée': 'Unbalanced',
  'Détail': 'Details',
  'E-mail modifié.': 'Email updated.',
  'ECO · CEDEAO': 'ECO · ECOWAS',
  'ECO, bientôt': 'ECO, coming soon',
  'ECO, future devise régionale': 'ECO, future regional currency',
  'Eco activé.': 'Eco enabled.',
  'Eco désactivé, il reste prêt en réglage.':
      'Eco disabled, it stays ready in settings.',
  'Eco, future devise régionale': 'Eco, future regional currency',
  'Elle part en demande. Deux validations distinctes seront exigées, jamais par le demandeur lui-même, jamais deux fois par la même personne.':
      'It goes out as a request. Two separate validations will be required, never by the requester, never twice by the same person.',
  'En attente de confirmation.': 'Waiting for confirmation.',
  "En attente de l'administrateur général":
      'Waiting for the general administrator',
  'En attente de l’administrateur général':
      'Waiting for the general administrator',
  'En attente du comptable': 'Waiting for the accountant',
  'En lecture': 'Now playing',
  'En ligne': 'Online',
  'Engagé distinct du payé': 'Committed distinct from paid',
  'Engagé, non payé': 'Committed, unpaid',
  'Enregistrement': 'Recording',
  'Enregistrement impossible pour le moment.': 'Could not save for the moment.',
  'Enregistrement impossible, vérifie le micro.':
      'Recording failed, check the microphone.',
  'Enregistrement impossible.': 'Could not save.',
  'Enregistrement impossible. Réessaie.': 'Recording failed. Try again.',
  'Enregistrement trop court, ignoré.': 'Recording too short, ignored.',
  'Enregistrer la recette': 'Record the income',
  'Enregistrer un audio': 'Record audio',
  'Enseignement 1, 3, 5, 7, 9': 'Teaching 1, 3, 5, 7, 9',
  'Ensemble pour une génération transformée par Dieu':
      'Together for a generation transformed by God',
  'Entrepreneuriat': 'Entrepreneurship',
  "Entrées d'exploitation": 'Operating income',
  'Envoi impossible pour le moment. Vérifie l’adresse, puis réessaie.':
      'Could not send for the moment. Check the address, then try again.',
  'Envoi…': 'Sending…',
  'Envoyer en validation': 'Send for validation',
  'Estonie': 'Estonia',
  'Eswatini': 'Eswatini',
  'Excédent de la période': 'Surplus for the period',
  'Exemple : Prière du matin': 'Example: Morning prayer',
  'Exemple : Psaume 23, 1': 'Example: Psalm 23, 1',
  'Exercice': 'Fiscal year',
  'Exporter en Excel': 'Export to Excel',
  'Exporter les fiches': 'Export the member sheets',
  // Lot 7, diagnostic 10 déc. 2026 : libellés courts à 320 px.
  'Exporter fiches': 'Export sheets',
  'Prier': 'Pray',
  'Extinction des lumières': 'Lights out',
  'Extourner': 'Reverse',
  'FICHIER LOCAL': 'LOCAL FILE',
  'Facture indisponible pour le moment.': 'Invoice unavailable right now.',
  'Facture téléchargée.': 'Invoice downloaded.',
  'Facultatif pour une recette': 'Optional for income',
  'Favoris & Coups de cœur': 'Favourites & Highlights',
  'Favoris, notes, surlignages et progression du plan restent sur cet appareil.':
      'Favorites, notes, highlights and reading plan progress stay on this device.',
  'Fiche membre': 'Member file',
  'Fichier': 'File',
  'Fichier PDF ou EPUB': 'PDF or EPUB file',
  'Fichier audio (MP3, M4A, WAV, OGG)': 'Audio file (MP3, M4A, WAV, OGG)',
  'Fichier débloqué, prêt à lire': 'File unlocked, ready to read',
  'Fichier illisible. Choisis un MP3, M4A, WAV ou OGG.':
      'Unreadable file. Choose an MP3, M4A, WAV or OGG.',
  'Fichier illisible. Choisis un PDF ou un EPUB.':
      'Unreadable file. Choose a PDF or an EPUB.',
  'Fichier local': 'Local file',
  'Fichier local introuvable.': 'Local file not found.',
  'Fichier trop lourd, 10 Mo maximum.': 'File too large, 10 MB maximum.',
  'Fichier vide ou sans ligne de données.': 'Empty file or no data rows.',
  'Fidji': 'Fiji',
  'File d’attente': 'Queue',
  'File d’attente vide.': 'Queue is empty.',
  'Fin (HH:MM)': 'End (HH:MM)',
  'Finlande': 'Finland',
  'Foi': 'Faith',
  'Fonction (facultatif)': 'Role (optional)',
  'Fonction Plateforme : aucun établissement ne vous sera proposé. Après votre inscription, vous souscrirez à l’abonnement Plateforme, 100 000 FCFA par an, pour mettre vos enseignements en ligne.':
      'Platform Role: no establishment will be offered to you. After signing up, you will subscribe to the Platform plan, 100,000 FCFA per year, to publish your teachings online.',
  'Fonction admin (facultatif)': 'Admin role (optional)',
  'Fonds': 'Funds',
  'Former pour mieux servir, depuis 2019 en Côte d’Ivoire.':
      'Train to serve better, since 2019 in Côte d’Ivoire.',
  'Frais de création de carte • Sans abonnement':
      'Card creation fee • No subscription',
  'Fraternité': 'Fraternity',
  'Gabon': 'Gabon',
  'Galerie': 'Gallery',
  'Gambie': 'Gambia',
  'Gibraltar': 'Gibraltar',
  'Grand livre': 'General ledger',
  'Grand livre complet': 'Full general ledger',
  'Grand livre vide pour cette période.':
      'Empty general ledger for this period.',
  'Grenade': 'Grenada',
  'Groenland': 'Greenland',
  'Groupe': 'Group',
  'Groupe sanguin': 'Blood group',
  'Grèce': 'Greece',
  'Guadeloupe, Saint-Barthélemy et Saint-Martin':
      'Guadeloupe, Saint Barthélemy and Saint Martin',
  'Guam': 'Guam',
  'Guatemala': 'Guatemala',
  'Guinée': 'Guinea',
  'Guinée équatoriale': 'Equatorial Guinea',
  'Guinée-Bissau': 'Guinea-Bissau',
  'Guyana': 'Guyana',
  'Générer en PDF': 'Generate PDF',
  'Géorgie': 'Georgia',
  'Gérer les membres': 'Manage members',
  'HORS LIGNE': 'OFFLINE',
  'Haïti': 'Haiti',
  'Heures invalides : des heures HH:MM.':
      'Invalid times: enter times as HH:MM.',
  'Historique importé.': 'History imported.',
  'Honduras': 'Honduras',
  'Hong Kong': 'Hong Kong',
  'Hongrie': 'Hungary',
  'Horizon': 'Horizon',
  'Hors système': 'Outside the system',
  'Hébergement': 'Accommodation',
  'Identifiant du membre': 'Member identifier',
  'Identifiant du membre requis.': 'Member identifier required.',
  'Identification rapide, événements & ressources exclusives':
      'Quick identification, events & exclusive resources',
  'Il disparaîtra de cet appareil.': 'It will disappear from this device.',
  'Image trop lourde, 5 Mo maximum.': 'Image too large, 5 MB maximum.',
  'Import impossible.': 'Import failed.',
  'Importer CSV': 'Import CSV',
  'Importer les historiques, CSV': 'Import history, CSV',
  'Importer un audio': 'Import an audio',
  'Importer un relevé CSV': 'Import a CSV statement',
  'Impossible de choisir le fichier.': 'Could not choose the file.',
  'Impossible de créer l’image du badge.': 'Could not create the badge image.',
  'Impossible de lire ce fichier.': 'Could not read this file.',
  'Impossible de lire cette vidéo.': 'Could not play this video.',
  'Impossible de partager cet enregistrement.':
      'Could not share this recording.',
  'Impossible de télécharger le badge.': 'Could not download the badge.',
  'Impossible de vider le cache pour le moment.':
      'Cannot clear the cache right now.',
  'Impossible d’enregistrer ta prière.': 'Could not record your prayer.',
  'Impossible d’envoyer ta réponse.': 'Could not send your reply.',
  'Impossible d’ouvrir la page de paiement.':
      'Could not open the payment page.',
  'Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.':
      'Could not open the payment page. Check your connection.',
  'Impression impossible.': 'Printing failed.',
  'Imprimer la liste': 'Print the list',
  'Imprimer les fiches': 'Print the sheets',
  'Inactive': 'Inactive',
  'Inde': 'India',
  'Indiquez la classe libre.': 'Enter the custom class.',
  'Indiquez la matière et une moyenne de 0 à 20.':
      'Enter the subject and an average from 0 to 20.',
  'Indiquez la matière, une note de 0 à 20 et la date.':
      'Enter the subject, a grade from 0 to 20 and the date.',
  'Indiquez la question.': 'Enter the question.',
  'Indiquez le personnage.': 'Enter the character.',
  'Indiquez les quatre choix.': 'Enter the four choices.',
  'Indiquez un montant de 100 FCFA au moins.':
      'Enter an amount of at least 100 FCFA.',
  'Indonésie': 'Indonesia',
  'Informations mises à jour. Nom ou ville gardés sur cet appareil seulement.':
      'Information updated. Name or city kept on this device only.',
  'Inscription enregistrée.': 'Registration saved.',
  'Inscription impossible pour le moment.':
      'Registration impossible for the moment.',
  'Inscription impossible.': 'Could not register.',
  'Inscription modifiée.': 'Registration updated.',
  'Inscription notée.': 'Registration noted.',
  'Inscription retirée.': 'Registration removed.',
  'Inscriptions par camp': 'Registrations per camp',
  'Inscription…': 'Registering…',
  'Inscrire au camp': 'Register for the camp',
  'Interprétation (à compléter plus tard)':
      'Interpretation (to complete later)',
  'Irak': 'Iraq',
  'Iran': 'Iran',
  'Irlande': 'Ireland',
  'Islande': 'Iceland',
  'Israël': 'Israel',
  'Jamais sa propre demande': 'Never your own request',
  'Jamaïque': 'Jamaica',
  'Japon': 'Japan',
  'Je confirme l’exactitude de ces informations et l’usage confidentiel des informations médicales.':
      'I confirm that this information is accurate and that the medical information will be kept confidential.',
  'Je consens à mon inscription à ce camp et au traitement de mes informations pour son organisation.':
      'I consent to my registration for this camp and to my information being processed for its organisation.',
  'Je n’ai pas de réponse écrite pour cette question. Essaie un sujet fréquent, ou écris à la structure dans la Messagerie.':
      'I have no written answer for this question. Try a frequent topic, or write to the structure in Messaging.',
  'Jeter': 'Discard',
  'Jordanie': 'Jordan',
  'Jour (AAAA-MM-JJ)': 'Day (YYYY-MM-DD)',
  'Jour invalide : un jour AAAA-MM-JJ.':
      'Invalid day: enter a date as YYYY-MM-DD.',
  'Jour lu': 'Day read',
  'Journal': 'Journal',
  'Justificatif': 'Supporting document',
  'Justificatif conservé et protégé, RG12':
      'Supporting document kept and protected, RG12',
  'Justificatif joint': 'Supporting document attached',
  'Justificatifs conservés et protégés':
      'Supporting documents kept and protected',
  'Justifiée': 'Justified',
  'Kenya': 'Kenya',
  'Kirghizistan': 'Kyrgyzstan',
  'Kiribati': 'Kiribati',
  'Kosovo': 'Kosovo',
  'Koweït': 'Kuwait',
  'La Loi': 'The Law',
  'La caméra ne démarre pas. Vérifie qu’aucune autre application ne l’utilise, puis réessaie.':
      'The camera does not start. Check that no other app is using it, then try again.',
  'La caméra n’a pas pu s’ouvrir.': 'The camera could not be opened.',
  'La carte de membre coûte 1 000 FCFA, par Wave. Elle s’affiche une fois ton paiement validé par la structure.':
      'The membership card costs 1,000 FCFA, via Wave. It appears once your payment has been validated by the structure.',
  'La cotisation du mois est de 1 000 FCFA. Elle est marquée par scan QR, sans demande préalable.':
      'The monthly contribution is 1,000 FCFA. It is marked by QR scan, with no prior request.',
  'La création de collecte n’est pas encore disponible.':
      'Creating a collection is not available yet.',
  'La date est obligatoire.': 'The date is required.',
  'La discussion de cet appel est introuvable.':
      "This call's conversation cannot be found.",
  'La discussion ne peut pas être chargée pour le moment.':
      'This conversation cannot be loaded right now.',
  'La discussion n’a pas pu être créée.':
      'The conversation could not be created.',
  'La double authentification est activée sur ce compte.':
      'Two-factor authentication is enabled on this account.',
  'La fin doit être après le début.': 'The end must be after the start.',
  'La liste des membres ne peut pas être chargée.':
      'The member list cannot be loaded.',
  'La liste des membres n’est pas accessible.':
      'The member list is not accessible.',
  'La messagerie ne peut pas être chargée pour le moment.':
      'Messages cannot be loaded right now.',
  'La pièce jointe n’a pas pu être envoyée.':
      'The attachment could not be sent.',
  'La publication n’a pas pu être envoyée.': 'The post could not be sent.',
  'La publication n’a pas pu être modifiée.': 'The post could not be edited.',
  'La publication n’a pas pu être supprimée.': 'The post could not be deleted.',
  'La recherche ne peut pas aboutir pour le moment.':
      'The search cannot be completed right now.',
  'La réaction n’a pas pu être envoyée.': 'The reaction could not be sent.',
  'La saisie vocale n’est pas encore disponible.':
      'Voice input is not available yet.',
  'La transmission n’a pas abouti, réessaie plus tard.':
      'Sending failed, try again later.',
  'Je n’ai pas pu ouvrir la discussion avec la structure, réessaie plus tard.':
      'I couldn’t open the conversation with the structure, please try again later.',
  'La vidéo ne peut pas être lue pour le moment.':
      'The video cannot be played right now.',
  'Laos': 'Laos',
  'Le Bureau de la structure, avec ses responsables.':
      'The structure’s board, with its officers.',
  'Le blocage n’a pas pu être changé.': 'Blocking could not be changed.',
  'Le bénéficiaire est obligatoire.': 'The beneficiary is required.',
  'Le centre voit tout et consolide. Chaque responsable voit uniquement son périmètre, ses budgets, ses demandes et ses rapports autorisés.':
      'The centre sees everything and consolidates. Each manager sees only their own scope, budgets, requests and authorised reports.',
  'Le code a 6 chiffres.': 'The code has 6 digits.',
  'Le commentaire n’a pas pu être envoyé.': 'The comment could not be sent.',
  'Le commentaire n’a pas pu être supprimé.':
      'The comment could not be deleted.',
  'Le compte est obligatoire.': 'The account is required.',
  'Le consentement est obligatoire.': 'Consent is required.',
  'Le contact d’urgence est obligatoire.': 'The emergency contact is required.',
  'Le fil ne peut pas être chargé pour le moment.':
      'The feed cannot be loaded for the moment.',
  'Le justificatif est obligatoire pour une dépense.':
      'A supporting document is required for an expense.',
  'Le libellé est obligatoire.': 'The label is required.',
  'Le libellé est requis.': 'The label is required.',
  'Le libellé est trop court.': 'The label is too short.',
  'Le lien doit commencer par http:// ou https://.':
      'The link must start with http:// or https://.',
  'Le lieu est obligatoire.': 'The place is required.',
  'Le livre disparaîtra du catalogue. Les achats déjà payés ne changent pas.':
      'The book will disappear from the catalogue. Purchases already paid for will not change.',
  'Le message n’a pas pu être envoyé.': 'The message could not be sent.',
  'Le message vocal n’a pas pu être envoyé.':
      'The voice message could not be sent.',
  'Le montant doit être positif.': 'The amount must be positive.',
  'Le montant doit être supérieur à 0.': 'The amount must be greater than 0.',
  'Le montant doit être un nombre positif.':
      'The amount must be a positive number.',
  'Le montant doit être un nombre.': 'The amount must be a number.',
  'Le montant est obligatoire.': 'The amount is required.',
  'Le motif du rejet est obligatoire.': 'The reason for rejection is required.',
  'Le motif est obligatoire.': 'The reason is required.',
  'Le nom est obligatoire.': 'The name is required.',
  'Le paiement se fait en 6 versements, le pass est généré une fois le total payé.':
      'Payment is made in 6 instalments; the pass is generated once the total is paid.',
  'Le parent lié au compte de son enfant suit ses résultats et ses autres informations.':
      "The parent linked to their child's account follows their results and other information.",
  'Le partage d’écran n’est pas disponible sur cet appareil.':
      'Screen sharing is not available on this device.',
  'Le programme du Word, dimanche à samedi, 5 h à 23 h, sera ajouté pour la semaine du':
      'The Word programme, Sunday to Saturday, 5am to 11pm, will be added for the week of',
  'Le scan n’est pas possible sur cet appareil. Saisis le matricule.':
      'Scanning is not possible on this device. Enter the member number.',
  'Le signalement n’a pas pu être envoyé.': 'The report could not be sent.',
  'Le suivi n’a pas pu être changé.': 'Following could not be changed.',
  'Le suivi n’a pas pu être fait.': 'The follow-up could not be done.',
  'Le sujet de prière personnel reste privé, par e-mail. Ici, les sujets généraux, comme prier pour une nation.':
      'Personal prayer requests stay private, by email. Here, general topics, like praying for a nation.',
  'Le texte est obligatoire.': 'The text is required.',
  'Le tiroir': 'The drawer',
  'Lecture impossible. Vérifiez la connexion.':
      'Playback failed. Check your connection.',
  'Les 12 règles, toujours visibles ici': 'The 12 rules, always visible here',
  'Les activités à venir, camps et retraites en cours, sont sur l’accueil, dans Activités à venir.':
      'Upcoming activities, current camps and retreats are on the home page, in Upcoming activities.',
  'Les commentaires ne peuvent pas être chargés pour le moment.':
      'Comments cannot be loaded right now.',
  'Les contenus publics gardés sur cet appareil sont effacés et rechargés à la prochaine ouverture. Vos réglages, votre journal et votre compte ne sont pas touchés.':
      'Public content kept on this device is erased and reloaded next time you open the app. Your settings, journal and account are not affected.',
  'Les créneaux déjà saisis sont gardés.': 'Already entered slots are kept.',
  'Les demandes approuvées non payées comptent dans les engagements, sans être confondues avec les paiements.':
      'Approved unpaid requests count as commitments, without being confused with payments.',
  'Les enregistrements restent sur cet appareil en attendant.':
      'Recordings stay on this device for now.',
  'Les enregistrements sont chiffrés avec votre mot de passe de sauvegarde avant l’envoi sur votre Drive.':
      'Recordings are encrypted with your backup password before being sent to your Drive.',
  'Les membres ne peuvent pas être chargés pour le moment.':
      'Members cannot be loaded right now.',
  'Les notifications ne peuvent pas être chargées pour le moment.':
      'Notifications cannot be loaded right now.',
  'Les offres d’emploi et de formation s’afficheront selon ce pays, avec un filtre Tous les pays pour voir les autres.':
      'Job and training offers will be shown for this country, with an All countries filter to see the others.',
  'Les offres sont stockées sur cet appareil, en attendant une route serveur.':
      'Opportunities are stored on this device, waiting for a server route.',
  'Les présences ne peuvent pas être chargées pour le moment.':
      'Attendance cannot be loaded right now.',
  'Les réponses sont désactivées dans cette discussion.':
      'Replies are disabled in this conversation.',
  'Les résultats seront disponibles après la fin de l’élection.':
      'Results will be available after the election ends.',
  'Lesotho': 'Lesotho',
  'Lettonie': 'Latvia',
  'Lettres de Paul': 'Letters of Paul',
  'Lettres générales': 'General Letters',
  'Liban': 'Lebanon',
  'Liberia': 'Liberia',
  'Libye': 'Libya',
  'Lie ton compte Google pour sauvegarder tes enregistrements sur ton Drive.':
      'Link your Google account to back up your recordings to your Drive.',
  'Liechtenstein': 'Liechtenstein',
  'Lien audio (facultatif, sans fichier)':
      'Audio link (optional, without a file)',
  'Lien complet, par exemple YouTube, ou un fichier MP4.':
      'Full link, for example YouTube, or an MP4 file.',
  'Lien de la vidéo': 'Video link',
  'Lien rejeté.': 'Link rejected.',
  'Lien vers un verset': 'Link to a verse',
  'Lieu (facultatif)': 'Place (optional)',
  'Lieu : À confirmer': 'Place: to be confirmed',
  'Lieu de résidence': 'Place of residence',
  'Lieu à confirmer': 'Place to be confirmed',
  'Lire la playlist': 'Play the playlist',
  'Lire la vidéo': 'Play the video',
  'Lituanie': 'Lithuania',
  'Livre modifié.': 'Book updated.',
  'Livre publié.': 'Book published.',
  'Livre retiré du catalogue.': 'Book removed from the catalogue.',
  'Livres historiques': 'Historical Books',
  'Livres, membres, versets et actualités.': 'Books, members, verses and news.',
  'Lié à une entrée du journal': 'Linked to a journal entry',
  'Long terme': 'Long term',
  'Lutte contre les grossesses en milieu scolaire':
      'Fighting pregnancies in schools',
  'Luxembourg': 'Luxembourg',
  'L’accès à la caméra est refusé. Autorise la caméra dans les réglages, ou saisis le matricule.':
      'Camera access is denied. Allow the camera in settings, or enter the member number.',
  'L’annulation est enregistrée, l’attestation reste visible comme annulée.':
      'The cancellation is recorded, the certificate remains visible as cancelled.',
  'L’approbation finale rend la dépense payable. La sortie de trésorerie n’est comptée qu’au paiement effectif.':
      'Final approval makes the expense payable. The cash outflow is only counted when actually paid.',
  'L’enregistrement n’a pas pu être fait.': 'The recording could not be made.',
  'L’âge doit être un nombre.': 'Age must be a number.',
  'L’élection ne peut pas être chargée pour le moment.':
      'The election cannot be loaded right now.',
  'Ma Bibliothèque': 'My Library',
  'Ma carte de membre': 'My membership card',
  // Carte ISO ID-1, 9 déc. 2026 : nouveau design du tiroir.
  'Carte officielle de membre': 'Official membership card',
  'N° membre': 'Member no.',
  'ÉMIS :': 'ISSUED:',
  'EXP. :': 'EXP.:',
  'Touchez pour le verso ↻': 'Tap for the back ↻',
  'Touchez pour le recto ↺': 'Tap for the front ↺',
  'Détails de validité & cotisation': 'Validity & dues details',
  'Création': 'Created',
  'Expiration': 'Expiry',
  'Accès': 'Access',
  'Cultes, camps & retraites': 'Services, camps & retreats',
  '12 mois': '12 months',
  'Ma fonction': 'My role',
  'Macao': 'Macao',
  'Macédoine du Nord': 'North Macedonia',
  'Madagascar': 'Madagascar',
  'Magnétophone': 'Voice recorder',
  'Malaisie': 'Malaysia',
  'Malawi': 'Malawi',
  'Maldives': 'Maldives',
  'Malte': 'Malta',
  'Martinique': 'Martinique',
  'Masquer': 'Hide',
  'Matière': 'Subject',
  'Matière enregistrée.': 'Subject saved.',
  'Matière retirée.': 'Subject removed.',
  'Matricule ou nom': 'ID number or name',
  'Maurice': 'Mauritius',
  'Mauritanie': 'Mauritania',
  'Membre de la structure': 'Member of the structure',
  'Membres à découvrir': 'Members to discover',
  'Mensuel': 'Monthly',
  'Mentions du mur': 'Wall mentions',
  'Mes certificats et attestations': 'My certificates and attestations',
  'Mes documents': 'My documents',
  'Mes fonctions': 'My roles',
  'Mes paiements': 'My payments',
  'Mes playlists': 'My playlists',
  'Mes présences': 'My attendance',
  'Mes présences aux activités, cultes et camps.':
      'My attendance at activities, services and camps.',
  'Message supprimé': 'Message deleted',
  'Message vocal': 'Voice message',
  'Micro ou caméra refusé': 'Microphone or camera denied',
  'Micro ou caméra refusé : autorise le micro et la caméra dans les réglages pour appeler en vidéo.':
      'Microphone or camera denied: allow the microphone and camera in settings to make a video call.',
  'Micro refusé': 'Microphone denied',
  'Micro refusé : autorise le micro dans les réglages pour appeler.':
      'Microphone denied: allow the microphone in settings to call.',
  'Micronésie': 'Micronesia',
  'Microphone indisponible. Autorise le micro puis réessaie.':
      'Microphone unavailable. Allow the microphone, then try again.',
  'Microphone refusé. Autorise le micro puis réessaie.':
      'Microphone denied. Allow the microphone, then try again.',
  'Mobile Money': 'Mobile Money',
  'Modifier la publication': 'Edit the post',
  'Modifier la sélection': 'Edit the selection',
  'Modifier le budget': 'Edit the budget',
  'Modifier le verset': 'Edit the verse',
  'Modifier l’audio': 'Edit the audio',
  'Modifiez votre recherche ou changez de filtre.':
      'Adjust your search or change the filter.',
  'Modèle appliqué.': 'Template applied.',
  'Mois, 1 à 12, vide pour annuel': 'Month, 1 to 12, empty for annual',
  'Moldavie': 'Moldova',
  'Mon temps': 'My time',
  'Monaco': 'Monaco',
  'Mongolie': 'Mongolia',
  'Montant invalide ou comptes identiques.':
      'Invalid amount or identical accounts.',
  'Montserrat': 'Montserrat',
  'Monténégro': 'Montenegro',
  'Motif du rejet, obligatoire': 'Rejection reason, required',
  'Motif, obligatoire': 'Reason, required',
  'Mouvement pointé.': 'Movement matched.',
  'Moyen terme': 'Medium term',
  'Moyenne générale': 'Overall average',
  'Moyennes par matière': 'Averages per subject',
  'Mozambique': 'Mozambique',
  'MÉDITATION DU JOUR': 'MEDITATION OF THE DAY',
  'Méditation': 'Meditation',
  'Méditation Quotidienne': 'Daily Meditation',
  'Ménage + toilette': 'Cleaning and washing up',
  'Même période, mêmes écritures, mêmes taux, même résultat à chaque génération.':
      'Same period, same entries, same rates, same result every time.',
  'Namibie': 'Namibia',
  'Nauru': 'Nauru',
  'Nicaragua': 'Nicaragua',
  'Niger': 'Niger',
  'Niue': 'Niue',
  'Niveau d’étude': 'Level of education',
  'Nom de l’enregistrement': 'Recording name',
  'Nom du contact *': 'Contact name *',
  'Nom et montant requis.': 'Name and amount required.',
  'Nom et prénom': 'Full name',
  'Nom ou matricule de l’enfant…': "Child's name or ID…",
  'Nom ou matricule du membre…': "Member's name or ID…",
  'Nom, année et montant requis.': 'Name, year and amount required.',
  'Nom, matricule, fonction, rôle, établissement.':
      'Name, ID number, role, position, establishment.',
  'Non calculée': 'Not calculated',
  'Non justifiée': 'Not justified',
  'Non payée': 'Not paid',
  'Norvège': 'Norway',
  'Nos axes': 'Our focus areas',
  'Nos valeurs': 'Our values',
  'Note / 20': 'Grade / 20',
  'Note enregistrée.': 'Grade saved.',
  'Note retirée.': 'Grade removed.',
  'Noter une révélation': 'Note a revelation',
  'Notre histoire': 'Our story',
  'Notre objet, tel que défini dans nos statuts : amener la jeunesse à Dieu, créer des jeunes entrepreneurs, amener la jeunesse à prendre conscience du potentiel qu’elle possède, resserrer les liens amicaux entre les membres, et protéger les valeurs de la nation. Siège : Bingerville, Côte d’Ivoire.':
      'Our purpose, as defined in our statutes: to bring young people to God, to raise young entrepreneurs, to make young people aware of the potential they hold, to strengthen friendly bonds between members, and to protect the values of the nation. Head office: Bingerville, Côte d’Ivoire.',
  'Notre vision': 'Our vision',
  'Notre équipe': 'Our team',
  'Nous contacter': 'Contact us',
  'Nouveau budget': 'New budget',
  'Nouveau compte': 'New account',
  'Nouveau compte du plan': 'New chart account',
  'Nouvel appel': 'New call',
  'Nouvel audio': 'New audio',
  'Nouvelle discussion': 'New conversation',
  'Nouvelle discussion ?': 'Start a new conversation?',
  'La conversation avec l’assistant est effacée de cet appareil.':
      'The conversation with the assistant is erased from this device.',
  'Nouvelle nomination': 'New nomination',
  'Nouvelle offre': 'New opportunity',
  'Nouvelle personne': 'New person',
  'Nouvelle personne hors système': 'New person outside the system',
  'Nouvelle playlist': 'New playlist',
  'Nouvelle sélection': 'New selection',
  'Nouvelle écriture': 'New entry',
  'Nouvelle-Calédonie': 'New Caledonia',
  'Nouvelle-Zélande': 'New Zealand',
  'Numéro': 'Number',
  'Numéro de téléphone': 'Phone number',
  'Népal': 'Nepal',
  'Obligatoire pour une dépense': 'Required for an expense',
  'Observations': 'Notes',
  'Offre ajoutée.': 'Opportunity added.',
  'Offre retirée.': 'Opportunity removed.',
  'Oman': 'Oman',
  'Opportunité': 'Opportunity',
  'Opérations diverses': 'Miscellaneous operations',
  'Opérations en attente': 'Pending operations',
  'Organisez vos enseignements et chants favoris.':
      'Organise your favourite teachings and songs.',
  'Organisme (facultatif)': 'Organisation (optional)',
  'Ouganda': 'Uganda',
  'Ouverture du livre à la bascule.': 'The book opens when switched.',
  'Ouverture en cours…': 'Opening…',
  'Ouverture impossible pour le moment. Vérifiez votre connexion, puis réessayez.':
      'Cannot open right now. Check your connection, then try again.',
  'Ouvrir': 'Open',
  'Ouvrir mon journal': 'Open my journal',
  'Ouzbékistan': 'Uzbekistan',
  'PDF indisponible pour le moment.': 'PDF unavailable right now.',
  'PDF téléchargé.': 'PDF downloaded.',
  'PETIT PAS': 'SMALL STEP',
  'PRIÈRE': 'PRAYER',
  'PRIÈRE DU JOUR': 'PRAYER OF THE DAY',
  'Paiement confirmé, ta carte arrive.':
      'Payment confirmed, your card is coming.',
  'Paiement en cours de vérification': 'Payment being verified',
  'Paiement et badge': 'Payment and badge',
  'Paiement impossible pour le moment. Réessaie plus tard.':
      'Payment not possible right now. Try again later.',
  'Paiements': 'Payments',
  'Pakistan': 'Pakistan',
  'Palaos': 'Palau',
  'Palestine': 'Palestine',
  'Panama': 'Panama',
  'Papouasie-Nouvelle-Guinée': 'Papua New Guinea',
  'Par exemple 18:30.': 'For example 18:30.',
  'Par exemple Enseignement.': 'For example Teaching.',
  'Par exemple Jean 3:16': 'For example John 3:16',
  'Par ses propres moyens': 'By their own means',
  'Paraguay': 'Paraguay',
  'Parle, on t’écoute.': 'Speak, we are listening.',
  'Parler à la structure': 'Talk to the structure',
  'Parole vivante': 'Living Word',
  'Partager le texte': 'Share the text',
  'Partager l’image': 'Share the image',
  'Partager l’écran': 'Share screen',
  'Partager mon identifiant membre': 'Share my member ID',
  'Participant': 'Participant',
  'Participation': 'Participation',
  'Pas d’évolution sur cette période.': 'No change over this period.',
  'Pass masqué.': 'Pass hidden.',
  'Pass visible': 'Pass visible',
  'Pass visible.': 'Pass visible.',
  'Passif': 'Liabilities',
  'Pays de résidence': 'Country of residence',
  'Pension complète': 'Full board',
  'Personne pour le moment.': 'Nobody for now.',
  'Petit-déjeuner': 'Breakfast',
  'Philippines': 'Philippines',
  'Photo 5 Mo au plus, vidéo 25 Mo et 60 s au plus.':
      'Photo 5 MB max, video 25 MB and 60 s max.',
  'Photo facultative, pour votre carte de membre.':
      'Optional photo, for your membership card.',
  'Photo mise à jour.': 'Photo updated.',
  'Photo non enregistrée, vérifiez votre connexion.':
      'Photo not saved, check your connection.',
  'Photo/Vidéo': 'Photo/Video',
  'Photos': 'Photos',
  'Pince la photo pour recadrer.': 'Pinch the photo to crop.',
  'Pièce jointe': 'Attachment',
  'Plan': 'Chart',
  'Plan comptable vide.': 'Empty chart of accounts.',
  'Plan de lecture, 365 jours': 'Reading plan, 365 days',
  'Pointer': 'Match',
  'Points principaux': 'Main points',
  'Pologne': 'Poland',
  'Polynésie française': 'French Polynesia',
  'Porto Rico': 'Puerto Rico',
  'Pour appeler en vidéo, autorise le micro et la caméra dans les réglages de ton téléphone, puis reviens ici.':
      'To make a video call, allow the microphone and camera in your phone settings, then come back here.',
  'Pour appeler, autorise le micro dans les réglages de ton téléphone, puis reviens ici.':
      'To call, allow the microphone in your phone settings, then come back here.',
  'Pour choisir une photo, l’application a besoin d’accéder à tes photos.':
      'To choose a photo, the app needs access to your photos.',
  'Pour parler à la structure, écris dans la Messagerie : la discussion de la structure est en haut de la liste.':
      'To talk to the structure, write in Messaging: the structure’s conversation is at the top of the list.',
  'Pour scanner le QR code de la carte d’un membre, l’application a besoin de l’appareil photo.':
      'To scan a member card QR code, the app needs the camera.',
  'Poésie et sagesse': 'Poetry and Wisdom',
  'Prendre ce créneau': 'Take this slot',
  'Prier avec l’auteur': 'Pray with the author',
  'Prière de midi': 'Midday prayer',
  'Prière du matin': 'Morning prayer',
  'Prière du soir': 'Evening prayer',
  'Prochaine activité dans': 'Next activity in',
  'Produit': 'Revenue',
  'Produits, dons et cotisations': 'Income, donations and contributions',
  'Profession': 'Occupation',
  'Profession / fonction': 'Profession / role',
  'Profil introuvable.': 'Profile not found.',
  'Programme indisponible.': 'Programme unavailable.',
  'Programmes et activités': 'Programs and activities',
  'Prophètes': 'Prophets',
  'Protège la connexion des administrateurs par un code à 6 chiffres, en plus du mot de passe.':
      'Protects admin sign-in with a 6-digit code, in addition to the password.',
  'Précisions': 'Details',
  'Précisions médicales': 'Medical details',
  'Préparer un message': 'Prepare a message',
  'Présentation': 'About',
  'Prévu': 'Planned',
  'Prêt en réglage, à activer le jour du lancement.':
      'Ready in settings, to enable on launch day.',
  'Prête en réglage, lancement annoncé juillet 2027. À activer le jour venu, sans reconstruire.':
      'Ready in settings, launch announced for July 2027. Activate on the day, without rebuilding.',
  'Prête à activer': 'Ready to activate',
  'Public visé': 'Intended audience',
  'Publication impossible.': 'Could not publish.',
  'Publication partagée.': 'Post shared.',
  'Publication…': 'Publishing…',
  'Publier un audio': 'Publish an audio',
  'Publier un témoignage': 'Publish a testimony',
  'Publier une activité': 'Publish an activity',
  'Période clôturée verrouillée': 'Closed period locked',
  'Période clôturée, verrouillée, RG09.': 'Period closed, locked, RG09.',
  'Période, AAAA-MM': 'Period, YYYY-MM',
  'Période, AAAA-MM, vide pour tout': 'Period, YYYY-MM, empty for all',
  'Périodes clôturées': 'Closed periods',
  'Pérou': 'Peru',
  'QUESTION DU JOUR': 'QUESTION OF THE DAY',
  'QUIZ DU MOMENT': 'QUIZ OF THE MOMENT',
  'Qatar': 'Qatar',
  'Qu’avez-vous à partager aujourd’hui ?': 'What do you have to share today?',
  'Rang dans la classe (facultatif)': 'Rank in the class (optional)',
  'Rapport des budgets': 'Budget report',
  'Rapport des dépenses': 'Expense report',
  'Rapport des recettes': 'Income report',
  'Rapport par département': 'Report by department',
  'Rapport par événement': 'Report by event',
  'Rapprochement bancaire': 'Bank reconciliation',
  'Rassemblement, Enseignement 2, 4, 6, 8, Sortie':
      'Gathering, Teaching 2, 4, 6, 8, Outing',
  'Recette': 'Income',
  'Recette enregistrée.': 'Income recorded.',
  'Recettes': 'Income',
  'Recettes affectées': 'Allocated income',
  'Recettes du mois': 'Income this month',
  'Rechercher un libellé, une référence': 'Search a label, a reference',
  'Rechercher un livre': 'Search for a book',
  'Rechercher un membre…': 'Search for a member…',
  'Rechercher un mot, sans accents…': 'Search for a word, without accents…',
  'Rechercher un mot…': 'Search for a word…',
  'Rechercher un titre, un auteur…': 'Search for a title, an author…',
  'Rechercher un titre, un orateur, un thème…':
      'Search for a title, a speaker, a theme…',
  'Rechercher un verset…': 'Search for a verse…',
  'Rechercher une fonction': 'Search for a role',
  'Rechercher une publication, un membre…': 'Search for a post, a member…',
  'Rejet impossible.': 'Could not reject.',
  'Rejeter': 'Reject',
  'Rejeter ce lien': 'Reject this link',
  'Rejeter cette dépense': 'Reject this expense',
  'Rejetée': 'Rejected',
  'Rejetées': 'Rejected',
  'Relevé importé, mouvements à pointer.':
      'Statement imported, movements to match.',
  'Renommage impossible.': 'Could not rename.',
  'Renvoi impossible. Vérifiez votre connexion, puis réessayez.':
      'Could not resend. Check your connection, then try again.',
  'Repas': 'Meals',
  'Repos': 'Rest',
  'Reprendre la lecture': 'Resume reading',
  'Responsable de département': 'Department manager',
  'Retirer ce créneau': 'Remove this slot',
  'Retirer ce document': 'Remove this document',
  'Retirer ce livre ?': 'Remove this book?',
  'Retirer ce rôle': 'Remove this role',
  'Retirer cet audio ?': 'Remove this audio?',
  'Retirer cette inscription': 'Remove this registration',
  'Retirer cette offre': 'Remove this opportunity',
  'Retirer cette sélection ?': 'Remove this selection?',
  'Retirer des enregistrements': 'Remove from saved items',
  'Retirer le rôle': 'Remove the role',
  'Retirer l’audio': 'Remove the audio',
  'Retour au camp': 'Back to the camp',
  'Retour aux camps': 'Back to the camps',
  'Retour aux playlists': 'Back to playlists',
  'Retour vers la carte': 'Back to the card',
  'Retrait impossible.': 'Could not remove.',
  'Retraites en cours': 'Retreats in progress',
  'Rien de nouveau sur Google Drive.': 'Nothing new on Google Drive.',
  'Rien en attente.': 'Nothing pending.',
  'Roumanie': 'Romania',
  'Russie et Kazakhstan': 'Russia and Kazakhstan',
  'Rwanda': 'Rwanda',
  'RÉFLEXION': 'REFLECTION',
  'Réactions': 'Reactions',
  'Récents': 'Recent',
  'Réception confirmée • Finalisation imminente':
      'Receipt confirmed • Finalisation imminent',
  'Récit : ce qui a été vu': 'Account: what was seen',
  'Réenregistrer': 'Re-record',
  'Réfectoire': 'Dining hall',
  'Référence unique par opération': 'Unique reference per transaction',
  'Référence, type, montant, statut, moyen, membre.':
      'Reference, type, amount, status, method, member.',
  'Réinitialiser': 'Reset',
  'Réinsertion des jeunes en dépendance':
      'Helping young people in addiction rebuild their lives',
  'Répondre': 'Reply',
  'Répondre en audio': 'Reply with audio',
  'Réponse envoyée à l’auteur.': 'Reply sent to the author.',
  'République centrafricaine': 'Central African Republic',
  'République dominicaine': 'Dominican Republic',
  'Résultats': 'Results',
  'Réunion en ligne': 'Online meeting',
  'Réveil matinal': 'Early wake-up',
  'Révocation impossible.': 'Could not revoke.',
  'Révoquer cette nomination': 'Revoke this nomination',
  'Rôle attribué.': 'Role assigned.',
  'Rôle défini.': 'Role defined.',
  'Rôle retiré.': 'Role removed.',
  'Rôles': 'Roles',
  'Saint-Kitts-et-Nevis': 'Saint Kitts and Nevis',
  'Saint-Marin': 'San Marino',
  'Saint-Vincent-et-les-Grenadines': 'Saint Vincent and the Grenadines',
  'Sainte-Lucie': 'Saint Lucia',
  'Saisi à l’ouverture, avant l’import des historiques.':
      'Entered at opening, before importing history.',
  'Saisir un solde initial': 'Enter an opening balance',
  'Saisis l’e-mail de ton compte : un code à 6 chiffres, valable 15 minutes, te sera envoyé.':
      'Enter your account email: a 6-digit code, valid for 15 minutes, will be sent to you.',
  'Saisissez au moins 3 caractères.': 'Enter at least 3 characters.',
  'Saisissez le code à 6 chiffres de votre application d’authentification.':
      'Enter the 6-digit code from your authenticator app.',
  'Saisissez le code à 6 chiffres reçu.':
      'Enter the 6-digit code you received.',
  'Saisissez le code à 6 chiffres.': 'Enter the 6-digit code.',
  'Saisissez l’e-mail de votre compte.': 'Enter your account email.',
  'Saisissez-le pour terminer votre inscription.':
      'Enter it to complete your registration.',
  'Salvador': 'El Salvador',
  'Samoa': 'Samoa',
  'Samoa américaines': 'American Samoa',
  'Sans département': 'No department',
  'Sans fichier': 'No file',
  'Sans hébergement': 'No accommodation',
  'Sans justificatif, l’envoi est refusé.':
      'Without a supporting document, sending is refused.',
  'Sans mot de passe de sauvegarde défini, les enregistrements partent en clair sur votre Drive. Définissez-en un dans Paramètres, Sauvegarde, pour les chiffrer.':
      'Without a backup password set, recordings are sent unencrypted to your Drive. Set one in Settings, Backup, to encrypt them.',
  'Sans repas': 'No meals',
  'Sans type': 'No type',
  'Santé et contacts': 'Health and contacts',
  'Sao Tomé-et-Principe': 'Sao Tome and Principe',
  'Sauvegarde Google Drive': 'Google Drive backup',
  'Sauvegarde terminée,': 'Backup complete,',
  'Sauvegarder': 'Save',
  'Scanner un QR': 'Scan a QR code',
  'Scannez ce QR avec votre application d’authentification, puis saisissez le code affiché.':
      'Scan this QR code with your authenticator app, then enter the code shown.',
  'Scannez le QR dans votre application d’authentification, puis entrez le code à 6 chiffres.':
      'Scan the QR code in your authenticator app, then enter the 6-digit code.',
  'Scanné le': 'Scanned on',
  'Scanné par': 'Scanned by',
  'Scolarisation d’enfants défavorisés': 'Schooling for disadvantaged children',
  'Scores en direct': 'Live scores',
  'Se disposer • S’aligner • Rayonner': 'Prepare • Align • Shine',
  'Secrétariat et Appels, Côte d’Ivoire':
      'Secretariat and Calls, Côte d’Ivoire',
  'Selon taux du jour': 'At today’s rate',
  'Serbie': 'Serbia',
  'Ses messages & audios': 'Their messages & audios',
  'Ses publications disparaîtront de ton fil, et vous ne pourrez plus interagir.':
      'Their posts will disappear from your feed, and you will no longer be able to interact.',
  'Seuil atteint, alerte envoyée au responsable':
      'Threshold reached, alert sent to the manager',
  'Seuils d’alerte budget': 'Budget alert thresholds',
  'Sexe': 'Sex',
  'Seychelles': 'Seychelles',
  'Shalom, je suis l’assistant CP. Choisis un sujet ou écris ta question.':
      'Shalom, I am the CP assistant. Choose a topic or write your question.',
  'Sierra Leone': 'Sierra Leone',
  'Signalement envoyé. La structure va l’examiner.':
      'Report sent. The structure will review it.',
  'Signalement traité': 'Report handled',
  'Signaler': 'Report',
  'Signaler ce commentaire': 'Report this comment',
  'Signaler cette discussion': 'Report this conversation',
  'Signaler cette publication': 'Report this post',
  'Singapour': 'Singapore',
  'Slovaquie': 'Slovakia',
  'Slovénie': 'Slovenia',
  'Solde de clôture': 'Closing balance',
  'Solde initial': 'Opening balance',
  'Solde initial enregistré.': 'Opening balance recorded.',
  'Solde initial, facultatif': 'Opening balance, optional',
  'Somalie': 'Somalia',
  'Sorties': 'Expenses',
  "Sorties d'exploitation": 'Operating expenses',
  'Soudan': 'Sudan',
  'Soudan du Sud': 'South Sudan',
  'Sri Lanka': 'Sri Lanka',
  'Statistiques': 'Statistics',
  'Statistiques copiées.': 'Statistics copied.',
  'Statistiques de l’appel': 'Call statistics',
  'Statistiques indisponibles pour cet appel.':
      'Statistics unavailable for this call.',
  'Stocké sur cet appareil, jamais envoyé au serveur.':
      'Stored on this device, never sent to the server.',
  'Structure d’appartenance': 'Home structure',
  'Sujets fréquents': 'Frequent topics',
  'Suppression définitive du compte. Les paiements et les traces restent sous Compte supprimé, le matricule ne sera jamais réutilisé.':
      'Permanently delete the account. Payments and records remain under Deleted account; the registration number will never be reused.',
  'Supprimer cet enregistrement ?': 'Delete this recording?',
  'Supprimer cette actualité?': 'Delete this news item?',
  'Supprimer cette playlist ?': 'Delete this playlist?',
  'Supprimer la playlist': 'Delete the playlist',
  'Supprimer la question ?': 'Delete the question?',
  'Sur mon appareil': 'On my device',
  'Suriname': 'Suriname',
  'Surligner': 'Highlight',
  'Suède': 'Sweden',
  'Symboles et versets associés': 'Symbols and associated verses',
  'Syrie': 'Syria',
  'Sélection modifiée.': 'Selection updated.',
  'Sélection publiée.': 'Selection published.',
  'Sélections': 'Selections',
  'Sélections Connexion Prophétique': 'Connexion Prophétique selections',
  'Série (Côte d’Ivoire)': 'Series (Côte d’Ivoire)',
  'S’abonner : 100 000 FCFA par an': 'Subscribe: 100,000 FCFA per year',
  'TON VOTE': 'YOUR VOTE',
  'Ta réponse dépasse 30 s. Enregistre une réponse plus courte.':
      'Your reply is over 30 s. Record a shorter reply.',
  'Tadjikistan': 'Tajikistan',
  'Tanzanie': 'Tanzania',
  'Tarif par participant': 'Price per participant',
  'Taux historique conservé': 'Historical rate kept',
  'Taïwan': 'Taiwan',
  'Tchad': 'Chad',
  'Tchéquie': 'Czechia',
  'Texte du verset': 'Verse text',
  'Thaïlande': 'Thailand',
  'Thème et passages clés': 'Theme and key passages',
  'Timor-Leste': 'Timor-Leste',
  'Titre, auteur et prix (1 FCFA minimum) sont obligatoires.':
      'Title, author and price (1 FCFA minimum) are required.',
  'Toilette, Rupture + toilette': 'Washing up, break and washing up',
  'Tokelau': 'Tokelau',
  'Ton créneau': 'Your slot',
  'Ton profil, ton journal et tes réglages sont dans le tiroir, par le menu en haut à gauche.':
      'Your profile, journal and settings are in the drawer, via the menu at the top left.',
  'Ton sujet de prière a été transmis à la structure, en privé.':
      'Your prayer topic was sent to the structure, privately.',
  'Ton vote est enregistré par le serveur, un seul vote par membre, privé.':
      'Your vote is recorded by the server, one vote per member, private.',
  'Ton vote est enregistré par le serveur, un seul vote par membre.':
      'Your vote is recorded by the server, one vote per member.',
  'Ton vote est enregistré.': 'Your vote is recorded.',
  'Tonga': 'Tonga',
  'Total passif et actif net': 'Total liabilities and net assets',
  'Total à payer': 'Total to pay',
  'Totaux': 'Totals',
  'Touche le micro pour enregistrer un message audio.':
      'Tap the microphone to record an audio message.',
  'Toucher pour enregistrer': 'Tap to record',
  'Touchez pour prévisualiser • Activez à 1 000 FCFA':
      'Tap to preview • Activate at 1,000 FCFA',
  'Touchez pour rechercher, puis choisir une seule fonction.':
      'Tap to search, then choose a single role.',
  'Tous journaux': 'All journals',
  'Tous les orateurs': 'All speakers',
  'Tous les pays': 'All countries',
  'Tous statuts': 'All statuses',
  'Tous types': 'All types',
  'Tous vos enseignements et chants aimés':
      'All your favourite teachings and songs',
  'Tout marquer lu': 'Mark all as read',
  'Tout écouter': 'Listen to all',
  'Toute correction tracée': 'Every correction traced',
  'Toute la Bible en 365 jours': 'The whole Bible in 365 days',
  'Toute écriture équilibrée': 'Every entry balanced',
  'Toutes devises': 'All currencies',
  'Toutes les présences scannées.': 'All scanned attendances.',
  'Traitée': 'Handled',
  'Transaction': 'Transaction',
  'Transactions': 'Transactions',
  'Transfert enregistré.': 'Transfer recorded.',
  'Transfert entre comptes': 'Transfer between accounts',
  'Transfert interne, pas une recette': 'Internal transfer, not income',
  'Transferts': 'Transfers',
  'Transférer': 'Transfer',
  'Transparence financière': 'Financial transparency',
  'Traçabilité des actions de la structure. ':
      "Traceability of the structure's actions. ",
  'Trinité-et-Tobago': 'Trinidad and Tobago',
  'Trésorerie': 'Cash',
  'Trésorerie et actif': 'Cash and assets',
  'Tu as déjà voté pour cette élection.':
      'You have already voted in this election.',
  'Tu as prié': 'You prayed',
  'Tu peux refuser : elle ne sera plus jamais demandée, tu pourras l’activer toi-même dans les réglages du téléphone. Le micro et la caméra, eux, ne sont demandés qu’au moment où tu en as besoin, à l’acceptation d’un appel et à la bascule en vidéo.':
      'You can refuse: it will never be asked again, and you can enable it yourself in the phone settings. The microphone and camera are only requested when you need them, when accepting a call and when switching to video.',
  'Turkménistan': 'Turkmenistan',
  'Turquie': 'Türkiye',
  'Tuvalu': 'Tuvalu',
  'Type (facultatif)': 'Type (optional)',
  'Téléchargement impossible.': 'Could not download.',
  'Téléchargements hors ligne': 'Offline downloads',
  'Télécharger le bulletin': 'Download the report card',
  'Télécharger les inscriptions': 'Download the registrations',
  'Téléphone (facultatif)': 'Phone (optional)',
  'Téléphone du contact *': 'Contact phone *',
  'Téléversement de la miniature impossible.':
      'Could not upload the thumbnail.',
  'Téléversement de la vidéo impossible.': 'Could not upload the video.',
  'Téléversement de l’audio impossible.': 'Could not upload the audio.',
  'Téléversement de l’image impossible.': 'Could not upload the image.',
  'Témoignage envoyé, en attente de validation par le Bureau.':
      'Testimony sent, awaiting validation by the Office.',
  'Témoignages': 'Testimonies',
  'Ukraine': 'Ukraine',
  'Un code à 6 chiffres a été envoyé à': 'A 6-digit code was sent to',
  'Un fichier audio ou un lien, au choix.':
      'An audio file or a link, your choice.',
  'Un transfert interne n’est ni une recette ni une dépense, RG08.':
      'An internal transfer is neither income nor an expense, RG08.',
  'Une seule élection à la fois : la période ne doit chevaucher aucune autre élection.':
      'Only one election at a time: the period must not overlap any other election.',
  'Uruguay': 'Uruguay',
  'Valeurs de la nation': 'Values of the nation',
  'Validation enregistrée.': 'Validation recorded.',
  'Validations': 'Validations',
  'Validez le paiement sur votre téléphone MTN MoMo.':
      'Confirm the payment on your MTN MoMo phone.',
  'Validée, à payer': 'Approved, to be paid',
  'Vanuatu': 'Vanuatu',
  'Vatican': 'Vatican City',
  'Venezuela': 'Venezuela',
  'Verrouillée': 'Locked',
  'Versement suivant : aucun, total payé': 'Next payment: none, total paid',
  'Verset': 'Verse',
  'Verset de la story': 'Story verse',
  'Veuillez entrer un nom.': 'Please enter a name.',
  'Vider le cache': 'Clear cache',
  'Vider le cache local ?': 'Clear local cache?',
  'Vidéo trop lourde, 25 Mo maximum.': 'Video too large, 25 MB maximum.',
  'Vidéo trop volumineuse : 25 Mo au plus.': 'Video too large: 25 MB max.',
  'Vietnam': 'Vietnam',
  'Ville (facultatif)': 'City (optional)',
  'Ville de résidence': 'City of residence',
  'Visuel seul, la carte ne se modifie pas ici. Pour changer vos informations, ouvrez Mon profil depuis l’en-tête.':
      'Visual only, the card cannot be edited here. To change your information, open My profile from the header.',
  'Voir la carte du verset': 'See the verse card',
  'Voir le Bureau': 'See the board',
  'Voir le programme': 'See the programme',
  'Voir tout': 'See all',
  'Voir tout le Bureau': 'See the whole Office',
  'Voir tout le plan': 'See the full plan',
  'Vote enregistré.': 'Vote recorded.',
  'Vote impossible pour le moment.': 'Voting not possible right now.',
  'Vote impossible.': 'Could not vote.',
  'Votre brouillon est conservé sur cet appareil.':
      'Your draft is kept on this device.',
  'Votre reçu 1 000 FCFA est pris en compte':
      'Your 1,000 FCFA receipt has been received',
  'Vérification': 'Verification',
  'Vérification impossible pour le moment. Réessaie plus tard.':
      'Verification not possible right now. Try again later.',
  'Vérification impossible. Vérifiez votre connexion, puis réessayez.':
      'Verification failed. Check your connection, then try again.',
  'Vérification…': 'Verifying…',
  'Vérifie ton nouvel e-mail': 'Check your new email',
  'Vérifiez votre e-mail': 'Check your email',
  'Wallis-et-Futuna': 'Wallis and Futuna',
  'Yémen': 'Yemen',
  'Zambie': 'Zambia',
  'Zimbabwe': 'Zimbabwe',
  'année de création': 'year founded',
  'avr.': 'Apr.',
  'couvertes sur 24 h': 'covered over 24 h',
  'créneaux ajoutés.': 'slots added.',
  'dimanche': 'Sunday',
  'déc.': 'Dec.',
  'enregistrement(s)': 'recording(s)',
  'enregistrement(s) restauré(s).': 'recording(s) restored.',
  'févr.': 'Feb.',
  'iPhone · Connexion active': 'iPhone · Active connection',
  'janv.': 'Jan.',
  'jeudi': 'Thursday',
  'juil.': 'Jul.',
  'lundi': 'Monday',
  'mardi': 'Tuesday',
  'membres actifs': 'active members',
  'mercredi': 'Wednesday',
  'nov.': 'Nov.',
  'oct.': 'Oct.',
  'pièce': 'attachment',
  'samedi': 'Saturday',
  'sept.': 'Sep.',
  'tous les jours': 'every day',
  'vendredi': 'Friday',
  'À configurer : l’identifiant client Google n’est pas encore saisi dans l’application.':
      'To set up: the Google client ID has not been entered in the app yet.',
  'À confirmer.': 'To be confirmed.',
  'À cœur ouvert, Repas': 'Open heart, Meal',
  'À la une': 'Featured',
  'À l’inscription au Camp National Kairos, ton badge est créé automatiquement, avec ton nom, ta photo si elle est renseignée, ton matricule et un QR d’accès. Le camp coûte 15 000 FCFA, payable en six échéances de 2 500 FCFA. Les dates et le lieu du camp sont à confirmer.':
      'When you register for Camp National Kairos, your badge is created automatically, with your name, your photo if provided, your member number and an access QR code. The camp costs 15,000 FCFA, payable in six instalments of 2,500 FCFA. The camp dates and venue are to be confirmed.',
  'À l’instant': 'Just now',
  'À payer': 'To be paid',
  'À renseigner': 'To be provided',
  'À traiter maintenant': 'To handle now',
  'Âge': 'Age',
  'Âge invalide.': 'Invalid age.',
  'Ça sonne…': 'Ringing…',
  'ÉPINGLÉE': 'PINNED',
  'Échanges confidentiels': 'Confidential exchanges',
  'Échanges modérés par la structure':
      'Conversations moderated by the structure',
  'Écoute avant de publier.': 'Listen before publishing.',
  'Écouter le verset': 'Listen to the verse',
  'Écouter maintenant': 'Listen now',
  'Écrire un commentaire… (@ pour mentionner)':
      'Write a comment… (@ to mention)',
  'Écrire un message': 'Write a message',
  'Écrire une note…': 'Write a note…',
  'Écris ta question…': 'Write your question…',
  'Écriture comptabilisée jamais supprimée': 'Posted entry never deleted',
  'Écriture comptable liée': 'Linked accounting entry',
  'Écriture enregistrée.': 'Entry recorded.',
  'Écriture liée': 'Linked entry',
  'Édition Nationale': 'National Edition',
  'Église / structure d’appartenance': 'Church / organisation of belonging',
  'Égypte': 'Egypt',
  'Émission officielle avec identifiant unique et QR code.':
      'Official issue with unique ID and QR code.',
  'Épinglée': 'Pinned',
  'Équateur': 'Ecuador',
  'Équilibrée, donc enregistrable.': 'Balanced, so it can be recorded.',
  'Érythrée': 'Eritrea',
  'Établissement (facultatif)': 'Establishment (optional)',
  'État de trésorerie': 'Cash flow statement',
  'État de trésorerie vide pour cet exercice.':
      'Empty cash flow statement for this financial year.',
  'Éthiopie': 'Ethiopia',
  'Étiquette': 'Tag',
  'Étiquette…': 'Tag…',
  'Évangiles': 'Gospels',
  'Évolution': 'Trend',
  'Îles Caïmans': 'Cayman Islands',
  'Îles Cook': 'Cook Islands',
  'Îles Féroé': 'Faroe Islands',
  'Îles Malouines': 'Falkland Islands',
  'Îles Marshall': 'Marshall Islands',
  'Îles Salomon': 'Solomon Islands',
  'Îles Vierges américaines': 'U.S. Virgin Islands',
  'Îles Vierges britanniques': 'British Virgin Islands',
  'à confirmer': 'to be confirmed',
  '← Prière du jour': '← Prayer of the day',
  '−15 s': '−15 s',
  // Lot 1er déc. 2026, base 22d4fca, compléments.
  'Choisir le membre et délivrer': 'Choose the member and issue',
  'Choisir une image': 'Choose an image',
  'Date de début': 'Start date',
  'Date de fin': 'End date',
  'Enregistrement impossible. Vérifie le micro et le navigateur puis réessaie.':
      'Recording failed. Check the microphone and browser, then try again.',
  'Ex : Accueil & Protocole culte': 'E.g.: Welcome & Worship protocol',
  'Matières et bulletin': 'Subjects and report card',
  'Matricule du premier candidat': 'First candidate ID number',
  'Matricule d’un candidat': 'Candidate ID number',
  'Modifier le camp': 'Edit the camp',
  'Poste (facultatif)': 'Position (optional)',
  'Rechercher un élève…': 'Search a student…',
  // Lot 1er déc. 2026, base 3ccad8b, groupes 3b, 3c, 3d.
  // Connexion : filtres et réactions.
  'Prières': 'Prayers',
  'Versets': 'Verses',
  'Encouragement': 'Encouragement',
  "J'aime": 'Like',
  'Amen': 'Amen',
  // Librairie : catégories des livres.
  'Étude biblique': 'Bible study',
  'Jeunesse': 'Youth',
  'Vie chrétienne': 'Christian life',
  'À classer': 'To sort',
  // Comptabilité : catégories de recettes et de dépenses.
  'Contributions des membres': 'Member contributions',
  'Partenariats': 'Partnerships',
  'Sponsoring': 'Sponsorship',
  'Collectes': 'Collections',
  "Recettes d'événements": 'Event income',
  'Autres revenus': 'Other income',
  'Logistique': 'Logistics',
  'Communication': 'Communication',
  'Restauration': 'Catering',
  'Location': 'Rental',
  'Administration': 'Administration',
  'Événementiel': 'Events',
  'Social': 'Social',
  'Autres': 'Other',
  // Comptabilité : badge de statut, clé déjà dans _en.
  // Espace structure : fonctions des membres.
  'Président': 'President',
  'Secrétaire': 'Secretary',
  'Chantre': 'Chorister',
  'Organisateur': 'Organiser',
  'Leader': 'Leader',
  'PCA': 'PCA',
  'Coordinateur': 'Coordinator',
  'Toutes': 'All',
  // Camp : jours de la semaine.
  'Dimanche': 'Sunday',
  'Lundi': 'Monday',
  'Mardi': 'Tuesday',
  'Mercredi': 'Wednesday',
  'Jeudi': 'Thursday',
  'Vendredi': 'Friday',
  'Samedi': 'Saturday',
  // Jours abrégés pour les dates.
  'dim.': 'Sun.',
  'lun.': 'Mon.',
  'mar.': 'Tue.',
  'mer.': 'Wed.',
  'jeu.': 'Thu.',
  'ven.': 'Fri.',
  'sam.': 'Sat.',
  // Démarche administrative, clés déjà dans _en.
  // Cotisation.
  'Payée': 'Paid',
  'À régler': 'Due',
  'Régler ma cotisation': 'Pay my contribution',
  // Planification.
  'Planification': 'Planning',
  // Bible et Parole : morceaux fixes des textes interpolés.
  'chapitre': 'chapter',
  'chapitres': 'chapters',
  'Dernier chapitre lu': 'Last chapter read',
  'jours lus': 'days read',
  'titre': 'title',
  'titres': 'titles',
  'responsable importé.': 'manager imported.',
  'responsables importés.': 'managers imported.',
  // Jeux et Compétitions : réorganisation, 4 déc. 2026.
  'Jouer': 'Play',
  'Compétitions': 'Competitions',
  'Classements': 'Rankings',
  'Palmarès': 'Standings',
  'Palmarès officiel des compétitions terminées et homologuées.':
      'Official standings of finished and ratified competitions.',
  'Mes compétitions': 'My competitions',
  'Mes résultats': 'My results',
  'Aucun résultat enregistré pour le moment.': 'No result recorded yet.',
  'Organiser': 'Organize',
  'Thème du jour': 'Theme of the day',
  'Solo': 'Solo',
  'En équipe': 'Team',
  'Aucune compétition en équipe pour le moment.':
      'No team competition for now.',
  'Voir les compétitions de football': 'See the football competitions',
  'Vous n’êtes inscrit à aucune compétition pour le moment.':
      'You are not registered in any competition yet.',
  'Qualifications': 'Qualifications',
  'Voir les décisions ou en enregistrer une.':
      'See the decisions or record one.',
  'Voir les décisions': 'See the decisions',
  'Enregistrer une qualification': 'Record a qualification',
  'Créer une compétition': 'Create a competition',
  'Créer une saison': 'Create a season',
  'Modifier la phase annuelle': 'Change the annual phase',
  'Gérer les délégations': 'Manage the delegations',
  'Archiver une saison': 'Archive a season',
  'Voir la synthèse du Camp National': 'See the National Camp summary',
  'Tous les événements': 'All events',
  'Toutes les saisons': 'All seasons',
  'Toutes les disciplines': 'All disciplines',
  'Quiz biblique': 'Bible quiz',
  'Classement': 'Standings',
  // Chatbox intelligent, options A et B, 3 déc. 2026.
  'Ta cotisation de': 'Your contribution for',
  'est réglée, merci.': 'is settled, thank you.',
  'est en attente de validation par la structure.':
      'is waiting for validation by the structure.',
  'Elle est marquée par scan QR, sans demande préalable.':
      'It is marked by QR scan, with no prior request.',
  'Ta carte est payée et validée.': 'Your card is paid and validated.',
  'Ton paiement est en attente de validation par la structure.':
      'Your payment is waiting for validation by the structure.',
  'D’après tes Activités à venir :': 'From your Upcoming activities:',
  'D’après les actualités :': 'From the news:',
  'Ton badge est créé automatiquement à l’inscription, avec ton nom, ta photo si elle est renseignée, ton matricule et un QR d’accès.':
      'Your badge is created automatically when you register, with your name, your photo if provided, your number and an access QR.',
  'Je n’ai pas trouvé cette référence dans la Bible.':
      'I did not find this reference in the Bible.',
  'La Bible n’est pas disponible pour le moment, réessaie plus tard.':
      'The Bible is not available right now, try again later.',
  'Quel verset de': 'Which verse of',
  'Tu veux dire :': 'Did you mean:',

  '+ Note': '+ Grade',
  '+ Nouvel élève': '+ New student',
  '+ Nouvel établissement': '+ New establishment',
  '+ Nouvelle opération': '+ New transaction',
  '0 élève coché': '0 students checked',
  '1 élève coché': '1 student checked',
  '1 élève enregistré. Les autres ont été ignorés.':
      '1 student saved. The others were ignored.',
  'Affectation enregistrée.': 'Assignment saved.',
  'Affectation impossible.': 'Assignment failed.',
  'Affecter un membre': 'Assign a member',
  'Apocalypse': 'Revelation',
  'Archivage impossible pour le moment.': 'Archiving not possible right now.',
  'Archiver': 'Archive',
  'Archivée': 'Archived',
  'Aucun candidat éligible trouvé pour cette compétition.':
      'No eligible candidate found for this competition.',
  'Aucun compte. Créez un compte dans Comptabilité.':
      'No account. Create an account in Accounting.',
  'Aucun enseignement aujourd\'hui.': 'No teaching today.',
  'Aucun membre disponible.': 'No member available.',
  'Aucun personnage ne correspond à cette recherche.':
      'No character matches this search.',
  'Aucun verset ne correspond à cette recherche.':
      'No verse matches this search.',
  'Aucun établissement.': 'No establishment.',
  'Aucune compétition publiée pour le moment.': 'No competition published yet.',
  'Aucune compétition terminée et homologuée pour cette saison.':
      'No finished and approved competition for this season.',
  'Aucune décision enregistrée pour cette saison.':
      'No decision recorded for this season.',
  'Aucune délégation créée.': 'No delegation created.',
  'Aucune entrée': 'No entry',
  'Aucune opération enregistrée.': 'No transaction recorded.',
  'Aucune saison disponible. Demandez à l’administration nationale d’ouvrir une saison.':
      'No season available. Ask the national administration to open a season.',
  'Aucune épreuve n’est encore rattachée à cet événement.':
      'No event attached to this competition yet.',
  'Bureaux': 'Offices',
  'Camp National': 'National Camp',
  'Ce qu\'on extrait': 'What we extract',
  'Chargement des compétitions impossible.': 'Could not load the competitions.',
  'Choisir un fichier': 'Choose a file',
  'Cinq leçons': 'Five lessons',
  'Code unique': 'Unique code',
  'Compétitif — tournoi / championnat':
      'Competitive — tournament / championship',
  'Compétition créée.': 'Competition created.',
  'Compétition de structure': 'Structure competition',
  'Compétition indépendante': 'Independent competition',
  'Compétition source': 'Source competition',
  'Compétitions des délégations': 'Delegation competitions',
  'Confirmer les libellés': 'Confirm the labels',
  'Contact affiché au Bureau': 'Contact shown to the Office',
  'Contestations quiz en attente': 'Pending quiz disputes',
  'Création impossible pour le moment.': 'Creation not possible right now.',
  'Créer une délégation': 'Create a delegation',
  'Discipline': 'Discipline',
  'Décision': 'Decision',
  'Décision de qualification enregistrée.': 'Qualification decision saved.',
  'Décisions de qualification': 'Qualification decisions',
  'Décisions de qualification nationale': 'National qualification decisions',
  'Délégation créée.': 'Delegation created.',
  'Délégation organisatrice': 'Organizing delegation',
  'Délégation parente': 'Parent delegation',
  'Délégations': 'Delegations',
  'Enregistrer l\'opération': 'Save the transaction',
  'Enregistrer une décision de qualification': 'Save a qualification decision',
  'Enseignement du jour': 'Teaching of the day',
  'Entrée': 'Income',
  'Entrées par origine': 'Income by source',
  'Femmes de la Bible': 'Women of the Bible',
  'Fichier de la matrice, CSV ou Excel': 'Matrix file, CSV or Excel',
  'Finales du Camp National': 'National Camp finals',
  'Football': 'Football',
  'Football compétitif': 'Competitive football',
  'Football récréatif · hors classement national':
      'Recreational football · outside the national ranking',
  'Genèse': 'Genesis',
  'Homologation en attente': 'Approval pending',
  'Homologuée': 'Approved',
  'Homologuées': 'Approved',
  'Importer une matrice': 'Import a matrix',
  'Impossible de charger la synthèse du Camp National.':
      'Could not load the National Camp summary.',
  'Impossible de charger les candidats.': 'Could not load the candidates.',
  'Impossible de charger les compétitions.': 'Could not load the competitions.',
  'Impossible de charger les décisions.': 'Could not load the decisions.',
  'Inscriptions aux épreuves': 'Event registrations',
  'Inscriptions ouvertes': 'Registrations open',
  'Je le connais': 'I know it',
  'Jeux & Compétitions': 'Games & Competitions',
  // Jeux bibliques, lot du 11 déc. 2026.
  'Jeux bibliques': 'Bible Games',
  'Réponse verrouillée.': 'Answer locked.',
  'Quiz, duels et défis de cellule': 'Quiz, duels and cell challenges',
  'Quiz, duels et défis de cellule. Aucun argent, badge et connaissance.':
      'Quiz, duels and cell challenges. No money, badge and knowledge only.',
  '15 questions, difficulté croissante, paliers de sécurité aux questions 5 et 10. Jokers 50/50, Aide de la cellule, Avis du public.':
      '15 questions, rising difficulty, safety levels at questions 5 and 10. Lifelines 50/50, Cell help, Audience vote.',
  'Abandonner définitivement ?': 'Give up for good?',
  'Action impossible.': 'Action not possible.',
  'Aide de la cellule': 'Cell help',
  'Aide de la cellule demandée': 'Cell help requested',
  'Apparaître au classement doux': 'Appear in the gentle ranking',
  'Aucun duel pour le moment. Invitation valable 48 heures.':
      'No duel yet. Invitations are valid for 48 hours.',
  'Aucune question disponible.': 'No question available.',
  'Aucune réponse, joker rendu.': 'No answer, lifeline returned.',
  'Avis du public': 'Audience vote',
  'Cellule contre cellule, une semaine, moyenne par participant, minimum 5 membres, badge seulement.':
      'Cell against cell, one week, average per participant, minimum 5 members, badge only.',
  'Cellule à défier': 'Cell to challenge',
  'Cette partie sera comptée comme abandonnée.':
      'This game will count as given up.',
  'Choix libre, jamais obligatoire.': 'Free choice, never required.',
  'Classement doux': 'Gentle ranking',
  'Code copié.': 'Code copied.',
  'Code de duel': 'Duel code',
  'Code reçu': 'Code received',
  'Commencer les Paliers': 'Start Levels',
  'Copier le code': 'Copy the code',
  'Demande envoyée à ta cellule, 60 secondes.':
      'Request sent to your cell, 60 seconds.',
  'Duel': 'Duel',
  'Duels': 'Duels',
  'Défi de cellule': 'Cell challenge',
  'Défier une autre cellule': 'Challenge another cell',
  'Invitation de duel': 'Duel invitation',
  'Inviter en duel': 'Invite to a duel',
  'Joker indisponible.': 'Lifeline unavailable.',
  'Les duels et les paliers demandent une connexion. Le quiz solo reste jouable hors ligne.':
      'Duels and Levels need a connection. Solo quiz stays playable offline.',
  'Mode Paliers': 'Levels mode',
  'Niveau gardé': 'Level kept',
  'Oui, abandonner': 'Yes, give up',
  'Partage ce code à un membre. Il expire dans 48 heures.':
      'Share this code with a member. It expires in 48 hours.',
  'Partie terminée. Le résultat complet est dans la liste.':
      'Game finished. The full result is in the list.',
  'Personne au classement pour le moment.': 'Nobody in the ranking yet.',
  'Quiz du jour déjà joué': 'Daily quiz already played',
  'Refuser sans pénalité': 'Decline with no penalty',
  'Revanche': 'Rematch',
  'Réponse anonyme, 60 secondes, aucun nom affiché.':
      'Anonymous answer, 60 seconds, no name shown.',
  'Réponse non envoyée.': 'Answer not sent.',
  'Temps restant': 'Time left',
  'Ton niveau de sécurité est gardé.': 'Your safety level is kept.',
  'enregistrée': 'recorded',
  'jours': 'days',
  'pas encore': 'not yet',
  'points de connaissance': 'knowledge points',
  'État': 'Status',
  'établissements': 'establishments',
  'Journal des opérations': 'Transaction journal',
  'Justificatif obligatoire.': 'Supporting document required.',
  'LE BUREAU': 'THE OFFICE',
  'La décision est manuelle et historisée. Aucun quota ni classement automatique n’est appliqué.':
      'The decision is manual and recorded. No quota or automatic ranking is applied.',
  'La phase indique l’avancement de la saison. Elle ne détermine pas automatiquement les qualifiés.':
      'The phase shows how far the season has gone. It does not automatically decide who qualifies.',
  'Le déplacement porte sur tout le bureau d\'un établissement, vers la structure ou un autre établissement.':
      'The move covers the whole office of an establishment, to the structure or to another establishment.',
  'Le football compétitif peut suivre le parcours de validation et d’homologation.':
      'Competitive football can follow the validation and approval path.',
  'Le système lit les en-têtes du fichier et suggère ces libellés. Confirmez ou corrigez chaque libellé d’un tap, avant l’affichage des données.':
      'The system reads the file headers and suggests these labels. Confirm or correct each label with a tap, before the data is shown.',
  'Le titre doit contenir au moins 3 caractères.':
      'The title must contain at least 3 characters.',
  'Les matchs récréatifs restent hors homologation et du classement national.':
      'Recreational matches stay outside approval and the national ranking.',
  'Livre deutérocanonique': 'Deuterocanonical book',
  // Hénoch et audio de la Bible, 6 déc. 2026.
  'Hors des 66 livres': 'Outside the 66 books',
  'Hénoch': 'Enoch',
  // Hénoch en français, 6 déc. 2026.
  'Lire en anglais': 'Read in English',
  'Lire en français': 'Read in French',
  'Sans traduction française': 'No French translation',
  'Sans traduction anglaise': 'No English translation',
  'Sans équivalent en anglais.': 'No English equivalent.',
  'Sans équivalent en français.': 'No French equivalent.',
  'Téléchargé': 'Downloaded',
  'Téléchargement impossible, vérifiez votre connexion.':
      'Download failed, check your connection.',
  'Audio indisponible, lecture par la voix du téléphone.':
      'Audio unavailable, reading with the phone voice.',
  'Lecture par la voix du téléphone.': 'Read with the phone voice.',
  'Local': 'Local',
  'L’archivage est possible uniquement si toutes les compétitions sont terminées ou annulées et si aucune homologation ne reste en attente. Les résultats homologués resteront consultables dans les archives.':
      'Archiving is possible only when every competition is finished or cancelled and no approval is still pending. Approved results will stay available in the archives.',
  'L’histoire en détail': 'The story in detail',
  'Ma mémorisation': 'My memorization',
  'Marquer à revoir': 'Mark to review',
  'Masquer et réciter': 'Hide and recite',
  'Masquer l’indice': 'Hide the hint',
  'Matchs non résolus': 'Unresolved matches',
  'Matchs validés': 'Validated matches',
  'Matrice filtrée et triée. Cochez les élèves à enregistrer, un seul ou plusieurs, puis touchez Enregistrer. Les élèves non cochés sont ignorés.':
      'Matrix filtered and sorted. Check the students to save, one or several, then tap Save. Unchecked students are ignored.',
  'Motif obligatoire': 'Reason required',
  'Moyenne du trimestre · Trimestre 2': 'Term average · Term 2',
  'Moyenne pondérée': 'Weighted average',
  'Moyennes pondérées': 'Weighted averages',
  'National': 'National',
  'Niveau': 'Level',
  'Niveau suggéré d\'après le contenu du fichier. Touchez une autre pastille pour corriger.':
      'Level suggested from the file content. Tap another chip to correct it.',
  'Nom de l\'établissement': 'Establishment name',
  'Nom de la délégation': 'Delegation name',
  'Nommer responsable des compétitions': 'Appoint a competitions manager',
  'Non homologuée': 'Not approved',
  'Non qualifié': 'Not qualified',
  'Note sur 20': 'Grade out of 20',
  'Nouvel import': 'New import',
  'Nouvelle compétition': 'New competition',
  'Nouvelle saison': 'New season',
  'Origine suggérée': 'Suggested source',
  'Ou collez la matrice': 'Or paste the matrix',
  'Participe aux défis bibliques et aux compétitions de Connexion Prophétique.':
      'Take part in Bible challenges and Connexion Prophétique competitions.',
  'Participer': 'Take part',
  'Pas de série au collège.': 'No stream in middle school.',
  'Personnages': 'Characters',
  'Phase annuelle': 'Annual phase',
  'Phase de la saison': 'Season phase',
  'Phase de saison mise à jour.': 'Season phase updated.',
  'Plan de lecture, 7 jours': 'Reading plan, 7 days',
  'Prière courte': 'Short prayer',
  'Précisez la justification de la décision.':
      'State the reason for the decision.',
  'Qualifications nationales': 'National qualifications',
  'Qualifié': 'Qualified',
  'Questions pour réfléchir': 'Questions to think about',
  'Rattacher au Camp National': 'Attach to the National Camp',
  'Rechercher un membre': 'Search for a member',
  'Rechercher un personnage': 'Search for a character',
  'Rechercher un verset ou un thème': 'Search for a verse or a theme',
  'Rechercher un élève': 'Search for a student',
  'Repères': 'Landmarks',
  'Récréatif — matchs amicaux': 'Recreational — friendly matches',
  'Régional': 'Regional',
  'Réserve': 'Reserve',
  'Résultat du tri': 'Sort result',
  'Résultats quiz': 'Quiz results',
  'Révéler le texte': 'Reveal the text',
  'Saisie Notes': 'Grade entry',
  'Saisir une note': 'Enter a grade',
  'Saison': 'Season',
  'Saison archivée. Ses résultats restent accessibles via le filtre des saisons.':
      'Season archived. Its results stay available through the season filter.',
  'Saison créée.': 'Season created.',
  'Saison à archiver': 'Season to archive',
  'Solde de la structure': 'Structure balance',
  'Son nom': 'Name meaning',
  'Su': 'Known',
  'Su ✓': 'Known ✓',
  'Suivi des finales du Camp National': 'National Camp finals tracking',
  'Série': 'Stream',
  'Tentatives quiz en cours': 'Quiz attempts in progress',
  'Testaments': 'Testaments',
  'Tout cocher': 'Check all',
  'Tout décocher': 'Uncheck all',
  'Toutes les saisons sont déjà archivées.':
      'All seasons are already archived.',
  'Trier et afficher': 'Sort and show',
  'Trimestre': 'Term',
  'Type d\'opération': 'Transaction type',
  'Type de football': 'Football type',
  'Verset du jour, à apprendre aujourd’hui': 'Verse of the day, to learn today',
  'Verset hors des 66 livres.': 'Verse outside the 66 books.',
  'Verset à mémoriser': 'Verse to memorize',
  'Versets à mémoriser': 'Verses to memorize',
  'Vidéo invalide ou trop longue (60 secondes maximum).':
      'Invalid video or too long (60 seconds maximum).',
  'Vidéo trop volumineuse (25 Mo maximum).': 'Video too large (25 MB maximum).',
  'Vie, moments, leçon': 'Life, moments, lesson',
  'Voir le bulletin': 'View the report card',
  'Volume': 'Volume',
  'Volumes': 'Volumes',
  'Vue Parents': 'Parents view',
  'leçons': 'lessons',
  'lignes ignorées, élèves hors structure.':
      'lines ignored, students outside the structure.',
  'livres couverts': 'books covered',
  'matchs': 'matches',
  'membre': 'member',
  'personnages': 'characters',
  'versets sus': 'verses known',
  'Élève': 'Student',
  'Épreuves': 'Events',
  'Épreuves rattachées': 'Attached events',
  'Équipe': 'Team',
  'élèves cochés': 'students checked',

  'Accepter et corriger': 'Accept and correct',
  'Ajouter un joueur': 'Add a player',
  'Ajouter une question': 'Add a question',
  'Aucun enregistrement pour le moment.': 'No recording yet.',
  'Aucun joueur actif dans cet effectif.': 'No active player in this squad.',
  'Aucun joueur inscrit pour le moment.': 'No player registered yet.',
  'Aucun résultat enregistré.': 'No result recorded.',
  'Aucun résultat homologué enregistré.': 'No approved result recorded.',
  'Aucun élève. Créez un suivi dans Scolarité.':
      'No student. Create a follow-up in Schooling.',
  'Aucun événement enregistré.': 'No event recorded.',
  'Aucune inscription pour le moment.': 'No registration yet.',
  'Aucune tentative enregistrée.': 'No attempt recorded.',
  'Aucune équipe inscrite pour le moment.': 'No team registered yet.',
  'Cette compétition est un brouillon. La suppression est définitive.':
      'This competition is a draft. Deletion is final.',
  'Cette compétition n’a pas de mode de jeu.':
      'This competition has no game mode.',
  'Choisissez deux équipes différentes et une journée valide.':
      'Choose two different teams and a valid matchday.',
  'Choisissez une destination différente.': 'Choose a different destination.',
  'Collez la matrice ou choisissez un fichier.':
      'Paste the matrix or choose a file.',
  'Commencer le quiz': 'Start the quiz',
  'Composition enregistrée.': 'Lineup saved.',
  'Composition non renseignée.': 'Lineup not provided.',
  'Compétition supprimée.': 'Competition deleted.',
  'Confirmer la contestation': 'Confirm the dispute',
  'Confirmer le match amical': 'Confirm the friendly match',
  'Confirmer le score': 'Confirm the score',
  'Contestation en attente de décision.': 'Dispute awaiting a decision.',
  'Contester le résultat': 'Dispute the result',
  'Demander une vérification du résultat': 'Request a result check',
  'Donner par Wave': 'Give via Wave',
  'Dossier transmis à l’administration nationale.':
      'File sent to the national administration.',
  'Déplacement impossible pour ce bureau.':
      'Move not possible for this office.',
  'Enregistrer cette équipe': 'Save this team',
  'Entrées en jeu :': 'Substitutions:',
  'Feuille de match': 'Match sheet',
  'Feuilles de match validées :': 'Validated match sheets:',
  'Fiche du joueur mise à jour.': 'Player sheet updated.',
  'Historique en lecture seule : la rencontre a déjà reçu un résultat.':
      'History is read only: the match already has a result.',
  'Homologuer cette compétition ?': 'Approve this competition?',
  'Hors ligne, les contenus affichés sont ceux déjà chargés.':
      'Offline, the content shown is what was already loaded.',
  'Identifiant': 'ID',
  'Identifiant du joueur indisponible.': 'Player ID unavailable.',
  'Impossible de charger les classements.': 'Could not load the rankings.',
  'Indiquez au moins une réponse acceptée.':
      'Give at least one accepted answer.',
  'Indiquez un UUID de membre et un numéro de 1 à 99.':
      'Give a member UUID and a number from 1 to 99.',
  'Joueur ajouté à l’effectif.': 'Player added to the squad.',
  'Joueur retiré de l’effectif actif.': 'Player removed from the active squad.',
  'Journée': 'Matchday',
  'Justificatif obligatoire pour une dépense.':
      'Supporting document required for an expense.',
  'La compétition est terminée. Vous pouvez transmettre le dossier à l’administration nationale.':
      'The competition is over. You can send the file to the national administration.',
  'La minute doit être comprise entre 0 et 180.':
      'The minute must be between 0 and 180.',
  'Le': 'On',
  'Le calendrier n’a pas encore été publié.':
      'The calendar has not been published yet.',
  'Le chronomètre et la correction sont gérés par le serveur.':
      'The timer and the marking are handled by the server.',
  'Le classement sera disponible après validation des premiers résultats.':
      'The ranking will be available after the first results are validated.',
  'Le motif doit contenir au moins 5 caractères.':
      'The reason must contain at least 5 characters.',
  'Le nom de l’équipe doit contenir au moins 2 caractères.':
      'The team name must contain at least 2 characters.',
  'Le numéro doit être compris entre 1 et 99.':
      'The number must be between 1 and 99.',
  'Le questionnaire n’est pas encore publié.':
      'The questionnaire is not published yet.',
  'Lecture du fichier impossible.': 'Could not read the file.',
  'Lecture seule : résultat déjà soumis ou droits de gestion absents.':
      'Read only: result already submitted or no management rights.',
  'Les informations de cette rencontre sont incomplètes.':
      'The information for this match is incomplete.',
  'Les résultats seront publiés dans le palmarès national de leur discipline.':
      'The results will be published in the national honours list of their discipline.',
  'Libellé obligatoire.': 'Label required.',
  'L’énoncé doit contenir au moins 3 caractères.':
      'The question must contain at least 3 characters.',
  'Match amical confirmé.': 'Friendly match confirmed.',
  'Modifier la programmation': 'Change the schedule',
  'Modifier le joueur': 'Edit the player',
  'Nom et fonction obligatoires.': 'Name and role are required.',
  'Ouvrir dans le navigateur': 'Open in the browser',
  'Payé :': 'Paid:',
  'Programmation mise à jour.': 'Schedule updated.',
  'Programmer une rencontre': 'Schedule a match',
  'Question créée. Publiez-la lorsqu’elle est prête.':
      'Question created. Publish it when it is ready.',
  'Question modifiée.': 'Question updated.',
  'Questionnaire verrouillé : une tentative a déjà commencé. Les questions ne peuvent plus être modifiées.':
      'Questionnaire locked: an attempt has already started. The questions can no longer be changed.',
  'Remplaçant': 'Substitute',
  'Rencontre programmée.': 'Match scheduled.',
  'Renseignez les deux options du QCM.':
      'Fill in both multiple-choice options.',
  'Référence :': 'Reference:',
  'Répondez à chaque question, puis envoyez vos réponses.':
      'Answer every question, then send your answers.',
  'Réponse courte': 'Short answer',
  'Réponse à': 'Reply to',
  'Réponses envoyées. Résultat :': 'Answers sent. Result:',
  'Résultat contesté. Le classement reste inchangé.':
      'Result disputed. The ranking stays unchanged.',
  'Résultat validé et intégré au classement.':
      'Result validated and added to the ranking.',
  'Rôle de': 'Role of',
  'Saisir le résultat': 'Enter the result',
  'Saisir le score': 'Enter the score',
  'Score soumis à validation.': 'Score submitted for validation.',
  'Soumettre mes réponses': 'Submit my answers',
  'Soumettre à homologation': 'Submit for approval',
  'Suivi de': 'Follow-up for',
  'Supprimer cette compétition ?': 'Delete this competition?',
  'Supprimer la compétition': 'Delete the competition',
  'Toutes les délégations': 'All delegations',
  'Valider le résultat': 'Validate the result',
  'Valider, étape': 'Validate, step',
  'Versements validés :': 'Validated payments:',
  'Veuillez préciser un motif de refus (5 caractères minimum).':
      'Please state a reason for refusal (at least 5 characters).',
  'Votre demande de vérification a été transmise.':
      'Your check request has been sent.',
  'Votre tentative est commencée. Bonne chance !':
      'Your attempt has started. Good luck!',
  'Vérifiez le motif et le score corrigé.':
      'Check the reason and the corrected score.',
  'Vérifiez le numéro de journée et le format de date.':
      'Check the matchday number and the date format.',
  'Vérifiez les résultats avant de décider de leur publication nationale.':
      'Check the results before deciding on their national publication.',
  'copié': 'copied',
  'créée.': 'created.',
  'disparaîtra de vos playlists.': 'will disappear from your playlists.',
  'du plan': 'of the plan',
  'enregistré': 'saved',
  'joueur(s) sélectionné(s)': 'player(s) selected',
  'prête à être présentée': 'ready to be shown',
  'question(s) publiée(s).': 'question(s) published.',
  'Équipe :': 'Team:',
  'Équipe ajoutée.': 'Team added.',
  'Équipe mise à jour.': 'Team updated.',
  'Établissement créé.': 'Establishment created.',
  'Événement ajouté à la feuille de match.': 'Event added to the match sheet.',
  'Événements du match': 'Match events',
  'équipe(s) au classement.': 'team(s) in the ranking.',

  'Bloquer': 'Block',
  'Bulletin': 'Report card',
  'But': 'Goal',
  'Carton jaune': 'Yellow card',
  'Carton rouge': 'Red card',
  'Choix multiple (QCM)': 'Multiple choice (MCQ)',
  'Devoir': 'Homework',
  'Emploi': 'Job',
  'Examen': 'Exam',
  'Formation': 'Training',
  'Interrogation': 'Quiz',
  'Recommencer': 'Restart',
  'Remplacement': 'Substitution',
  'Stage': 'Internship',
  'Titulaire': 'Starter',
  'Vrai ou faux': 'True or false',
  'vers': 'to',

  'Rang': 'Rank',

  'Accès membre débloqué': 'Member access unlocked',
  'Anneau des 24 heures de la chaîne de prière,': '24-hour prayer chain ring,',
  'Aucun élève de la structure dans cette matrice.':
      'No student from the structure in this matrix.',
  'Aucune opération.': 'No transaction.',
  'Ce résultat restera dans le suivi récréatif et ne sera pas transmis au palmarès national.':
      'This result will stay in the recreational tracking and will not be sent to the national honours list.',
  'Confirmez le score': 'Confirm the score',
  'Connaître les personnes de la Bible aide à comprendre le texte. Chaque fiche raconte une vie, de la Genèse à l’Apocalypse.':
      'Knowing the people of the Bible helps to understand the text. Each card tells a life, from Genesis to Revelation.',
  'Créneau choisi,': 'Slot chosen,',
  'Date de génération :': 'Generated on:',
  'Des versets courts, choisis pour être appris par cœur. Lis le verset, masque le texte, récite le, puis marque le comme su quand tu le connais.':
      'Short verses, chosen to be learned by heart. Read the verse, hide the text, recite it, then mark it as known when you know it.',
  'Dépensé': 'Spent',
  'En ligne seulement : sans connexion, aucun compte n’est créé et aucune reconnexion serveur n’est possible. Vos contenus déjà chargés restent consultables hors ligne.':
      'Online only: without a connection, no account is created and no server reconnection is possible. Content already loaded stays available offline.',
  'Encaissement': 'Collection',
  'Engagées non payées :': 'Committed, unpaid:',
  'ID complet': 'Full ID',
  'Il reste à le prendre.': 'It still needs to be taken.',
  'La route /admin/evenements est réservée au compte administrateur général.':
      'The /admin/evenements route is reserved for the general administrator account.',
  'Les présences sont comptées à partir des feuilles validées; elles ne représentent pas le temps de jeu.':
      'Attendance is counted from validated sheets; they do not represent playing time.',
  'Les résultats non homologués ne sont pas publiés. Les disciplines possèdent des classements indépendants.':
      'Unapproved results are not published. Disciplines have independent rankings.',
  'L’ouverture a échoué. Réessayez.': 'Opening failed. Please try again.',
  'Matières': 'Subjects',
  'Moyenne générale :': 'Overall average:',
  'Notifications poussées': 'Push notifications',
  'Notifications poussées de CONNEXION PROPHÉTIQUE':
      'Push notifications from CONNEXION PROPHÉTIQUE',
  'Pour activer votre carte maintenant, payez par Wave.':
      'To activate your card now, pay by Wave.',
  'Pour payer maintenant, payez par Wave.': 'To pay now, pay with Wave.',
  'Présentation adaptée à un organisme sans but lucratif, actif net et fonds associatifs, pas un bilan de société commerciale. Montants en':
      'Presentation adapted to a non-profit organization, net assets and association funds, not a commercial company balance sheet. Amounts in',
  'Publication serveur refusée': 'Server publication refused',
  'Rang :': 'Rank:',
  'Repère : ne garde que la première lettre de chaque mot pour retrouver le texte.':
      'Hint: keep only the first letter of each word to find the text again.',
  'Récite le verset à voix haute, puis révèle le texte pour vérifier.':
      'Recite the verse out loud, then reveal the text to check.',
  'Sonnerie de fin du minuteur de prière':
      'End-of-timer ringtone for the prayer timer',
  'Textes bibliques : Louis Segond 1910. Quand le récit ne rapporte pas de chute, la fiche le dit simplement, sans forcer une rubrique.':
      'Bible texts: Louis Segond 1910. When the story reports no fall, the card says so plainly, without forcing a section.',
  'Ton sujet de prière reste privé, il est transmis à la structure par e-mail, sans affichage public. Écris-le ci-dessous.':
      'Your prayer request stays private, it is sent to the structure by email, with no public display. Write it below.',
  'Verset du jour et rappels, carillon doux':
      'Verse of the day and reminders, soft chime',
  'abonnés': 'subscribers',
  'bientôt disponible.': 'coming soon.',
  'consommé': 'used',
  'de ce camp ? Les paiements déjà faits restent en base.':
      'from this camp? Payments already made stay in the database.',
  'devise choisie, CAD par défaut.': 'chosen currency, CAD by default.',
  'heures couvertes sur 24. Toucher une heure libre pour la choisir.':
      'hours covered out of 24. Tap a free hour to choose it.',
  'ne gèrera plus l’application. Sa fiche reste.':
      'will no longer manage the app. Their file stays.',
  'pointés sur': 'matched out of',
  'publications': 'posts',
  'suivi(s) à accompagner, avec une moyenne en dessous de 10 sur 20.':
      'follow-up(s) to support, with an average below 10 out of 20.',
  'à vérifier. Les écarts restent visibles jusqu’à régularisation, jamais par suppression.':
      'to check. Differences stay visible until settled, never by deletion.',
  'élèves enregistrés. Les autres ont été ignorés.':
      'students saved. The others were ignored.',
  // Jeux et Compétitions reconstruit, 6 déc. 2026 : Quiz du jour,
  // Compétitions, Matchs entre membres, Suggéré pour toi, camp.
  '10 questions, 10 niveaux, 3 aides.': '10 questions, 10 levels, 3 helps.',
  '10 questions, une fois par jour.': '10 questions, once a day.',
  'Accepté': 'Accepted',
  'Adversaire': 'Opponent',
  'Ajout impossible pour le moment.': 'Could not add for now.',
  'Ajouter un questionnaire': 'Add a questionnaire',
  'Ajouter une question au quiz': 'Add a question to the quiz',
  'Aucun match pour le moment.': 'No match for now.',
  'Aucun questionnaire ajouté pour ce camp.':
      'No questionnaire added for this camp.',
  'Aucune compétition de quiz biblique.': 'No Bible quiz competition.',
  'Aucune compétition pour le moment.': 'No competition for now.',
  'Bien joué !': 'Well played!',
  'Bon début !': 'Good start!',
  'Bonne réponse.': 'Correct answer.',
  'Camp ou retraite': 'Camp or retreat',
  'Ce membre te défie. Accepte avant de jouer.':
      'This member challenges you. Accept before playing.',
  'Chargement impossible pour le moment.': 'Could not load for now.',
  'Commence par le Quiz du jour.': 'Start with the Daily quiz.',
  'Compétition': 'Competition',
  'Créer une compétition se fait dans l’Espace structure.':
      'Create a competition in the Organisation space.',
  'Défi envoyé.': 'Challenge sent.',
  'Défie un membre, 10 niveaux.': 'Challenge a member, 10 levels.',
  'Défie un membre, 10 questions, 10 niveaux.':
      'Challenge a member, 10 questions, 10 levels.',
  'Défier': 'Challenge',
  'Défier ce membre ?': 'Challenge this member?',
  'Déjà joué aujourd’hui.': 'Already played today.',
  'En attente de': 'Waiting for',
  'Envoi impossible pour le moment.': 'Could not send for now.',
  'Excellent !': 'Excellent!',
  'Impossible de charger.': 'Could not load.',
  'Impossible d’ouvrir la compétition.': 'Could not open the competition.',
  'Jeux': 'Games',
  'Jeux et Compétitions': 'Games and Competitions',
  'Joue pour recevoir des suggestions.': 'Play to receive suggestions.',
  'Jouer mon match': 'Play my match',
  'La bonne réponse est en vert.': 'The correct answer is in green.',
  'Le membre défié accepte avant que le match commence.':
      'The challenged member accepts before the match starts.',
  'Match': 'Match',
  'Match accepté.': 'Match accepted.',
  'Match contre': 'Match against',
  'Match refusé.': 'Match declined.',
  'Matchs': 'Matches',
  'Mes matchs': 'My matches',
  'Niveau atteint': 'Level reached',
  'Nouveau match': 'New match',
  'Parce que tu as joué un quiz sur': 'Because you played a quiz on',
  'Parce que tu as lu': 'Because you read',
  'Parce que tu as mémorisé des versets sur': 'Because you memorized verses on',
  'Pas encore joué': 'Not played yet',
  'Proposé pour': 'Suggested for',
  'Proposés dans Suggéré pendant le camp ou la retraite.':
      'Suggested in Suggested for you during the camp or retreat.',
  'Questionnaire ajouté.': 'Questionnaire added.',
  'Questionnaire retiré.': 'Questionnaire removed.',
  'Questionnaires du camp': 'Camp questionnaires',
  'Questions indisponibles pour le moment.': 'Questions unavailable for now.',
  'Quiz biblique contre les autres membres.':
      'Bible quiz against other members.',
  'Quiz du jour': 'Daily quiz',
  'Rejouer demain': 'Play again tomorrow',
  'Retour aux Jeux': 'Back to Games',
  'Retour aux matchs': 'Back to the matches',
  'Retrait impossible pour le moment.': 'Could not remove for now.',
  'Reviens demain': 'Come back tomorrow',
  'Résultat non enregistré.': 'Result not saved.',
  'Résultats enregistrés des deux côtés.': 'Results saved on both sides.',
  'Suggéré pour toi': 'Suggested for you',
  'Terminés': 'Finished',
  'Thème du': 'Theme of',
  'Voir les matchs': 'See the matches',
  'Votre adversaire a gagné.': 'Your opponent won.',
  'Vous avez gagné.': 'You won.',
  'Vous participez ✓': 'You are participating ✓',
  'Vous participez.': 'You are participating.',
  'questions': 'questions',
  'questions, le meilleur score finit en tête du classement.':
      'questions, the best score tops the ranking.',
  'À répondre': 'To answer',
  'Égalité.': 'Draw.',

  // Chaîne de prière 24 h, 6 déc. 2026 : cadran, requêtes, carte.
  'Cadran': 'Dial',
  'Requêtes': 'Requests',
  'heures couvertes': 'hours covered',
  'Partager le programme': 'Share the programme',
  'Choisissez une heure': 'Choose an hour',
  'Les 8 veilles': 'The 8 watches',
  'Toutes les heures': 'All hours',
  'Déposer une requête': 'Submit a request',
  'Votre sujet de prière': 'Your prayer request',
  'Heure de prière souhaitée': 'Preferred prayer hour',
  'Publier sur le mur': 'Post on the wall',
  "Requêtes d'intercession": 'Intercession requests',
  'Aucune requête publiée pour le moment.': 'No request posted yet.',
  'Voir le cadran dédié': 'See the dedicated dial',
  'Je soutiens en prière': 'I stand in prayer',
  'Mes heures de veille': 'My watch hours',
  // Rappel de créneau de prière, 11 déc. 2026.
  'Rappel de mon créneau': 'My slot reminder',
  'Activé': 'On',
  'Coupé': 'Off',
  'Une notification arrive 15 minutes avant le début de ton créneau. Coupé, aucune notification n’est envoyée.':
      'A notification arrives 15 minutes before your slot starts. Off, no notification is sent.',
  'Rappel coupé. Aucune notification ne sera envoyée, ni pour ton créneau, ni pour un créneau libre.':
      'Reminder off. No notification will be sent, neither for your slot nor for a free slot.',
  'Rappel à': 'Reminder at',
  '15 minutes avant': '15 minutes before',
  'Choisis une heure dans le cadran pour recevoir ton rappel.':
      'Choose an hour on the dial to receive your reminder.',
  'Invitation à': 'Invitation at',
  's’il n’est toujours pas pris': 'if it is still not taken',
  'Afficher la vue administrateur': 'Show the administrator view',
  'Masquer la vue administrateur': 'Hide the administrator view',
  'Réinitialiser la chaîne': 'Reset the chain',
  'Confirmer la réinitialisation': 'Confirm the reset',
  'Oui, tout effacer': 'Yes, erase everything',
  'La chaîne a été réinitialisée.': 'The chain has been reset.',
  'Requête publiée sur le mur.': 'Request posted on the wall.',
  'Requête retirée du mur.': 'Request removed from the wall.',
  'Retirer cette requête ?': 'Remove this request?',
  'Veille de': 'Watch of',
  '1 veilleur inscrit': '1 watcher signed up',
  'veilleurs inscrits': 'watchers signed up',
  'Aucun veilleur inscrit': 'No watcher signed up',
  'Partage impossible pour le moment.': 'Sharing is unavailable right now.',
  "Je m'inscris à cette heure": 'I sign up for this hour',
  'Me retirer de cette heure': 'Leave this hour',
  'Aucun veilleur inscrit pour le moment. Plusieurs veilleurs peuvent prier ensemble sur la même heure.':
      'No watcher signed up yet. Several watchers can pray together at the same hour.',
  'Cadran des 24 heures de la chaîne de prière,': '24-hour prayer chain dial,',
  'Ce QR ouvre la page de vérification du membre sur connexionprophetique.com. Il confirme votre inscription à la chaîne de prière.':
      'This QR opens the member verification page on connexionprophetique.com. It confirms your sign-up to the prayer chain.',
  'Heure de prière,': 'Prayer hour,',
  'Inscription confirmée pour': 'Sign-up confirmed for',
  'La chaîne de prière est publique. Votre sujet paraît sur le mur ci-dessous et les membres prient pour vous. Les sujets privés restent par e-mail, ils ne paraissent jamais ici.':
      'The prayer chain is public. Your request appears on the wall below and members pray for you. Private requests stay by email, they never appear here.',
  'La requête ne paraîtra plus sur le mur.':
      'The request will no longer appear on the wall.',
  'La réinitialisation de la chaîne est réservée aux administrateurs de la structure. Elle n’apparaît pas dans la vue des membres.':
      'Resetting the chain is reserved for the structure administrators. It does not appear in the member view.',
  'Le serveur de la structure reste la source de vérité pour les créneaux. Chaque inscription y est enregistrée et partagée avec tous les membres.':
      'The structure server stays the source of truth for the slots. Every sign-up is saved there and shared with all members.',
  'Les heures couvertes apparaissent en doré, avec le nombre de veilleurs inscrits.':
      'Covered hours appear in gold, with the number of watchers signed up.',
  'Les noms et les thèmes des veilles viennent du prototype. Ils restent à valider par la structure avant la mise en service.':
      'The watch names and themes come from the prototype. They still need validation by the structure before going live.',
  'Touchez un créneau du cadran ou de la grille pour voir les veilleurs et vous inscrire.':
      'Tap a slot on the dial or in the grid to see the watchers and sign up.',
  'Un cadran dédié à votre requête montrera cette heure à la communauté.':
      'A dedicated dial for your request will show this hour to the community.',
  'Vue administrateur. La réinitialisation efface toutes les inscriptions et toutes les requêtes publiées.':
      'Administrator view. Resetting erases every sign-up and every posted request.',
  'heures couvertes sur 24. Toucher un créneau pour le voir.':
      'hours covered out of 24. Tap a slot to see it.',
  'Écrivez votre sujet en quelques phrases courtes.':
      'Write your request in a few short sentences.',
  'Toutes les inscriptions et toutes les requêtes publiées seront effacées. Cette action ne peut pas être annulée.':
      'Every sign-up and every posted request will be erased. This cannot be undone.',
  // Encadrement spirituel, 9 déc. 2026 : l'écran Suivi
  // devient Encadrement, trois vues Jeune, Structure et
  // Responsable, plus les prières.
  'Encadrement': 'Mentoring',
  'Mon responsable affecté': 'My assigned mentor',
  'Responsable d’encadrement': 'Mentor',
  'Affecté': 'Assigned',
  'Contacter': 'Contact',
  'Demander un responsable': 'Request a mentor',
  'Suivi actif': 'Actively mentored',
  'Mes jeunes': 'My mentees',
  'À planifier': 'To be planned',
  'Dernier échange': 'Last exchange',
  'Suivis': 'Mentored',
  'Sans suivi': 'Without a mentor',
  'Affecter': 'Assign',
  'Affecter un responsable': 'Assign a mentor',
  'Changer de responsable': 'Change mentor',
  'Noter un échange': 'Record an exchange',
  'Votre note': 'Your note',
  'Aucun jeune dans ce filtre.': 'No youth in this filter.',
  'Aucun jeune affecté pour le moment.': 'No youth assigned yet.',
  'Aucun responsable attribué pour le moment.': 'No mentor assigned yet.',
  'Demande reçue': 'Request received',
  'Pas encore suivi': 'Not mentored yet',
  'Jeune': 'Youth',
  'Votre demande d’encadrement a été transmise à la structure.':
      'Your mentoring request has been sent to the structure.',
  'Vous êtes actuellement accompagné par': 'You are currently mentored by',
  'Responsable affecté.': 'Mentor assigned.',
  'Échange noté.': 'Exchange recorded.',
  'Actuel': 'Current',
  'jeune': 'young person',
  'jeunes': 'young people',
  'Accompagnement': 'Accompaniment',
  'Aucun responsable': 'No mentor',
  'Publié sous votre nom :': 'Posted under your name:',
  "Vous n'êtes inscrit à aucune heure pour le moment. Choisissez un créneau dans le cadran.":
      'You are not signed up for any hour yet. Choose a slot on the dial.',
  // Carte de membre d'exemple sur l'accueil, 9 déc. 2026.
  'Exemple': 'Example',
  'MEMBRE NUMÉRO': 'MEMBER NUMBER',
  'NOM COMPLET': 'FULL NAME',
  'FONCTION': 'ROLE',
  'ÉTABLISSEMENT': 'ESTABLISHMENT',
  "VALIDE JUSQU'AU": 'VALID UNTIL',
  'DURÉE': 'DURATION',
  'Cotisation à jour': 'Membership up to date',
  '1 an': '1 year',
  'Validité de la carte': 'Card validity',
  "Votre carte de membre est valable 1 an (12 mois) : créée en 10/2026, elle est valide jusqu'au 10/2027.":
      'Your membership card is valid for 1 year (12 months): created in 10/2026, it is valid until 10/2027.',
  'Il reste 12 mois de validité.': '12 months of validity remaining.',
  "Présentez le QR code à l'entrée des cultes, camps et retraites pour valider votre présence.":
      'Show the QR code at the entrance of services, camps and retreats to validate your attendance.',
  'Prénom Nom': 'First Name Last Name',
  // Dictionnaire et personnages bibliques, 9 déc. 2026, maquette validée.
  '1. La structure ajoute': '1. The structure adds it',
  '2. Le serveur publie': '2. The server publishes it',
  '3. Le membre synchronise': '3. The member synchronises',
  'Ajouter un mot au dictionnaire': 'Add a word to the dictionary',
  'Ajouter un personnage biblique': 'Add a Bible character',
  'Annuler la modification': 'Cancel the edit',
  'Aucun contenu pour le moment.': 'No content yet.',
  'Comment la nouveauté arrive chez les membres':
      'How new content reaches members',
  'Contenu sur le serveur': 'Content on the server',
  'Copie locale sur l’appareil': 'Local copy on the device',
  'Dernière synchronisation': 'Last synchronisation',
  'Dictionnaire et personnages': 'Dictionary and characters',
  'Elle remplit le formulaire dans l’espace structure.':
      'It fills in the form in the organisation space.',
  'Enregistrer la modification': 'Save the edit',
  'Enregistrer sur le serveur': 'Save on the server',
  'Hors ligne, copie locale affichée': 'Offline, local copy shown',
  'Indiquez le mot et sa définition.': 'Enter the word and its definition.',
  'Indiquez le nom et le résumé d’étude.':
      'Enter the name and the study summary.',
  'Jamais synchronisé. Le repli local est affiché.':
      'Never synchronised. The local fallback is shown.',
  'La fiche d’étude est enregistrée sur le serveur. Elle devient visible chez les membres après synchronisation.':
      'The study sheet is saved on the server. It becomes visible to members after synchronisation.',
  'Langue d’origine': 'Source language',
  'Le contenu ne peut pas être chargé pour le moment.':
      'The content cannot be loaded for the moment.',
  'Le mot est enregistré sur le serveur. Il devient visible chez les membres après synchronisation.':
      'The word is saved on the server. It becomes visible to members after synchronisation.',
  'Les entrées sont publiées aussitôt. Les membres les reçoivent à leur prochaine synchronisation.':
      'Entries are published at once. Members receive them at their next synchronisation.',
  'Leçon principale': 'Main lesson',
  'Livre principal': 'Main book',
  'L’application récupère l’entrée et la garde en copie locale.':
      'The app fetches the entry and keeps it in the local copy.',
  'L’entrée est publiée aussitôt.': 'The entry is published at once.',
  'Mot enregistré sur le serveur.': 'Word saved on the server.',
  'Mot retiré.': 'Word removed.',
  'Numéro Strong': 'Strong number',
  'Où le retrouver': 'Where to find them',
  'Personnage enregistré sur le serveur.': 'Character saved on the server.',
  'Personnage retiré.': 'Character removed.',
  'Rechercher un mot ou un personnage': 'Search a word or a character',
  'Retirer ce mot': 'Remove this word',
  'Retirer ce personnage': 'Remove this character',
  'Référence biblique': 'Bible reference',
  'Résumé d’étude': 'Study summary',
  'Synchronisation en cours…': 'Synchronising…',
  'Synchroniser': 'Synchronise',
  'Synchronisé avec le serveur': 'Synchronised with the server',
  'Translittération': 'Transliteration',
  'et': 'and',
  'Écriture originale': 'Original script',
  'Étude du mot': 'Word study',
  // Lots 1 à 3, 11 déc. 2026 au soir, maquettes validées.
  'Prochain créneau': 'Next slot',
  'Aucun prochain créneau.': 'No next slot.',
  'Atelier': 'Workshop',
  'Culte / Soirée': 'Service / Evening',
  'Évangélisation': 'Outreach',
  'Repas / Repos': 'Meals / Rest',
  'Tourner la roue': 'Turn the wheel',
  'Fond blanc du serveur': 'Server white background',
  'Passer le fond du serveur en blanc pur #FFFFFF. Seule la clé fond change, les autres clés restent inchangées.':
      'Set the server background to pure white #FFFFFF. Only the fond key changes, the other keys stay unchanged.',
  'Appliquer le fond blanc': 'Apply the white background',
  'Fond serveur vérifié : #FFFFFF. Autres clés inchangées. Ordre des sections avec temoignages, sans carte.':
      'Server background verified: #FFFFFF. Other keys unchanged. Section order with temoignages, without carte.',
  'Vérification du fond serveur incomplète.':
      'Server background verification incomplete.',
  'Fond serveur lu après envoi': 'Server background read after sending',
  'Autres clés inchangées': 'Other keys unchanged',
  'Ordre des sections': 'Section order',
  // Lot 4, 11 déc. 2026 nuit : six sujets Assistant CP.
  'Inscription au camp': 'Camp registration',
  'Offrir un camp': 'Gift a camp',
  'Changer d’établissement': 'Change establishment',
  'Reçus et paiements': 'Receipts and payments',
  'Bible hors ligne': 'Offline Bible',
  'Pour t’inscrire au camp, ouvre Camps, choisis le camp, puis touche S’inscrire. Le camp coûte 15 000 FCFA, payable en six échéances de 2 500 FCFA. Ton badge est créé automatiquement à l’inscription.':
      'To register for the camp, open Camps, choose the camp, then tap Register. The camp costs 15,000 FCFA, payable in six instalments of 2,500 FCFA. Your badge is created automatically when you register.',
  'Pour offrir un camp, ouvre Camps, choisis le camp, puis touche Offrir ce camp. Tu inscris la personne bénéficiaire avec son nom et son numéro ou son e-mail. Chaque personne coûte 15 000 FCFA, payable en six échéances de 2 500 FCFA.':
      'To gift a camp, open Camps, choose the camp, then tap Gift this camp. You register the beneficiary with their name and their phone number or email. Each person costs 15,000 FCFA, payable in six instalments of 2,500 FCFA.',
  'Sur l’écran de connexion, touche Mot de passe oublié ?. Saisis l’e-mail de ton compte, puis le code à 6 chiffres reçu par e-mail et ton nouveau mot de passe. Sans e-mail sur ton compte, parle à la structure.':
      'On the sign-in screen, tap Forgot password?. Enter your account email, then the 6-digit code received by email and your new password. If your account has no email, talk to the structure.',
  'Pour changer d’établissement, ouvre Mon profil, modifie le champ Établissement, puis enregistre. Le nouvel établissement s’affiche ensuite sur ta carte de membre.':
      'To change establishment, open My profile, edit the Establishment field, then save. The new establishment then appears on your membership card.',
  'Tes reçus et paiements sont dans Mes paiements. Chaque paiement confirmé y a sa facture à télécharger. Un paiement en attente n’a pas encore de facture.':
      'Your receipts and payments are in My payments. Each confirmed payment has its invoice to download there. A pending payment has no invoice yet.',
  'La Bible est embarquée dans l’application, Louis Segond 1910 en français et King James en anglais. Tu peux la lire sans connexion. L’audio d’un chapitre se télécharge depuis la vue lecture, avec le bouton Télécharger.':
      'The Bible is built into the app, Louis Segond 1910 in French and King James in English. You can read it without a connection. Chapter audio downloads from the reading view, with the Download button.',
  'Ouvrir Camps': 'Open Camps',
  'Ouvrir Mon profil': 'Open My profile',
  'Voir Mes paiements': 'See My payments',
  // Lot 5, 11 déc. 2026 nuit : cours bibliques structurés.
  'Cours bibliques': 'Bible courses',
  'Découvrir la Bible': 'Discovering the Bible',
  'Au commencement': 'In the beginning',
  'La Parole au commencement': 'The Word in the beginning',
  'Présenter ses besoins à Dieu': 'Presenting your needs to God',
  'Chercher d’abord le royaume': 'Seek first the kingdom',
  'Persévérer dans la prière': 'Persevering in prayer',
  'Foi et confiance': 'Faith and trust',
  'L’Éternel est mon berger': 'The Lord is my shepherd',
  'Se confier de tout son cœur': 'Trust with all your heart',
  'Contenu d’exemple à valider par la structure. Lis le verset, puis réponds aux trois questions.':
      'Example content to be approved by the structure. Read the verse, then answer the three questions.',
  'Selon Genèse 1:1, qui créa les cieux et la terre ?':
      'According to Genesis 1:1, who created the heavens and the earth?',
  'Les cieux et la terre': 'The heavens and the earth',
  'Un temple': 'A temple',
  'Une ville': 'A city',
  'Quel livre ouvre la Bible ?': 'Which book opens the Bible?',
  'Selon Jean 1:1, qu’était la Parole au commencement ?':
      'According to John 1:1, what was the Word in the beginning?',
  'Elle était Dieu': 'It was God',
  'Elle était un ange': 'It was an angel',
  'Elle était un livre': 'It was a book',
  'Selon Jean 1:1, avec qui était la Parole ?':
      'According to John 1:1, with whom was the Word?',
  'Avec Dieu': 'With God',
  'Avec Moïse': 'With Moses',
  'Avec Jean': 'With John',
  'Dans quel évangile se trouve Jean 1:1 ?':
      'In which Gospel is John 1:1 found?',
  'Selon Philippiens 4:6, comment présenter ses besoins à Dieu ?':
      'According to Philippians 4:6, how should you present your needs to God?',
  'Par des prières et des supplications': 'By prayer and supplication',
  'Par un paiement': 'By a payment',
  'Par un voyage': 'By a journey',
  'Selon Philippiens 4:6, avec quoi accompagner ses prières ?':
      'According to Philippians 4:6, with what should prayer be accompanied?',
  'Des actions de grâces': 'Thanksgiving',
  'Des inquiétudes': 'Worries',
  'Des dons': 'Gifts',
  'Selon Philippiens 4:6, de quoi ne faut-il pas s’inquiéter ?':
      'According to Philippians 4:6, what should you not worry about?',
  'De rien': 'Nothing',
  'De la prière': 'Prayer',
  'Selon Matthieu 6:33, que chercher premièrement ?':
      'According to Matthew 6:33, what should you seek first?',
  'Le royaume et la justice de Dieu':
      'The kingdom of God and his righteousness',
  'Les richesses': 'Riches',
  'La renommée': 'Fame',
  'Selon Matthieu 6:33, que sera donné par-dessus ?':
      'According to Matthew 6:33, what will be added?',
  'Toutes ces choses': 'All these things',
  'Un camp': 'A camp',
  'Une carte': 'A card',
  'Dans quel évangile se trouve Matthieu 6:33 ?':
      'In which Gospel is Matthew 6:33 found?',
  'Selon Psaume 23:1, qui est le berger ?':
      'According to Psalm 23:1, who is the shepherd?',
  'Selon Psaume 23:1, de quoi le psalmiste ne manque-t-il pas ?':
      'According to Psalm 23:1, what does the psalmist not lack?',
  'De troupeaux': 'Flocks',
  'D’ennemis': 'Enemies',
  'Quel psaume commence par L’Éternel est mon berger ?':
      'Which psalm begins with The Lord is my shepherd?',
  'Psaume 23': 'Psalm 23',
  'Psaume 1': 'Psalm 1',
  'Psaume 119': 'Psalm 119',
  'Selon Proverbes 3:5, en qui se confier ?':
      'According to Proverbs 3:5, in whom should you trust?',
  'En l’Éternel': 'In the Lord',
  'En sa sagesse': 'In your own wisdom',
  'En ses richesses': 'In your riches',
  'Selon Proverbes 3:5, de tout quoi se confier en l’Éternel ?':
      'According to Proverbs 3:5, with all of what should you trust in the Lord?',
  'De tout son cœur': 'With all your heart',
  'De toute sa force': 'With all your strength',
  'De tout son temps': 'With all your time',
  'Selon Proverbes 3:5, sur quoi ne pas s’appuyer ?':
      'According to Proverbs 3:5, on what should you not lean?',
  'Sur sa sagesse': 'On your own wisdom',
  'Sur l’Éternel': 'On the Lord',
  'Sur son cœur': 'On your heart',
  'Contenu d’exemple à valider par la structure. Ce n’est pas encore un enseignement officiel.':
      'Example content to be approved by the structure. This is not yet official teaching.',
  'Connecte-toi pour suivre ta progression sur ton compte.':
      'Sign in to track your progress on your account.',
  'Progression indisponible pour le moment. Vérifie ta connexion, puis réessaie.':
      'Progress unavailable for now. Check your connection, then try again.',
  'Ta progression': 'Your progress',
  'Leçon terminée': 'Lesson completed',
  'Verset et quiz de 3 questions': 'Verse and 3-question quiz',
  'Termine la leçon précédente pour débloquer celle-ci.':
      'Complete the previous lesson to unlock this one.',
  'Verset indisponible pour le moment.': 'Verse unavailable for now.',
  'Commentaire de la structure': 'Comment from the structure',
  'Commentaire validé à venir, la structure ne l’a pas encore fourni.':
      'Approved comment to come, the structure has not provided it yet.',
  'Quiz, 3 questions': 'Quiz, 3 questions',
  'Deux bonnes réponses valident la leçon.':
      'Two correct answers complete the lesson.',
  'Bonnes réponses': 'Correct answers',
  'Valider la leçon': 'Complete the lesson',
  'Leçon déjà terminée, valider à nouveau':
      'Lesson already completed, complete again',
  'Il faut deux bonnes réponses pour valider la leçon. Relis le verset, puis recommence.':
      'You need two correct answers to complete the lesson. Read the verse again, then start over.',
  'Recommencer le quiz': 'Restart the quiz',
  'Pas tout à fait. Relis': 'Not quite. Read',
  'Validation impossible pour le moment. Vérifie ta connexion, puis réessaie.':
      'Could not complete for now. Check your connection, then try again.',
  'Dieu': 'God',
  'Moïse': 'Moses',
  'Abraham': 'Abraham',
  'Exode': 'Exodus',
  'Psaumes': 'Psalms',
  'Jean': 'John',
  'Marc': 'Mark',
  'Luc': 'Luke',
  'Matthieu': 'Matthew',
  'L’Éternel': 'The Lord',
  'David': 'David',
  // Lots 6 et 7, 11 déc. 2026 nuit : synchronisation du
  // compte, Bible hors ligne, export des données.
  'Mes données': 'My data',
  'Synchronisation du compte': 'Account sync',
  'Favoris, plan de lecture et dernier chapitre, tous appareils':
      'Favourites, reading plan and last chapter, on every device',
  'En attente de connexion': 'Waiting for connection',
  'Échec, vos données restent sur cet appareil':
      'Failed, your data stays on this device',
  'Bible hors ligne, Louis Segond 1910': 'Offline Bible, Louis Segond 1910',
  'Bible hors ligne, King James': 'Offline Bible, King James',
  'Texte déjà dans l’application, aucun téléchargement':
      'Text already in the app, no download',
  'Prête hors ligne': 'Ready offline',
  'Non activée sur cet appareil': 'Not enabled on this device',
  'Désactiver cette version hors ligne ?': 'Disable this offline version?',
  'La marque locale est retirée. Le texte reste dans l’application et la lecture sans connexion reste possible.':
      'The local mark is removed. The text stays in the app and reading without a connection stays possible.',
  'Exporter mes données': 'Export my data',
  'Un seul fichier, profil, carte, cotisations, inscriptions, notes, favoris et progression':
      'One file, profile, card, contributions, registrations, notes, favourites and progress',
  'Connectez-vous pour exporter vos données.': 'Sign in to export your data.',
  'Version Bible indisponible sur cet appareil.':
      'Bible version unavailable on this device.',
  // Lots 8 et 9, 11 déc. 2026 : états UX et premiers pas.
  'Avancement de la demande': 'Request progress',
  'Ce contenu n’existe plus. Revenez en arrière, puis réessayez.':
      'This content no longer exists. Go back, then try again.',
  'Ce fichier est trop lourd. Choisissez un fichier plus petit, puis réessayez.':
      'This file is too large. Choose a smaller file, then try again.',
  'Ce paiement n’a pas été confirmé par le prestataire. Aucun montant n’a été encaissé pour cette demande. Revenez en arrière et recommencez, sans doublon.':
      'The provider did not confirm this payment. No amount was taken for this request. Go back and start again, with no duplicate.',
  'Ce paiement n’a pas été confirmé par le prestataire. Aucun montant n’a été encaissé pour cette demande. Vous pouvez recommencer, sans doublon.':
      'The provider did not confirm this payment. No amount was taken for this request. You can start again, with no duplicate.',
  'Cette action a déjà été faite. Actualisez la page pour voir le résultat.':
      'This has already been done. Refresh the page to see the result.',
  'Chargement en cours': 'Loading',
  'Choisir mon établissement': 'Choose my establishment',
  'Compléter mon profil': 'Complete my profile',
  'Cotisation du mois': 'This month’s contribution',
  'De': 'From',
  'Elle n’est pas encore confirmée ce mois. Vous pouvez la payer quand vous voulez, rien n’est bloqué.':
      'It is not confirmed yet this month. You can pay it whenever you like, nothing is blocked.',
  'Erreur de chargement': 'Loading error',
  'Favori retiré.': 'Favourite removed.',
  'Heures calmes': 'Quiet hours',
  'Hors ligne. Les contenus affichés sont ceux déjà chargés.':
      'Offline. The content shown is what was already loaded.',
  'La connexion est trop lente. Vérifiez votre réseau, puis réessayez.':
      'The connection is too slow. Check your network, then try again.',
  'Le serveur a un souci passager. Réessayez dans un moment.':
      'The server has a temporary problem. Try again in a moment.',
  'Lire la Bible': 'Read the Bible',
  'Lire le règlement du camp': 'Read the camp rules',
  'Masquer les premiers pas': 'Hide first steps',
  'M’inscrire à un camp': 'Register for a camp',
  'Ne pas déranger la nuit': 'Do not disturb at night',
  'Paiement confirmé. Votre reçu est disponible tout de suite.':
      'Payment confirmed. Your receipt is available right away.',
  'Paiement non confirmé.': 'Payment not confirmed.',
  'Pas de connexion au serveur. Vérifiez votre réseau, puis réessayez.':
      'No connection to the server. Check your network, then try again.',
  'Payer ma cotisation': 'Pay my contribution',
  'Pendant ces heures, aucune notification poussée, sauf un appel. La cloche garde tout.':
      'During these hours, no push notifications, except a call. The bell keeps everything.',
  'Premiers pas': 'First steps',
  'Prendre un créneau de prière': 'Take a prayer slot',
  'Progression des premiers pas': 'First steps progress',
  'Quelque chose n’a pas marché. Réessayez dans un moment.':
      'Something did not work. Try again in a moment.',
  'Recommencer le paiement': 'Start the payment again',
  'Retirer des favoris': 'Remove from favourites',
  'Trop de demandes en peu de temps. Attendez un moment, puis réessayez.':
      'Too many requests in a short time. Wait a moment, then try again.',
  'Télécharger mon reçu': 'Download my receipt',
  'Votre demande est bien reçue et reste privée. La structure la traite en général sous 7 jours. Vous suivez son avancement ici, dans Mes demandes d’aide.':
      'Your request has been received and stays private. The organisation usually handles it within 7 days. You can follow its progress here, under My help requests.',
  'Votre session n’est plus valable. Reconnectez-vous, puis réessayez.':
      'Your session is no longer valid. Sign in again, then try again.',
  'à': 'to',
  'Le catalogue ne peut pas être chargé. Vérifiez votre connexion, puis réessayez.':
      'The catalogue cannot be loaded. Check your connection, then try again.',
  'Vos notes ne peuvent pas être chargées. Vérifiez votre connexion, puis réessayez.':
      'Your notes cannot be loaded. Check your connection, then try again.',
  // Lots A et B, 11 déc. 2026 : Média Chrétien et carte.
  'Aide carte': 'Card help',
  'Apple Wallet et Google Wallet ne sont pas disponibles. Ils exigent un service signé payant. Le PNG et le PDF restent utilisables.':
      'Apple Wallet and Google Wallet are not available. They require a paid signed service. PNG and PDF remain available.',
  'Approuver': 'Approve',
  'Aucun contenu publié dans cette rubrique pour le moment.':
      'No content published in this section yet.',
  'Brouillon, programmation et modération du Bureau avant mise en ligne.':
      'Drafts, scheduling and Board moderation before going live.',
  'Calendrier éditorial': 'Editorial calendar',
  'Carte expirée. Renouvelez en un geste. Aucun blocage pour cotisation impayée.':
      'Card expired. Renew in one step. No blocking for unpaid contributions.',
  'Carte exportée.': 'Card exported.',
  'Carte perdue ou téléphone volé': 'Lost card or stolen phone',
  'Carte provisoire, en attente de validation par la structure.':
      'Provisional card, awaiting approval by the organisation.',
  'Contenus indisponibles. Vérifiez la connexion.':
      'Content unavailable. Check your connection.',
  'Département sous tutelle de CONNEXION PROPHÉTIQUE':
      'Department under CONNEXION PROPHÉTIQUE',
  'Directs': 'Live streams',
  'Envoyer au Bureau': 'Send to the Board',
  'En modération': 'In moderation',
  'Enseignements, actualités, témoignages et directs':
      'Teachings, news, testimonies and live streams',
  'Expiration proche': 'Expiring soon',
  'Export de la carte impossible.': 'Card export failed.',
  'La photo se change dans Mon profil.': 'Change your photo in My profile.',
  'Le QR ne se scanne pas': 'The QR code will not scan',
  'Lien Facebook enregistré.': 'Facebook link saved.',
  'Lien de la page Facebook': 'Facebook page link',
  'Lien indisponible.': 'Link unavailable.',
  'Lien refusé. Adresse https de facebook.com seulement.':
      'Link refused. Facebook.com https addresses only.',
  'Modération du Bureau': 'Board moderation',
  'Modération enregistrée.': 'Moderation saved.',
  'Modération impossible. Réessayez.': 'Moderation failed. Try again.',
  'Média Chrétien': 'Christian Media',
  'Ouvrez Présenter ma carte, augmentez la luminosité, ou donnez le matricule.':
      'Open Present my card, raise the brightness, or give your member number.',
  'Page Facebook': 'Facebook page',
  'Partager sur Facebook': 'Share on Facebook',
  'Prévenez la structure pour bloquer l’ancien QR. Votre matricule reste le même.':
      'Tell the organisation to block the old QR code. Your member number stays the same.',
  'Programmer une date': 'Schedule a date',
  'Programmé le': 'Scheduled for',
  'Présenter ma carte': 'Present my card',
  'Publication de la structure': 'Organisation publishing',
  'Publication enregistrée.': 'Publication saved.',
  'Publication et calendrier éditorial': 'Publishing and editorial calendar',
  'Publication impossible. Réessayez.': 'Publishing failed. Try again.',
  'Qualité de lecture': 'Playback quality',
  'Renouveler ma carte': 'Renew my card',
  'Renouvelez en un geste. Aucun blocage pour cotisation impayée.':
      'Renew in one step. No blocking for unpaid contributions.',
  'Reçus et historique': 'Receipts and history',
  'Rubrique': 'Section',
  'Sans titre': 'Untitled',
  'Standard': 'Standard',
  'Standard : lecture en continu du fichier de la structure.':
      'Standard: streaming the organisation file.',
  'Texte ou description': 'Text or description',
  'Télécharger PNG': 'Download PNG',
  'Téléchargé, toucher pour retirer': 'Downloaded, tap to remove',
  'Vérification hors ligne : présentez ce QR même sans connexion. Augmentez la luminosité si le QR se scanne mal.':
      'Offline verification: present this QR code even without a connection. Raise the brightness if it scans poorly.',
  'Wallet': 'Wallet',
  'Économie': 'Economy',
  'Économie : streaming léger pour les connexions faibles.':
      'Economy: light streaming for weak connections.',
  'en direct': 'live',
  'terminé': 'ended',
  // Média restructuré et direct automatique, 11 déc. 2026.
  'Aucun contenu publié pour le moment.': 'No content published yet.',
  'Aucun contenu trouvé.': 'No content found.',
  'Chat du direct': 'Live chat',
  'Chat du direct, modération': 'Live chat, moderation',
  'Chaîne YouTube': 'YouTube channel',
  "Continuer l'écoute": 'Continue listening',
  'Derniers enseignements': 'Latest teachings',
  'Direct Média': 'Media live stream',
  'En direct maintenant': 'Live now',
  'Envoi impossible. Réessayez.': 'Sending failed. Try again.',
  'État du direct inconnu pour le moment.': 'Live status unknown for now.',
  'État du direct indisponible. Vérifiez la connexion.':
      'Live status unavailable. Check your connection.',
  'Le direct a commencé.': 'The live stream has started.',
  'Lien refusé. Vérifiez les adresses YouTube et Facebook.':
      'Link refused. Check the YouTube and Facebook addresses.',
  'Liens du direct enregistrés.': 'Live links saved.',
  'Liens YouTube et Facebook': 'YouTube and Facebook links',
  'Masqué': 'Hidden',
  'Média': 'Media',
  'Message masqué par la structure.': 'Message hidden by the organisation.',
  'Messages des membres, modérés par la structure.':
      'Member messages, moderated by the organisation.',
  'Ouvrir Facebook': 'Open Facebook',
  'Ouvrir le direct': 'Open the live stream',
  'Ouvrir YouTube': 'Open YouTube',
  'Parole Vivante, enseignements et directs':
      'Parole Vivante, teachings and live streams',
  'Pas de direct en ce moment.': 'No live stream right now.',
  'Prochain direct': 'Next live stream',
  'Rechercher un enseignement': 'Search a teaching',
  'Rediffusion': 'Replay',
  'Rediffusions': 'Replays',
  'Regarder ici': 'Watch here',
  'Vide rétablit le lien officiel par défaut.':
      'Empty restores the official default link.',
  // Lots C et D, 11 déc. 2026 : accès non membre et scan accueil.
  'Compte visiteur gratuit, e-mail et code seulement. Bible, Média Chrétien, camps et prière ouverts, sans matricule, sans engagement.':
      'Free visitor account, email and code only. Bible, Christian Media, camps and prayer open, no member number, no commitment.',
  'Demande d’adhésion avec votre établissement. Le Bureau valide, votre matricule et votre carte arrivent après validation.':
      'Membership request with your establishment. The Board approves it, your member number and card come after approval.',
  'Demande envoyée. Le Bureau la valide, vous gardez l’accès public en attendant.':
      'Request sent. The Board will review it, public access stays open meanwhile.',
  'Bienvenue. Le contenu public est ouvert, sans engagement.':
      'Welcome. Public content is open, no commitment.',
  'Bienvenue, découvrez librement': 'Welcome, explore freely',
  'Demande en attente de validation': 'Request awaiting approval',
  'Le Bureau valide votre demande. En attendant, tout le contenu public reste ouvert.':
      'The Board is reviewing your request. Meanwhile, all public content stays open.',
  'Bible, Média Chrétien, camps et prière sont ouverts. Devenir membre ajoute la carte, les votes et l’encadrement.':
      'Bible, Christian Media, camps and prayer are open. Membership adds the card, voting and mentoring.',
  'Choisissez votre établissement. Le Bureau valide votre demande, votre matricule et votre carte arrivent après validation. Vos favoris et votre progression restent sur ce compte.':
      'Choose your establishment. The Board approves your request, your member number and card come after approval. Your favourites and progress stay on this account.',
  'Serveur injoignable. Réessayez avec une connexion.':
      'Server unreachable. Try again with a connection.',
  'Scan accueil': 'Welcome desk scan',
  'Présences par carte, même sans connexion': 'Card check-in, even offline',
  'Choisissez l’événement, puis scannez la carte. Tout marche sans connexion, la synchronisation suit au retour du réseau.':
      'Choose the event, then scan the card. Everything works offline, sync follows when the network returns.',
  'Cache d’accueil absent': 'Welcome cache missing',
  'Connectez-vous une fois en ligne pour télécharger la clé publique, les membres et les révocations.':
      'Connect once online to download the public key, members and revocations.',
  'Choisissez l’événement avant de scanner.':
      'Choose the event before scanning.',
  'Caméra non autorisée. Collez le code de la carte ci-dessous.':
      'Camera not allowed. Paste the card code below.',
  'Code de la carte': 'Card code',
  'Présences en attente': 'Pending check-ins',
  'Aucun cache téléchargé.': 'No cache downloaded.',
  'Cache du': 'Cache from',
  'Présences synchronisées.': 'Check-ins synced.',
  'Présence enregistrée sur l’appareil.': 'Check-in saved on this device.',
  'Déjà scanné aujourd’hui': 'Already scanned today',
  'Cette carte a déjà été scannée pour cet événement aujourd’hui. Enregistrer quand même ?':
      'This card was already scanned for this event today. Save anyway?',
  'Enregistrer quand même': 'Save anyway',
  'Ce code n’est pas une carte de membre signée.':
      'This code is not a signed member card.',
  'Carte rejetée : signature invalide, fausse carte possible.':
      'Card rejected: invalid signature, possible fake card.',
  'Carte expirée.': 'Card expired.',
  'Carte révoquée.': 'Card revoked.',
  'Cache d’accueil absent. Connectez-vous une fois en ligne pour le télécharger.':
      'Welcome cache missing. Connect once online to download it.',
  'Carte signée valide.': 'Signed card valid.',
  'Cotisation du mois à jour.': 'This month’s contribution is up to date.',
  'Cotisation du mois en attente. Bienvenue quand même, pensez à la régler.':
      'This month’s contribution is pending. Welcome anyway, please settle it when you can.',
  // Cellules de prière, lot E, 11 déc. 2026.
  'Action impossible pour le moment.': 'Action unavailable right now.',
  'Activer ma cellule': 'Activate my cell',
  'Adresse': 'Address',
  'Aucune cellule pour le moment. Demandez un rattachement, le Bureau national valide.':
      'No cell yet. Request to join one, the national Board approves.',
  'Cellule activée. Vous gérez votre cellule.':
      'Cell activated. You manage your cell.',
  'Cellule de destination': 'Destination cell',
  'Cellule de prière': 'Prayer cell',
  'Cellule validée': 'Cell approved',
  'Cellules de prière, Bureau national': 'Prayer cells, national Board',
  'Code de la cellule, lu sur son QR': 'Cell code, read from its QR code',
  'Code de rattachement': 'Joining code',
  'Code d’activation transmis par le Bureau':
      'Activation code given by the Board',
  'Code d’activation, à transmettre au responsable, montré une seule fois':
      'Activation code, to give to the leader, shown only once',
  'Contact du responsable': 'Leader contact',
  'Demande envoyée au Bureau national. Rien ne change avant sa validation.':
      'Request sent to the national Board. Nothing changes before approval.',
  'Demande envoyée au Bureau national. Un code d’activation suivra sa validation.':
      'Request sent to the national Board. An activation code will follow approval.',
  'Demander un transfert': 'Request a transfer',
  'Demandes de transfert': 'Transfer requests',
  'Demandes d’enregistrement': 'Registration requests',
  'En attente d’activation': 'Awaiting activation',
  'Enregistrement de cellule en attente du Bureau national.':
      'Cell registration awaiting the national Board.',
  'Enregistrer une cellule': 'Register a cell',
  'Exemple : lundi 18:30, mercredi 19:00':
      'Example: Monday 18:30, Wednesday 19:00',
  'Jours et heures de prière': 'Prayer days and times',
  'Jours et heures illisibles. Exemple : lundi 18:30':
      'Unreadable days and times. Example: Monday 18:30',
  'Le code crée une demande, le Bureau national valide.':
      'The code creates a request, the national Board approves.',
  'Ma cellule de prière': 'My prayer cell',
  'Motif du refus': 'Reason for refusal',
  'Motif, par exemple déménagement': 'Reason, for example moving house',
  'Rattachement par code': 'Join by code',
  'Refus enregistré, le membre est prévenu.':
      'Refusal saved, the member is notified.',
  'Refuser le transfert': 'Refuse the transfer',
  'Refuser l’enregistrement': 'Refuse the registration',
  'Réactiver': 'Reactivate',
  'Sans cellule': 'No cell',
  'Statut de la cellule mis à jour.': 'Cell status updated.',
  'Transfert en attente vers': 'Transfer awaiting approval to',
  'Transfert validé.': 'Transfer approved.',
  'cellules': 'cells',
  'présences visiteurs': 'visitor check-ins',
  'Présence visiteur. Cotisation et encadrement restent dans sa cellule.':
      'Visitor check-in. Contribution and mentoring stay with their own cell.',
  'Informations mises à jour. Demande de transfert de cellule envoyée au Bureau national.':
      'Information updated. Cell transfer request sent to the national Board.',
  // Verset exact du quiz, 11 déc. 2026.
  'Verset exact': 'Exact verse',
  'Chargement du verset…': 'Loading the verse…',
  'Verset exact introuvable dans la Bible embarquée.':
      'Exact verse not found in the embedded Bible.',
  'Voir le résultat': 'See the result',
  'Abandonner': 'Give up',
  'Abandonner le quiz ?': 'Give up the quiz?',
  'La partie en cours sera perdue.': 'The current game will be lost.',
  // Lot D, 12 déc. 2026 : sous-titres Plus et méthodes de
  // présence, cotisation mensuelle, jamais annuelle.
  'Méditations, enseignements et suivi': 'Meditations, teachings and follow-up',
  'Responsabilités et affectations actives':
      'Active responsibilities and assignments',
  'Historique de participation aux réunions': 'Attendance history for meetings',
  'Attestations, reçus et fichiers officiels':
      'Certificates, receipts and official files',
  'Administration et gestion des membres':
      'Administration and member management',
  'Cotisation mensuelle et abonnement': 'Monthly contribution and subscription',
  'FAQ et support technique': 'FAQ and technical support',
  'Saisie': 'Manual entry',
  'Confirmation': 'Confirmation',
  // Lot suivant, 12 déc. 2026.
  'Scanner une carte': 'Scan a card',
  'Défier un membre': 'Challenge a member',
  'Code de secours': 'Backup code',
  'Créer un code de secours': 'Create a backup code',
  'Recherche un membre, puis touche Défier.':
      'Search for a member, then tap Challenge.',
  'Au moins 3 caractères': 'At least 3 characters',
  'Invitation envoyée. Le membre peut accepter ou refuser.':
      'Invitation sent. The member can accept or decline.',
  'Cours externes': 'External courses',
  'Doctrine': 'Doctrine',
  'Droit': 'Rights',
  'Aucun cours publié pour le moment. Le Bureau relit les cours avant publication.':
      'No published course yet. The Board reviews courses before publication.',
  'Validation des cours': 'Course validation',
  'Seul le Bureau valide et publie. Les membres voient les cours publiés seulement.':
      'Only the Board validates and publishes. Members see published courses only.',
  'Aperçu membre': 'Member preview',
  'Aucun cours publié pour le moment.': 'No published course yet.',
  'En relecture': 'Under review',
  'Lien externe exact': 'Exact external link',
  'Remarques du Bureau': 'Board notes',
  'Mettre en relecture': 'Send for review',
  'Retour brouillon': 'Back to draft',
  'Retirer de la publication': 'Unpublish',
  'Valider reste bloqué tant que les six points ne sont pas cochés.':
      'Validate stays blocked until all six points are checked.',
  'Validation des cours indisponible.': 'Course validation unavailable.',
  'À confirmer par le Bureau': 'To be confirmed by the Board',
  'Titre et leçons relus': 'Title and lessons proofread',
  'Versets exacts vérifiés': 'Exact verses checked',
  'Questions et réponses vérifiées': 'Questions and answers checked',
  'Doctrine vérifiée': 'Doctrine checked',
  'Français relu': 'French proofread',
  'Anglais relu': 'English proofread',
  'Interne': 'Internal',
  'Externe': 'External',
  'français': 'French',
  'anglais': 'English',
  // Lot C comptes, 12 déc. 2026 : champ unique, inscription
  // allégée, fusion de comptes, ajout d'e-mail.
  'L’inscription demande un e-mail. Le code de vérification y est envoyé, un numéro seul ne suffit pas.':
      'Sign-up requires an e-mail. The verification code is sent there, a number alone is not enough.',
  'L’inscription demande un e-mail. Le code de vérification y est envoyé, un numéro seul ne suffit pas. Déjà un compte avec ce numéro ? Connectez-vous avec ce numéro, puis ajoutez votre e-mail dans les Paramètres.':
      'Sign-up requires an e-mail. The verification code is sent there, a number alone is not enough. Already have an account with this number? Sign in with this number, then add your e-mail in Settings.',
  'Plus d’informations (facultatif)': 'More information (optional)',
  'Mon compte': 'My account',
  'E-mail du compte': 'Account e-mail',
  'Ajouter ou changer, code de vérification envoyé':
      'Add or change, verification code sent',
  'Saisissez votre e-mail. Un code de vérification y sera envoyé.':
      'Enter your e-mail. A verification code will be sent there.',
  'Saisissez le code reçu par e-mail.': 'Enter the code received by e-mail.',
  'E-mail ajouté à votre compte.': 'E-mail added to your account.',
  'Code invalide ou expiré.': 'Invalid or expired code.',
  'Envoi impossible. Vérifiez l’e-mail, il est peut-être déjà associé à un autre compte.':
      'Sending failed. Check the e-mail, it may already belong to another account.',
  'Fusionner mes comptes': 'Merge my accounts',
  'Ancien compte sans e-mail, réuni à ce compte':
      'Old account without e-mail, merged into this account',
  'Un ancien compte sans e-mail, et ce compte avec e-mail ? Réunissez-les en un seul.':
      'An old account without e-mail, and this account with e-mail? Merge them into one.',
  'Le plus simple reste de vous connecter à l’ancien compte avec votre numéro, puis d’ajouter votre e-mail dans les Paramètres. Si le compte e-mail existe déjà, fusionnez ici.':
      'The simplest way is to sign in to the old account with your number, then add your e-mail in Settings. If the e-mail account already exists, merge here.',
  'Numéro de l’ancien compte': 'Old account number',
  'Si un ancien compte sans e-mail existe avec ce numéro, un code vient d’être envoyé à ce compte, dans ses notifications. Il vaut 10 minutes, une seule fois.':
      'If an old account without e-mail exists with this number, a code has just been sent to that account, in its notifications. It is valid for 10 minutes, once only.',
  'Connectez-vous à l’ancien compte pour lire le code, puis revenez ici. Ne donnez ce code à personne.':
      'Sign in to the old account to read the code, then come back here. Do not give this code to anyone.',
  'Vérifier le code': 'Verify the code',
  'Changer de numéro': 'Change number',
  'Comparez les deux comptes avant de confirmer.':
      'Compare both accounts before confirming.',
  'Ancien compte': 'Old account',
  'Compte e-mail': 'E-mail account',
  'Après la fusion': 'After the merge',
  'Matricule gardé': 'Registration number kept',
  'Sans matricule': 'No registration number',
  'Numéro gardé': 'Number kept',
  'E-mail gardé': 'E-mail kept',
  'Paiements, présences, favoris, notes et progression sont réunis, sans perte. Le compte en double est supprimé. Le mot de passe de ce compte e-mail est gardé. Cette fusion ne se défait pas.':
      'Payments, attendance, favourites, notes and progress are combined, with no loss. The duplicate account is deleted. This e-mail account password is kept. This merge cannot be undone.',
  'Mot de passe de ce compte': 'Password for this account',
  'Fusionner définitivement': 'Merge permanently',
  'Vos comptes sont réunis en un seul.': 'Your accounts are now one.',
  'Votre matricule et votre numéro sont gardés, votre e-mail est ajouté. Connectez-vous désormais avec votre e-mail ou votre numéro, même mot de passe.':
      'Your registration number and number are kept, your e-mail is added. From now on, sign in with your e-mail or your number, same password.',
  'Notes': 'Notes',
  'Progression des cours': 'Course progress',
  'Points des jeux': 'Game points',
  'À jour': 'Up to date',
  'Export impossible. Vérifiez votre connexion, puis réessayez.':
      'Export failed. Check your connection, then try again.',
};
