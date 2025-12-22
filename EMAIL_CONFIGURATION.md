# Configuration de l'Envoi d'Email - eBank

## 🔧 Configuration Gmail (Recommandé)

### Étape 1: Activer l'authentification à 2 facteurs sur votre compte Gmail
1. Allez sur https://myaccount.google.com/
2. Cliquez sur "Sécurité" dans le menu de gauche
3. Activez la "Vérification en deux étapes"

### Étape 2: Créer un mot de passe d'application
1. Retournez à la page "Sécurité"
2. Allez à "Mots de passe d'application"
3. Sélectionnez "Courrier" et "Windows Computer" (ou votre système)
4. Google générera un mot de passe à 16 caractères
5. Copiez ce mot de passe

### Étape 3: Configurer application.properties
Ouvrez `backend/src/main/resources/application.properties` et remplacez:

```properties
spring.mail.username=your-email@gmail.com
spring.mail.password=xxxx xxxx xxxx xxxx
```

Par vos identifiants réels:
```properties
spring.mail.username=votre-email@gmail.com
spring.mail.password=votre-mot-de-passe-application
```

⚠️ **IMPORTANT**: Ne commitez pas vos identifiants en dur! Utilisez plutôt des variables d'environnement en production.

---

## 📧 Alternative: Utiliser Mailtrap (Service de Test)

### Étape 1: Créer un compte Mailtrap
1. Allez sur https://mailtrap.io/
2. Inscrivez-vous gratuitement
3. Créez une boîte de réception de test

### Étape 2: Obtenir les identifiants
1. Allez à "Email Testing" → Votre boîte
2. Cliquez sur "Integrations" → "Java"
3. Copiez les identifiants SMTP

### Étape 3: Configurer application.properties
```properties
spring.mail.host=send.mailtrap.io
spring.mail.port=587
spring.mail.username=votre_username_mailtrap
spring.mail.password=votre_password_mailtrap
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

## ✅ Vérification

Pour tester, créez un client via l'interface agent. Vous devriez:
1. Voir le client créé en base de données
2. Vérifier les logs pour confirmation d'envoi
3. (Optionnel) Vérifier votre email ou Mailtrap pour recevoir le message

---

## 🐛 Dépannage

### Les emails ne sont pas envoyés?
- Vérifiez les logs du backend pour les erreurs
- Assurez-vous que la dépendance `spring-boot-starter-mail` est installée
- Vérifiez que l'authentification SMTP est correcte

### Erreur "Authentication failed"?
- Vérifiez que 2FA est activé sur votre Gmail
- Utilisez un mot de passe d'application, pas votre mot de passe principal
- Attendez quelques minutes après la création du mot de passe

### L'email est envoyé mais pas reçu?
- Vérifiez votre dossier "Spam"
- Utilisez Mailtrap pour voir les emails en test d'abord
