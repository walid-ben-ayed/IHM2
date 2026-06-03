/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CoordonneesPerso {
  adresse: string;
  telephone: string;
  emailContact: string;
}

export interface Ordonnance {
  id: string;
  date: string;
  description: string;
  title: string;
  medications: string[]; // List of drugs and dosages
  doctorName?: string;
}

export interface AnalyseMedicale {
  id: string;
  type: string;
  resultat: string;
  date: string;
  valeurNormale?: string;
  statut?: 'Normal' | 'Anormal' | 'Critique';
  laboratoire?: string;
}

export interface ImageMedicale {
  id: string;
  nom: string;
  url: string; // Placeholder or base64 or generated SVG/Canvas patterns
  dateAjout: string;
  modality: 'IRM' | 'Scanner' | 'Radiographie' | 'Échographie';
  doctorNotes?: string;
}

export interface ResultatsMedication {
  id: string;
  date: string;
  dateExamen: string;
  diagnostic: string;
  statutOrdonnance: string;
}

export interface DossierMedical {
  id: string;
  dateCreation: string;
  historique: string; // Text summary or audit trail items
  ordonnances: Ordonnance[];
  analyses: AnalyseMedicale[];
  imagesMedicales: ImageMedicale[];
  resultatsMedicaux: ResultatsMedication[];
  coordonneesPersonnelles: CoordonneesPerso;
}

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  motDePasse?: string;
  role: 'Admin' | 'Docteur' | 'Patient' | 'CentreAnalyse';
  avatarUrl?: string;
}

export interface Docteur extends Utilisateur {
  specialite: string;
  numeroLicence: string;
  disponibilite: boolean;
  hospitalName?: string;
}

export interface Patient extends Utilisateur {
  dateNaissance: string;
  adresse: string;
  telephone: string;
  qrCode: string; // Custom string for the SVG qr code
  dossierMedicalId: string;
  bloodType?: string;
  taille?: string;
  poids?: string;
  disabilities?: string[];
  allergies?: string[];
}

export interface CentreAnalyse {
  id: string;
  nom: string;
  adresse: string;
  codeAgrement: string;
}

// Support messaging
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  recipientId: string;
  recipientName: string;
  recipientRole: string;
  recipientAvatar?: string;
  messages: Message[];
}

// User-centric State
export interface MedicalAlert {
  id: string;
  type: 'info' | 'warning' | 'danger';
  patientName: string;
  message: string;
  date: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
}
