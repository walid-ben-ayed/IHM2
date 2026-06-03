/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeDatabase, userDb, patientDb, doctorDb, dossierDb } from './database';
import { mockDoctors, mockPatients, mockDossiersMedicaux } from '../data';

export function seedDatabase() {
  console.log('🌱 Seeding database...');

  try {
    // Initialize database structure
    initializeDatabase();

    // Seed doctors
    mockDoctors.forEach(doctor => {
      // Create user account
      const userId = `user-${doctor.id}`;
      try {
        userDb.create({
          id: userId,
          nom: doctor.nom,
          prenom: doctor.prenom,
          email: doctor.email,
          password: 'docteur123', // Default password
          role: 'Docteur'
        });

        // Create doctor profile
        doctorDb.create({
          id: doctor.id,
          user_id: userId,
          specialite: doctor.specialite,
          numero_licence: doctor.numeroLicence,
          disponibilite: doctor.disponibilite,
          hospital_name: doctor.hospitalName,
          avatar_url: doctor.avatarUrl
        });

        console.log(`✅ Doctor created: ${doctor.prenom} ${doctor.nom}`);
      } catch (error: any) {
        if (!error.message.includes('UNIQUE constraint failed')) {
          console.error(`❌ Error creating doctor ${doctor.email}:`, error.message);
        }
      }
    });

    // Seed patients
    mockPatients.forEach(patient => {
      // Create user account
      const userId = `user-${patient.id}`;
      try {
        userDb.create({
          id: userId,
          nom: patient.nom,
          prenom: patient.prenom,
          email: patient.email,
          password: 'patient123', // Default password
          role: 'Patient'
        });

        // Create patient profile
        patientDb.create({
          id: patient.id,
          user_id: userId,
          date_naissance: patient.dateNaissance,
          adresse: patient.adresse,
          telephone: patient.telephone,
          qr_code: patient.qrCode,
          dossier_medical_id: patient.dossierMedicalId,
          blood_type: patient.bloodType,
          taille: patient.taille,
          poids: patient.poids,
          allergies: patient.allergies,
          disabilities: patient.disabilities,
          avatar_url: patient.avatarUrl
        });

        // Create medical record for patient
        const dossier = mockDossiersMedicaux[patient.dossierMedicalId];
        if (dossier) {
          dossierDb.create({
            id: dossier.id,
            patient_id: patient.id,
            date_creation: dossier.dateCreation,
            historique: dossier.historique,
            coordonnees_adresse: dossier.coordonneesPersonnelles.adresse,
            coordonnees_telephone: dossier.coordonneesPersonnelles.telephone,
            coordonnees_email: dossier.coordonneesPersonnelles.emailContact
          });
        }

        console.log(`✅ Patient created: ${patient.prenom} ${patient.nom}`);
      } catch (error: any) {
        if (!error.message.includes('UNIQUE constraint failed')) {
          console.error(`❌ Error creating patient ${patient.email}:`, error.message);
        }
      }
    });

    // Create laboratory account
    try {
      userDb.create({
        id: 'user-centre-1',
        nom: 'Al-Farabi',
        prenom: 'Laboratoire',
        email: 'lab.farabi@chifanet.com',
        password: 'lab123',
        role: 'CentreAnalyse'
      });
      console.log('✅ Laboratory account created');
    } catch (error: any) {
      if (!error.message.includes('UNIQUE constraint failed')) {
        console.error('❌ Error creating laboratory:', error.message);
      }
    }

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}

// Run seed
seedDatabase();
