# Système de Notifications Push Madread

## Vue d'ensemble

Ce système de notifications push complet pour Madread couvre tous les cas d'usage spécifiés : réservations, messages, disponibilités, paiements, avis, sécurité et marketing.

## Architecture

### Backend
- **Base de données** : Tables `notifications`, `user_push_tokens`, `notification_preferences`
- **Service d'envoi** : OneSignal pour les notifications push
- **Planification** : CRON via Supabase Edge Functions
- **API Routes** : Gestion des événements et tâches programmées

### Frontend
- **Hook personnalisé** : `useNotifications` pour la gestion d'état
- **Composants** : Inbox, paramètres, indicateur de notifications
- **Deep-links** : Navigation automatique vers les écrans appropriés

## Installation

### 1. Variables d'environnement

Ajoutez ces variables à votre fichier `.env.local` :

```bash
# Configuration OneSignal
NEXT_PUBLIC_ONESIGNAL_APP_ID=your_onesignal_app_id
ONESIGNAL_REST_API_KEY=your_onesignal_rest_api_key

# Token secret pour les CRON
CRON_SECRET_TOKEN=your_cron_secret_token

# Configuration email (optionnel)
RESEND_API_KEY=your_resend_api_key
```

### 2. Base de données

Exécutez le script SQL `database/schema.sql` dans votre base de données Supabase pour créer les tables nécessaires.

### 3. Configuration OneSignal

1. Créez un compte OneSignal
2. Créez une nouvelle application
3. Configurez les plateformes (iOS, Android, Web)
4. Récupérez l'App ID et la REST API Key

## Utilisation

### Envoi de notifications

```typescript
import { sendImmediateNotification } from '@/lib/notifications'

// Notification immédiate
await sendImmediateNotification(
  userId,
  'client',
  'booking.confirmed',
  {
    booking_id: '123',
    pro_name: 'Marie Dupont',
    date: '2024-01-15',
    time: '14:00',
    service_name: 'Coupe + Brushing'
  }
)

// Notification programmée
await scheduleNotification(
  userId,
  'client',
  'booking.reminder.D-1',
  { booking_id: '123', time: '14:00', name: 'Marie Dupont' },
  reminderDate.toISOString(),
  `booking:123:rem:D-1`
)
```

### Gestion des événements

```typescript
// Dans vos API routes ou fonctions métier
import { handleBookingEvent } from '@/lib/notifications'

// Quand une réservation est acceptée
await handleBookingEvent('accepted', {
  booking_id: '123',
  client_id: 'client-uuid',
  coiffeur_id: 'coiffeur-uuid',
  date: '2024-01-15',
  heure: '14:00',
  service: 'Coupe + Brushing',
  pro_name: 'Marie Dupont',
  client_first_name: 'Jean'
})
```

### Frontend

```typescript
import { useNotifications } from '@/hooks/use-notifications'
import { NotificationInbox } from '@/components/notifications/notification-inbox'

function MyComponent() {
  const { notifications, unreadCount, markAsRead } = useNotifications()
  
  return (
    <div>
      <NotificationInbox />
      <p>Notifications non lues : {unreadCount}</p>
    </div>
  )
}
```

## Fonctionnalités

### 1. Notifications de réservation
- ✅ Confirmation de réservation
- ✅ Rappels J-1 et H-1
- ✅ Annulations et reprogrammations
- ✅ Notifications d'absence

### 2. Messagerie
- ✅ Nouveaux messages
- ✅ Messages liés aux RDV

### 3. Disponibilités
- ✅ Rappels hebdomadaires pour les coiffeuses
- ✅ Alertes de demande locale

### 4. Avis et évaluations
- ✅ Demandes d'avis post-RDV
- ✅ Notifications de nouveaux avis

### 5. Paiements
- ✅ Confirmations de paiement
- ✅ Échecs de paiement
- ✅ Virements planifiés
- ✅ Vérifications KYC

### 6. Sécurité
- ✅ Nouvelles connexions
- ✅ Changements de mot de passe
- ✅ Vérifications d'email

### 7. Marketing
- ✅ Nouvelles coiffeuses
- ✅ Créneaux de dernière minute
- ✅ Promotions

## Configuration CRON

### Tâches programmées

1. **Traitement des notifications** : Toutes les 5 minutes
   ```
   POST /api/cron/process-notifications
   ```

2. **Rappels de disponibilités** : Mardi à 10h00
   ```
   POST /api/cron/availability-reminders
   ```

### Configuration Supabase Edge Functions

```bash
# Déployer les fonctions CRON
supabase functions deploy process-notifications
supabase functions deploy availability-reminders
```

## Règles et limites

### Heures silencieuses
- **Période** : 22h00 - 08h00 (Europe/Paris)
- **Applicable** : Notifications non critiques uniquement
- **Exceptions** : Réservations, paiements, sécurité

### Anti-spam
- **Limite générale** : 1 notification non critique / 6h / utilisateur
- **Marketing** : Maximum 2 notifications / semaine
- **Critiques** : Pas de limite (réservations, paiements, sécurité)

### Dédoublonnage
- Utilisation de `dedupe_key` pour éviter les doublons
- Format : `{type}:{userId}:{timestamp}`

## Deep-links

Chaque notification ouvre automatiquement l'écran approprié :

- `app://booking/{id}` - Détails d'une réservation
- `app://chat/{thread_id}` - Conversation
- `app://pro/availability` - Gestion des disponibilités
- `app://billing/receipts/{id}` - Reçus de paiement
- `app://pro/kyc` - Vérification KYC

## Tests

### Tests unitaires

```bash
npm run test notifications
```

### Tests d'intégration

```bash
npm run test:e2e notifications
```

## Monitoring

### Métriques disponibles
- Nombre de notifications envoyées/échouées
- Taux de livraison
- Taux de clics
- Performance par catégorie

### Logs
- Tous les envois sont loggés dans la table `notifications`
- Erreurs détaillées dans les logs Supabase
- Statistiques via l'API OneSignal

## Sécurité

### RGPD
- Consentement explicite requis
- Préférences granulaires par catégorie
- Suppression automatique après 18 mois
- Export/suppression des données utilisateur

### Authentification
- Tokens CRON sécurisés
- RLS (Row Level Security) sur toutes les tables
- Validation des permissions utilisateur

## Déploiement

### Production
1. Configurer OneSignal en production
2. Déployer les Edge Functions
3. Configurer les tâches CRON
4. Tester les notifications critiques

### Staging
1. Utiliser un environnement OneSignal séparé
2. Limiter les notifications de test
3. Surveiller les logs

## Support

Pour toute question ou problème :
1. Vérifier les logs Supabase
2. Consulter les métriques OneSignal
3. Tester avec les notifications de debug
4. Contacter l'équipe technique

## Évolutions futures

- [ ] Notifications in-app en temps réel
- [ ] Templates personnalisables
- [ ] A/B testing des notifications
- [ ] Analytics avancés
- [ ] Support multi-langues
- [ ] Notifications vocales
