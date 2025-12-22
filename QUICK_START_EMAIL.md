# 🚀 CONFIGURATION RAPIDE - ENVOI EMAIL

## ⏱️ 5 MINUTES POUR ACTIVER L'EMAIL

### Option 1: MAILTRAP (Le plus Simple) ⭐ RECOMMANDÉ

1. **Allez sur**: https://mailtrap.io/
2. **Cliquez**: "Sign up" (gratuit)
3. **Confirmez** votre email
4. **Accédez** à "Email Testing"
5. **Cliquez** sur votre inbox
6. **Cliquez**: "Integrations" → recherchez "Java"
7. **Copiez** les 4 valeurs:
   ```
   Host: send.mailtrap.io
   Port: 587
   Username: xxxxxxx
   Password: xxxxxxx
   ```

8. **Ouvrez** le fichier:
   ```
   backend/src/main/resources/application.properties
   ```

9. **Remplacez** la section mail par:
   ```properties
   spring.mail.host=send.mailtrap.io
   spring.mail.port=587
   spring.mail.username=VOTRE_USERNAME_MAILTRAP
   spring.mail.password=VOTRE_PASSWORD_MAILTRAP
   spring.mail.properties.mail.smtp.auth=true
   spring.mail.properties.mail.smtp.starttls.enable=true
   spring.mail.properties.mail.smtp.starttls.required=true
   spring.mail.properties.mail.smtp.connectiontimeout=5000
   spring.mail.properties.mail.smtp.timeout=5000
   spring.mail.properties.mail.smtp.writetimeout=5000
   ```

10. **Redémarrez** le backend

11. **Testez**: Créez un client → Regardez dans Mailtrap (refresh la page)

---

### Option 2: GMAIL (Alternative)

1. Activez **2FA** sur votre Gmail: https://myaccount.google.com/security
2. **Créez** mot de passe d'application: https://myaccount.google.com/apppasswords
3. Copiez le mot de passe généré (16 caractères)
4. Modifiez `application.properties`:
   ```properties
   spring.mail.username=votre-email@gmail.com
   spring.mail.password=xxxx xxxx xxxx xxxx
   ```
5. Redémarrez le backend

---

## ✅ VOUS AVEZ TERMINÉ!

L'email est maintenant activé. Testez:
1. Connectez-vous en tant qu'agent
2. Créez un nouveau client
3. Attendez 5 secondes
4. Vérifiez votre inbox Mailtrap

---

## 📝 NOTES

- ⏰ Token JWT = **1 heure** (déjà configuré)
- 📧 Email = Sent **automatiquement** lors création client
- 🔐 Mot de passe = **Crypté en base** mais **envoyé en clair par email** une fois
- 📱 Si mail échoue = Client créé quand même (erreur en log uniquement)
