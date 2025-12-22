# ✅ CHECKLIST D'ACTION - À FAIRE MAINTENANT

## 🎯 OBJECTIF FINAL
✅ Compléter RG_7 (Envoi d'email) + Vérifier JWT (1h)

---

## 📋 CHECKLIST D'IMPLÉMENTATION

### Phase 1: VERIFICATION JWT (1h) - ✅ DÉJÀ FAIT
- [x] JWT expiration = 3600000 ms (1 heure)
- [x] Code de validation JWT présent
- [x] Pas de changement nécessaire

### Phase 2: ENVOI D'EMAIL - ✅ CODE IMPLÉMENTÉ
- [x] EmailService.java créé
- [x] ClientService modifié (intégration email)
- [x] pom.xml mise à jour (dépendance mail)
- [x] application.properties configuré (template SMTP)
- [x] Documentation créée (4 fichiers)

---

## 🔧 CHECKLIST DE CONFIGURATION

### À FAIRE: Configurer le serveur mail

**Option A: MAILTRAP (Recommandé - 5 min)**
- [ ] Aller sur https://mailtrap.io/
- [ ] Créer un compte gratuit
- [ ] Créer une inbox "Email Testing"
- [ ] Ouvrir "Integrations" → "Java"
- [ ] Copier les 4 valeurs (Host, Port, Username, Password)
- [ ] Ouvrir `backend/src/main/resources/application.properties`
- [ ] Remplacer les valeurs SMTP:
  ```properties
  spring.mail.host=send.mailtrap.io
  spring.mail.port=587
  spring.mail.username=VOTRE_USERNAME
  spring.mail.password=VOTRE_PASSWORD
  ```
- [ ] Sauvegarder le fichier

**OU Option B: GMAIL (Alternative - 10 min)**
- [ ] Aller sur https://myaccount.google.com/
- [ ] Cliquer "Sécurité"
- [ ] Activer "Vérification en deux étapes"
- [ ] Aller à "Mots de passe d'application"
- [ ] Créer mot de passe pour "Courrier"
- [ ] Copier le mot de passe (16 caractères)
- [ ] Ouvrir `backend/src/main/resources/application.properties`
- [ ] Remplacer les valeurs SMTP:
  ```properties
  spring.mail.host=smtp.gmail.com
  spring.mail.port=587
  spring.mail.username=votre-email@gmail.com
  spring.mail.password=VOTRE_MOT_DE_PASSE_APPLICATION
  ```
- [ ] Sauvegarder le fichier

---

## 🔄 CHECKLIST DE COMPILATION

- [ ] Ouvrir le dossier `backend/`
- [ ] Exécuter: `mvn clean install`
- [ ] Attendre la compilation complète
- [ ] Vérifier: "BUILD SUCCESS"

---

## 🚀 CHECKLIST DE DÉMARRAGE

- [ ] Arrêter le backend (Ctrl+C si en cours)
- [ ] Attendre 5 secondes
- [ ] Redémarrer le backend:
  ```bash
  mvn spring-boot:run
  ```
- [ ] Attendre le message: "Started EbankApplication"

---

## 🧪 CHECKLIST DE TEST

### Test 1: Création de Client
- [ ] Ouvrir http://localhost:3000
- [ ] Se connecter en tant qu'agent (agent / agent123)
- [ ] Cliquer sur "Ajouter nouveau client"
- [ ] Remplir le formulaire:
  - Nom: "Dupont"
  - Prénom: "Jean"
  - Numéro d'identité: "AB12345"
  - Email: "jean.dupont@email.com"
  - Adresse: "123 Rue de la Paix"
  - Username: "jean.dupont"
  - Password: "Password@123"
- [ ] Cliquer "Créer"
- [ ] Voir message de succès

### Test 2: Vérifier Email
- [ ] Ouvrir Mailtrap OU Gmail
- [ ] Vérifier réception de l'email
- [ ] Vérifier le contenu:
  - [ ] Sujet: "Bienvenue chez EY & HY Bank"
  - [ ] Contient username: "jean.dupont"
  - [ ] Contient password: "Password@123"
  - [ ] URL de connexion: "http://localhost:3000"

### Test 3: Connexion Nouveau Client
- [ ] Se déconnecter de l'agent
- [ ] Utiliser les identifiants reçus par email:
  - Username: "jean.dupont"
  - Password: "Password@123"
- [ ] Vérifier accès au tableau de bord
- [ ] Voir les informations du client

### Test 4: Changement de Mot de Passe
- [ ] Cliquer sur "Mot de passe" dans le menu
- [ ] Saisir ancien mot de passe: "Password@123"
- [ ] Saisir nouveau mot de passe: "NewPassword@456"
- [ ] Confirmer
- [ ] Se déconnecter
- [ ] Se reconnecter avec nouveau mot de passe

---

## 📊 CHECKLIST DE DOCUMENTATION

- [ ] Lire `QUICK_START_EMAIL.md` (configuration)
- [ ] Lire `EMAIL_CONFIGURATION.md` (guide complet)
- [ ] Lire `IMPLEMENTATION_REPORT.md` (technique)
- [ ] Lire `VISUAL_CHANGES.md` (changements)
- [ ] Lire `CHANGELOG.md` (détails)

---

## 🐛 CHECKLIST DE DÉPANNAGE

Si les tests échouent:

### Email non reçu?
- [ ] Vérifier les logs du backend (chercher "Email")
- [ ] Vérifier si error logging: "Erreur lors de l'envoi de l'email"
- [ ] Vérifier les identifiants Mailtrap/Gmail
- [ ] Vérifier la syntaxe dans application.properties
- [ ] Redémarrer le backend
- [ ] Réessayer création de client

### Erreur "Connection refused"?
- [ ] Vérifier que le backend est bien lancé (port 8080)
- [ ] Vérifier que MySQL est actif
- [ ] Vérifier que la base "ebank_db" existe

### Erreur "Authentication failed"?
- [ ] Vérifier les identifiants SMTP
- [ ] Pour Gmail: vérifier que 2FA est activé
- [ ] Pour Gmail: ne pas utiliser le mot de passe principal (utiliser App Password)
- [ ] Pour Mailtrap: vérifier le copy-paste exact

---

## ✅ VALIDATION FINALE

Quand tout fonctionne:
- [x] JWT valide 1 heure (configuration)
- [x] Email envoyé automatiquement (implémentation)
- [x] Client reçoit identifiants (confirmation email)
- [x] Nouveau client peut se connecter (test login)
- [x] Changement mot de passe fonctionne (test bonus)

**🎉 RG_7 COMPLÉTÉE!**

---

## 📞 SUPPORT

**Avant d'abandonner, essayez:**
1. Redémarrer le backend (`mvn spring-boot:run`)
2. Rafraîchir le navigateur (Ctrl+F5)
3. Nettoyer Maven (`mvn clean`)
4. Consulter les logs du backend
5. Vérifier les identifiants SMTP encore une fois

**Documentation:**
- `QUICK_START_EMAIL.md` - Configuration rapide
- `EMAIL_CONFIGURATION.md` - Guide détaillé
- Logs du backend (console) - Erreurs précises

---

## ⏱️ TEMPS ESTIMÉ

| Étape | Temps |
|-------|-------|
| Configuration Mailtrap/Gmail | 5 min |
| Compilation Maven | 2 min |
| Redémarrage backend | 1 min |
| Test création client | 2 min |
| Test email | 1 min |
| Test connexion | 2 min |
| **TOTAL** | **~15 minutes** |

---

## 🎯 APRÈS CETTE CHECKLIST

Vous pouvez:
- ✅ Passer au rapport PDF
- ✅ Préparer les screenshots
- ✅ Rédiger la présentation
- ✅ Committer sur GitHub

**BON COURAGE! 💪**
