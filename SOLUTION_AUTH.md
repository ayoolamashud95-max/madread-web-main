# 🔧 Solution pour le problème d'authentification Madread

## 🎯 **Problème identifié :**
- **Row Level Security (RLS)** bloque la création d'utilisateurs
- Erreur : "new row violates row-level security policy for table users"
- Les politiques de sécurité empêchent l'insertion dans la table `users`

## 🛠️ **Solution en 3 étapes :**

### **Étape 1 : Exécuter le script SQL dans Supabase Dashboard**

1. **Allez sur** https://supabase.com/dashboard
2. **Sélectionnez votre projet** Madread
3. **Cliquez sur "SQL Editor"** dans le menu de gauche
4. **Copiez-collez** le contenu du fichier `scripts/fix-rls-policies.sql`
5. **Cliquez sur "Run"** pour exécuter le script

### **Étape 2 : Tester la création d'un compte**

1. **Allez sur** http://localhost:3001/connexion
2. **Cliquez sur "Mot de passe oublié"**
3. **Entrez l'email** : `admin@madread.com`
4. **Vérifiez votre email** pour le lien de réinitialisation
5. **Créez un nouveau mot de passe**
6. **Connectez-vous** avec le nouveau mot de passe

### **Étape 3 : Créer de nouveaux comptes**

1. **Allez sur** http://localhost:3001/connexion
2. **Remplissez le formulaire d'inscription**
3. **Choisissez le type d'utilisateur** (Client ou Coiffeur)
4. **Validez l'inscription**
5. **Connectez-vous** avec vos identifiants

## ✅ **Ce que fait le script SQL :**

1. **Supprime les politiques RLS problématiques**
2. **Crée de nouvelles politiques RLS correctes**
3. **Corrige les triggers d'authentification**
4. **Synchronise les utilisateurs existants**
5. **Crée un utilisateur admin de test**

## 🔍 **Vérification :**

Après avoir exécuté le script SQL, vous devriez voir :
- ✅ **admin@madread.com** dans la liste des utilisateurs
- ✅ **Possibilité de créer de nouveaux comptes**
- ✅ **Connexion fonctionnelle**

## 🚨 **Si ça ne marche toujours pas :**

1. **Vérifiez les logs Supabase** dans "Logs" → "Database"
2. **Vérifiez les politiques RLS** dans "Authentication" → "Policies"
3. **Contactez le support Supabase** si nécessaire

## 📞 **Support :**

Si vous avez des problèmes :
1. **Vérifiez que le script SQL s'est bien exécuté**
2. **Vérifiez les erreurs dans les logs Supabase**
3. **Testez avec un nouvel email** pour créer un compte

---

**🎯 Résultat attendu :** Vous pourrez créer des comptes et vous connecter normalement !

