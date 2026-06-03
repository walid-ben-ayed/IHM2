/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { userStorage, patientStorage, doctorStorage, dossierStorage } from './storage';

// Types
export interface RegisterDoctorData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  telephone: string;
  adresse: string;
  specialite: string;
  numeroLicence: string;
}

export interface RegisterPatientData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  telephone: string;
  adresse: string;
  dateNaissance: string;
  bloodType: string;
}

export interface LoginData {
  email: string;
  password: string;
}

// Register Doctor
export function registerDoctor(data: RegisterDoctorData) {
  try {
    // Check if email already exists
    const existingUser = userStorage.findByEmail(data.email);
    if (existingUser) {
      throw new Error('Cet email est déjà utilisé');
    }

    const userId = `user-${Date.now()}`;
    const doctorId = `doc-${Date.now()}`;

    // Create user account
    userStorage.create({
      id: userId,
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      password: data.password,
      role: 'Docteur',
      doctorId: doctorId
    });

    // Create doctor profile
    doctorStorage.create({
      id: doctorId,
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      role: 'Docteur',
      specialite: data.specialite,
      numeroLicence: data.numeroLicence,
      disponibilite: true,
      hospitalName: 'À définir',
      avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop'
    });

    return {
      success: true,
      message: 'Compte docteur créé avec succès',
      userId,
      doctorId
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Erreur lors de la création du compte'
    };
  }
}

// Register Patient
export function registerPatient(data: RegisterPatientData) {
  try {
    // Check if email already exists
    const existingUser = userStorage.findByEmail(data.email);
    if (existingUser) {
      throw new Error('Cet email est déjà utilisé');
    }

    const userId = `user-${Date.now()}`;
    const patientId = `pat-${Date.now()}`;
    const dossierId = `dm-${Date.now()}`;
    const qrCode = `chifaNet-PAT-${Math.floor(1000 + Math.random() * 9000)}-${data.nom}-${data.prenom}`;

    // Create user account
    userStorage.create({
      id: userId,
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      password: data.password,
      role: 'Patient',
      patientId: patientId
    });

    // Create patient profile
    patientStorage.create({
      id: patientId,
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      role: 'Patient',
      dateNaissance: data.dateNaissance,
      adresse: data.adresse,
      telephone: data.telephone,
      qrCode: qrCode,
      dossierMedicalId: dossierId,
      bloodType: data.bloodType,
      taille: 'À définir',
      poids: 'À définir',
      allergies: [],
      disabilities: [],
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
    });

    // Create medical record
    dossierStorage.create({
      id: dossierId,
      dateCreation: new Date().toISOString().split('T')[0],
      historique: `Dossier créé le ${new Date().toLocaleDateString('fr-FR')}. Initialisation du dossier médical électronique chifaNet.`,
      coordonneesPersonnelles: {
        adresse: data.adresse,
        telephone: data.telephone,
        emailContact: data.email
      },
      ordonnances: [],
      analyses: [],
      imagesMedicales: [],
      resultatsMedicaux: []
    });

    return {
      success: true,
      message: 'Compte patient créé avec succès',
      userId,
      patientId,
      dossierId
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Erreur lors de la création du compte'
    };
  }
}

// Login
export function login(data: LoginData) {
  try {
    const user: any = userStorage.authenticate(data.email, data.password);
    
    if (!user) {
      throw new Error('Email ou mot de passe incorrect');
    }

    return {
      success: true,
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role
      }
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Erreur lors de la connexion'
    };
  }
}
