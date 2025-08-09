# Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.


## [1.3.1] - 03-08-2025, 06-08-2025

### Ajouté
- Possibilité de supprimer son compte.
- Notification automatique au coiffeur lors de l'annulation par le client.
- Possibilité pour les clients d'annuler un rendez-vous non encore confirmé par le coiffeur.
- Boutons de chat directs sur les cards de rendez-vous (desktop et mobile).
- Chat disponible dès le statut "en attente" (pas seulement confirmé).
- Accès admin depuis le dashboard client mobile.
- Liste des clients dans l'interface admin avec statistiques.
- Chargement automatique des badges de notification au démarrage.

### Corrigé
- Bug marquer une notification comme lue.


## [1.3.0] - 30-07-2025 - 01-08-2025

### Ajouté
- Interface d'administration complète pour la gestion des coiffeurs.
- Système de vérification/validation des profils coiffeurs.
- Gestion des administrateurs (promotion/révocation de droits).
- Version mobile de l'interface admin.
- Autocomplétion intelligente pour les adresses et villes lors de l'inscription et modification des profils.
- Utilisation de l'API officielle française adresse.data.gouv.fr pour des données géographiques précises.
- Contrôles de confidentialité des numéros de téléphone (affichage uniquement aux clients ayant réservé).
- Filtre de proximité avec rayon configurable (5-100km) pour toutes les recherches.
- Portfolio de réalisations pour les coiffeurs (jusqu'à 5 images, 300KB max).
- Organisation des images par dossier utilisateur dans Supabase Storage.
- Dialog de zoom pour visualiser les réalisations en plein écran.
- Validation stricte des formats et tailles d'images avec messages d'erreur.
- Système de messagerie modernisé avec interface Sheet/Drawer.
- Badges de notification des coversations non lues.

### Modifié
- Filtres et recherches ajoutés dans les onglets admin pour la gestion des coiffeurs.
- Navigation cohérente Desktop/Mobile.

### Corrigé
- Refactorisation du code pour une meilleure lisibilité et maintenabilité, optimisation des requêtes.
- Styles de hover illisibles.
- Incohérences visuelles Desktop/Mobile.


## [1.2.0] - 22-07-2025 - 24-07-2025

### Ajouté
- Fonctionnalité "Mot de passe oublié" pour la récupération de compte.
- Modification des disponibilités déjà ajoutées côté coiffeur.
- Sauvegarde des données dans le dashboard coiffeur mobile.
- Prompt d'installation PWA avec détection automatique iOS/Android.
- Redirection automatique vers l'espace utilisateur si l'app est installée.
- Instructions d'installation manuelles via Dialog.

### Modifié
- "Réserve ta coiffure afro en quelques clics" dans la section hero.
- "Dans mon salon" remplacé par "Chez le coiffeur".
- "Présentation" renommé en "Bio" dans les profils.
- Optimisation des délais d'affichage PWA pour plus de réactivité.

### Corrigé
- Clignotement sur la page profil mobile.
- Sauvegarde des données côté dashboard coiffeur mobile.
- Affichage des disponibilités sur mobile.
- Prompt d'installation PWA plus rapide et stable.


## [1.1.0] - 13-07-2025 - 22-07-2025

### Ajouté
- Section coiffeurs recommandés sur la page d'accueil.
- Catégories de coupes et sous-catégories avec images associées.
- Sélection de catégories préexistantes pour les spécialités côté coiffeur.
- Fonctionnalité "Confort client" (parking, Netflix, boissons offertes) à renseigner côté coiffeur.
- Filtres de recherche avancés pour les coiffeurs.
- Options de déplacement coiffeur (chez moi, se déplace, mixte).
- Contrôle de validation du numéro de téléphone à l'inscription.
- Possibilité pour le client d'envoyer le type de cheveux et coiffure précise à la réservation.

### Modifié
- Hero section adaptée avec nouveau design inspiré de Wecasa.
- Logo mis à jour.
- Page profil coiffeur enrichie avec plus d'informations.
- Affichage nom et prénom coiffeur à l'inscription, seul le prénom visible côté client.
- Renseignement de l'agenda/disponibilité plus précis et flexible côté coiffeur.
- Dashboard client enrichi avec possibilité de recherche directe.
- Amélioration significative du rendu mobile.


## [1.0.0] - 08-07-2025 - 13-07-2025

### Ajouté
- Recherche de base des coiffeurs et services.
- Système de réservation avec créneaux horaires.
- Gestion complète des rendez-vous.
- Notifications internes à l'application (coiffeur et client).
- Dashboard client avec interface utilisateur complète.
- Dashboard coiffeur avec outils de gestion.
- Système de notes et avis clients.
- Progressive Web App (PWA) pour une expérience mobile optimisée.
- Déploiement avec nom de domaine temporaire sur Vercel.