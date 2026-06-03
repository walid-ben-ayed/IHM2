/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Database from 'better-sqlite3';
import path from 'path';

// Initialize SQLite database
const dbPath = path.join(process.cwd(), 'chifanet.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
export function initializeDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      nom TEXT NOT NULL,
      prenom TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('Docteur', 'Patient', 'CentreAnalyse', 'Admin')),
      date_creation DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Doctors table
  db.exec(`
    CREATE TABLE IF NOT EXISTS doctors (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      specialite TEXT,
      numero_licence TEXT,
      disponibilite BOOLEAN DEFAULT 1,
      hospital_name TEXT,
      avatar_url TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Patients table
  db.exec(`
    CREATE TABLE IF NOT EXISTS patients (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      date_naissance TEXT,
      adresse TEXT,
      telephone TEXT,
      qr_code TEXT UNIQUE,
      dossier_medical_id TEXT,
      blood_type TEXT,
      taille TEXT,
      poids TEXT,
      allergies TEXT,
      disabilities TEXT,
      avatar_url TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Medical Records table
  db.exec(`
    CREATE TABLE IF NOT EXISTS dossiers_medicaux (
      id TEXT PRIMARY KEY,
      patient_id TEXT NOT NULL,
      date_creation TEXT NOT NULL,
      historique TEXT,
      coordonnees_adresse TEXT,
      coordonnees_telephone TEXT,
      coordonnees_email TEXT,
      FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
    )
  `);

  // Prescriptions table
  db.exec(`
    CREATE TABLE IF NOT EXISTS ordonnances (
      id TEXT PRIMARY KEY,
      dossier_id TEXT NOT NULL,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT,
      doctor_name TEXT,
      medications TEXT,
      FOREIGN KEY (dossier_id) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE
    )
  `);

  // Analyses table
  db.exec(`
    CREATE TABLE IF NOT EXISTS analyses (
      id TEXT PRIMARY KEY,
      dossier_id TEXT NOT NULL,
      type TEXT NOT NULL,
      resultat TEXT,
      date TEXT NOT NULL,
      valeur_normale TEXT,
      statut TEXT,
      laboratoire TEXT,
      FOREIGN KEY (dossier_id) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE
    )
  `);

  // Medical Images table
  db.exec(`
    CREATE TABLE IF NOT EXISTS images_medicales (
      id TEXT PRIMARY KEY,
      dossier_id TEXT NOT NULL,
      nom TEXT NOT NULL,
      url TEXT,
      date_ajout TEXT NOT NULL,
      modality TEXT,
      doctor_notes TEXT,
      FOREIGN KEY (dossier_id) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE
    )
  `);

  // Centers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS centres_analyse (
      id TEXT PRIMARY KEY,
      nom TEXT NOT NULL,
      adresse TEXT,
      code_agrement TEXT UNIQUE
    )
  `);

  // Audit logs table
  db.exec(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      action TEXT NOT NULL,
      author TEXT NOT NULL,
      target TEXT NOT NULL,
      date TEXT NOT NULL,
      ip TEXT,
      status TEXT
    )
  `);

  console.log('✅ Database initialized successfully');
}

// User operations
export const userDb = {
  create: (user: any) => {
    const stmt = db.prepare(`
      INSERT INTO users (id, nom, prenom, email, password, role)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(user.id, user.nom, user.prenom, user.email, user.password, user.role);
  },

  findByEmail: (email: string) => {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  },

  findById: (id: string) => {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id);
  },

  getAll: () => {
    const stmt = db.prepare('SELECT * FROM users');
    return stmt.all();
  },

  authenticate: (email: string, password: string) => {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?');
    return stmt.get(email, password);
  }
};

// Patient operations
export const patientDb = {
  create: (patient: any) => {
    const stmt = db.prepare(`
      INSERT INTO patients (
        id, user_id, date_naissance, adresse, telephone, qr_code,
        dossier_medical_id, blood_type, taille, poids, allergies, disabilities, avatar_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      patient.id, patient.user_id, patient.date_naissance, patient.adresse,
      patient.telephone, patient.qr_code, patient.dossier_medical_id,
      patient.blood_type, patient.taille, patient.poids,
      JSON.stringify(patient.allergies), JSON.stringify(patient.disabilities),
      patient.avatar_url
    );
  },

  findByUserId: (userId: string) => {
    const stmt = db.prepare('SELECT * FROM patients WHERE user_id = ?');
    return stmt.get(userId);
  },

  getAll: () => {
    const stmt = db.prepare(`
      SELECT 
        p.*,
        u.nom,
        u.prenom,
        u.email,
        u.role
      FROM patients p
      JOIN users u ON p.user_id = u.id
    `);
    const rows: any[] = stmt.all();
    
    // Parse JSON fields and format for frontend
    return rows.map(row => ({
      id: row.id,
      nom: row.nom,
      prenom: row.prenom,
      email: row.email,
      role: row.role,
      dateNaissance: row.date_naissance,
      adresse: row.adresse,
      telephone: row.telephone,
      qrCode: row.qr_code,
      dossierMedicalId: row.dossier_medical_id,
      bloodType: row.blood_type,
      taille: row.taille,
      poids: row.poids,
      allergies: JSON.parse(row.allergies || '[]'),
      disabilities: JSON.parse(row.disabilities || '[]'),
      avatarUrl: row.avatar_url
    }));
  }
};

// Doctor operations
export const doctorDb = {
  create: (doctor: any) => {
    const stmt = db.prepare(`
      INSERT INTO doctors (
        id, user_id, specialite, numero_licence, disponibilite, hospital_name, avatar_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      doctor.id, doctor.user_id, doctor.specialite, doctor.numero_licence,
      doctor.disponibilite ? 1 : 0, doctor.hospital_name, doctor.avatar_url
    );
  },

  getAll: () => {
    const stmt = db.prepare('SELECT * FROM doctors');
    return stmt.all();
  }
};

// Medical Record operations
export const dossierDb = {
  create: (dossier: any) => {
    const stmt = db.prepare(`
      INSERT INTO dossiers_medicaux (
        id, patient_id, date_creation, historique,
        coordonnees_adresse, coordonnees_telephone, coordonnees_email
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(
      dossier.id, dossier.patient_id, dossier.date_creation, dossier.historique,
      dossier.coordonnees_adresse, dossier.coordonnees_telephone, dossier.coordonnees_email
    );
  },

  findById: (id: string) => {
    const stmt = db.prepare('SELECT * FROM dossiers_medicaux WHERE id = ?');
    return stmt.get(id);
  }
};

export default db;
