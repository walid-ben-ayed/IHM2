# ChifaNet - Base de Données SQLite

## 📦 Installation et Configuration

### 1. Initialiser la base de données

Pour créer la base de données et la remplir avec des données de test:

```bash
npm run db:init
```

Cette commande va:
- Créer le fichier `chifanet.db` à la racine du projet
- Créer toutes les tables nécessaires
- Insérer les données de test (docteurs, patients, dossiers médicaux)

## 🔐 Comptes de Test

Après l'initialisation, vous pouvez vous connecter avec ces comptes:

### Docteurs
```
Email: k.benali@chifanet.com
Mot de passe: docteur123
Rôle: Docteur (Cardiologue)
```

```
Email: sofia.amara@chifanet.com
Mot de passe: docteur123
Rôle: Docteur (Pédiatre)
```

### Patients
```
Email: farid.hadj@example.com
Mot de passe: patient123
Rôle: Patient
```

```
Email: amine.belkacem@example.com
Mot de passe: patient123
Rôle: Patient
```

```
Email: sarah.chaoui@example.com
Mot de passe: patient123
Rôle: Patient
```

### Laboratoire
```
Email: lab.farabi@chifanet.com
Mot de passe: lab123
Rôle: CentreAnalyse
```

## 📊 Structure de la Base de Données

### Tables principales:

1. **users** - Comptes utilisateurs (tous les rôles)
   - id, nom, prenom, email, password, role, date_creation

2. **doctors** - Profils des médecins
   - id, user_id, specialite, numero_licence, disponibilite, hospital_name, avatar_url

3. **patients** - Profils des patients
   - id, user_id, date_naissance, adresse, telephone, qr_code, dossier_medical_id, blood_type, taille, poids, allergies, disabilities, avatar_url

4. **dossiers_medicaux** - Dossiers médicaux des patients
   - id, patient_id, date_creation, historique, coordonnees_*

5. **ordonnances** - Prescriptions médicales
   - id, dossier_id, title, date, description, doctor_name, medications

6. **analyses** - Analyses biologiques
   - id, dossier_id, type, resultat, date, valeur_normale, statut, laboratoire

7. **images_medicales** - Imagerie médicale
   - id, dossier_id, nom, url, date_ajout, modality, doctor_notes

8. **centres_analyse** - Centres de laboratoire
   - id, nom, adresse, code_agrement

9. **audit_logs** - Journal d'audit
   - id, action, author, target, date, ip, status

## 🔧 Utilisation dans le Code

### Importer les fonctions de base de données:

```typescript
import { userDb, patientDb, doctorDb, dossierDb } from './db/database';

// Créer un utilisateur
userDb.create({
  id: 'user-123',
  nom: 'Dupont',
  prenom: 'Jean',
  email: 'jean.dupont@example.com',
  password: 'password123',
  role: 'Patient'
});

// Authentifier un utilisateur
const user = userDb.authenticate('jean.dupont@example.com', 'password123');

// Récupérer tous les patients
const patients = patientDb.getAll();
```

## ⚠️ Important

- Les mots de passe sont stockés en texte clair pour le développement
- En production, utilisez bcrypt ou argon2 pour hasher les mots de passe
- La base de données SQLite est un fichier local (`chifanet.db`)
- Ajoutez `*.db` au `.gitignore` pour ne pas commit la base de données

## 🔄 Réinitialiser la Base de Données

Si vous voulez recommencer avec des données fraîches:

```bash
# Supprimer la base de données existante
rm chifanet.db

# Réinitialiser
npm run db:init
```
