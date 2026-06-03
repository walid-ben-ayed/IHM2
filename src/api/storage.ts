/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Browser-compatible storage using localStorage
 * TODO: Replace with real backend API in production
 */

import { mockDoctors, mockPatients, mockDossiersMedicaux } from '../data';

// Initialize storage with seed data if empty
export function initializeStorage() {
  if (!localStorage.getItem('chifanet_initialized')) {
    // Create users from doctors
    const users: any[] = [];
    mockDoctors.forEach((doctor: any) => {
      users.push({
        id: `user-${doctor.id}`,
        nom: doctor.nom,
        prenom: doctor.prenom,
        email: doctor.email,
        password: 'docteur123',
        role: 'Docteur',
        doctorId: doctor.id
      });
    });

    // Create users from patients
    mockPatients.forEach((patient: any) => {
      users.push({
        id: `user-${patient.id}`,
        nom: patient.nom,
        prenom: patient.prenom,
        email: patient.email,
        password: 'patient123',
        role: 'Patient',
        patientId: patient.id
      });
    });

    // Laboratory user
    users.push({
      id: 'user-centre-1',
      nom: 'Al-Farabi',
      prenom: 'Laboratoire',
      email: 'lab.farabi@chifanet.com',
      password: 'lab123',
      role: 'CentreAnalyse'
    });

    // Save to localStorage
    localStorage.setItem('chifanet_users', JSON.stringify(users));
    localStorage.setItem('chifanet_doctors', JSON.stringify(mockDoctors));
    localStorage.setItem('chifanet_patients', JSON.stringify(mockPatients));
    localStorage.setItem('chifanet_dossiers', JSON.stringify(mockDossiersMedicaux));
    localStorage.setItem('chifanet_initialized', 'true');
    
    console.log('✅ Storage initialized with seed data');
  }
}

// User operations
export const userStorage = {
  create: (user: any) => {
    const users = JSON.parse(localStorage.getItem('chifanet_users') || '[]');
    users.push(user);
    localStorage.setItem('chifanet_users', JSON.stringify(users));
    return user;
  },

  findByEmail: (email: string) => {
    const users = JSON.parse(localStorage.getItem('chifanet_users') || '[]');
    return users.find((u: any) => u.email === email);
  },

  authenticate: (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('chifanet_users') || '[]');
    return users.find((u: any) => u.email === email && u.password === password);
  },

  getAll: () => {
    return JSON.parse(localStorage.getItem('chifanet_users') || '[]');
  }
};

// Patient operations
export const patientStorage = {
  create: (patient: any) => {
    const patients = JSON.parse(localStorage.getItem('chifanet_patients') || '[]');
    patients.push(patient);
    localStorage.setItem('chifanet_patients', JSON.stringify(patients));
    return patient;
  },

  findById: (id: string) => {
    const patients = JSON.parse(localStorage.getItem('chifanet_patients') || '[]');
    return patients.find((p: any) => p.id === id);
  },

  getAll: () => {
    return JSON.parse(localStorage.getItem('chifanet_patients') || '[]');
  }
};

// Doctor operations
export const doctorStorage = {
  create: (doctor: any) => {
    const doctors = JSON.parse(localStorage.getItem('chifanet_doctors') || '[]');
    doctors.push(doctor);
    localStorage.setItem('chifanet_doctors', JSON.stringify(doctors));
    return doctor;
  },

  getAll: () => {
    return JSON.parse(localStorage.getItem('chifanet_doctors') || '[]');
  }
};

// Medical record operations
export const dossierStorage = {
  create: (dossier: any) => {
    const dossiers = JSON.parse(localStorage.getItem('chifanet_dossiers') || '{}');
    dossiers[dossier.id] = dossier;
    localStorage.setItem('chifanet_dossiers', JSON.stringify(dossiers));
    return dossier;
  },

  findById: (id: string) => {
    const dossiers = JSON.parse(localStorage.getItem('chifanet_dossiers') || '{}');
    return dossiers[id];
  },

  getAll: () => {
    return JSON.parse(localStorage.getItem('chifanet_dossiers') || '{}');
  }
};

// Initialize on module load
if (typeof window !== 'undefined') {
  initializeStorage();
}
