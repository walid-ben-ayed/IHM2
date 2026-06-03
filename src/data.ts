/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Patient, Docteur, CentreAnalyse, DossierMedical, Message, ChatSession, MedicalAlert, Appointment } from './types';

export const mockDoctors: Docteur[] = [
  {
    id: 'doc-1',
    nom: 'Benali',
    prenom: 'Karim',
    email: 'k.benali@chifanet.com',
    role: 'Docteur',
    specialite: 'Cardiologie',
    numeroLicence: 'LIC-2021-9843',
    disponibilite: true,
    hospitalName: 'Clinique Al-Azhar, Alger',
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'doc-2',
    nom: 'Amara',
    prenom: 'Sofia',
    email: 'sofia.amara@chifanet.com',
    role: 'Docteur',
    specialite: 'Pédiatrie',
    numeroLicence: 'LIC-2018-4721',
    disponibilite: true,
    hospitalName: 'Hôpital Militaire, Oran',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'doc-3',
    nom: 'Mansouri',
    prenom: 'Reda',
    email: 'r.mansouri@chifanet.com',
    role: 'Docteur',
    specialite: 'Neurologie',
    numeroLicence: 'LIC-2015-3209',
    disponibilite: false,
    hospitalName: 'CHU Mustapha Bacha, Alger',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'doc-4',
    nom: 'Ghalem',
    prenom: 'Malika',
    email: 'm.ghalem@chifanet.com',
    role: 'Docteur',
    specialite: 'Radiologie',
    numeroLicence: 'LIC-2023-8877',
    disponibilite: true,
    hospitalName: 'Imagerie Médicale Al-Nassim, Blida',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop'
  }
];

export const mockAnalysesCenters: CentreAnalyse[] = [
  {
    id: 'centre-1',
    nom: 'Laboratoire Diagnostic Al-Farabi',
    adresse: '05 Boulevard des Martyrs, Alger',
    codeAgrement: 'AGR-LAB-9922'
  },
  {
    id: 'centre-2',
    nom: 'Centre d\'Imagerie et de Biologie Al-Hikma',
    adresse: 'Rue Palestine, Constantine',
    codeAgrement: 'AGR-LAB-4451'
  }
];

export const mockDossiersMedicaux: Record<string, DossierMedical> = {
  'dm-1': {
    id: 'dm-1',
    dateCreation: '2024-01-15',
    historique: 'Historique patient : Diagnostiqué hypertendu en 2022. Suit un traitement régulier. Allergique à la pénicilline. Pratique la natation.',
    coordonneesPersonnelles: {
      adresse: '12 Rue Didouche Mourad, Alger',
      telephone: '+213 550 12 34 56',
      emailContact: 'f.hadj@example.com'
    },
    ordonnances: [
      {
        id: 'ord-101',
        title: 'Traitement Anti-hypertenseur G1',
        date: '2026-04-10',
        description: 'Traitement pour stabiliser la tension artérielle moyenne.',
        doctorName: 'Dr. Karim Benali',
        medications: [
          'Amlodipine 5mg - 1 comprimé par jour le matin pendant 3 mois',
          'Co-Triatec 5mg/25mg - 1 comprimé par jour au dîner pendant 3 mois'
        ]
      },
      {
        id: 'ord-102',
        title: 'Bilan Cardiovasculaire Annuel',
        date: '2025-05-18',
        description: 'Ordonnance de contrôle de routine et bilan lipidique.',
        doctorName: 'Dr. Karim Benali',
        medications: [
          'Cardiocalm 80mg - 1 comprimé midi et soir si palpitations',
          'Rosuvastatine 10mg - 1 comprimé au coucher'
        ]
      }
    ],
    analyses: [
      {
        id: 'ana-201',
        type: 'Bilan Rénal & Lipidique complet',
        resultat: 'Urée: 0.35 g/L (Normal), Créatinine: 9.8 mg/L (Normal), Cholestérol Total: 2.10 g/L (Légèrement élevé), Triglycérides: 1.45 g/L (Normal)',
        date: '2026-05-02',
        valeurNormale: 'Cholestérol < 2.00 g/L',
        statut: 'Anormal',
        laboratoire: 'Laboratoire Diagnostic Al-Farabi'
      },
      {
        id: 'ana-202',
        type: 'Hémogramme (NFS) & Glycémie à jeun',
        resultat: 'Globules Rouges: 4.8 M/mm³, Globules Blancs: 6.2 K/mm³, Glycémie: 0.98 g/L (Parfait)',
        date: '2026-02-12',
        valeurNormale: 'Glycémie 0.70 - 1.10 g/L',
        statut: 'Normal',
        laboratoire: 'Laboratoire Diagnostic Al-Farabi'
      }
    ],
    imagesMedicales: [
      {
        id: 'img-301',
        nom: 'Angiographie Coronaire Scanner',
        url: 'mri_cardiac',
        dateAjout: '2026-04-12',
        modality: 'Scanner',
        doctorNotes: 'Aucune sténose significative observée sur les artères principales. Ventricule gauche de taille normale.'
      },
      {
        id: 'img-302',
        nom: 'Radiographie Thoracique de face',
        url: 'chest_xray',
        dateAjout: '2026-01-20',
        modality: 'Radiographie',
        doctorNotes: 'Rapport R/T normal. Silhouette cardiaque dans les limites normales. Pas d\'épanchement pleural.'
      }
    ],
    resultatsMedicaux: [
      {
        id: 'res-401',
        date: '2026-04-15',
        dateExamen: '2026-04-12',
        diagnostic: 'Hypertension artérielle de grade I stabilisée par les inhibiteurs calciques. ECG de repos normal.',
        statutOrdonnance: 'Traitement en cours, tolérance excellente.'
      }
    ]
  },
  'dm-2': {
    id: 'dm-2',
    dateCreation: '2025-02-20',
    historique: 'Historique patient : Diabète de type 2 diagnostiqué en 2021. Antécédents familiaux maternels. Pratique de l\'activité physique modérée.',
    coordonneesPersonnelles: {
      adresse: 'Cité 500 Logements, Oran',
      telephone: '+213 561 98 76 54',
      emailContact: 'amine.b@example.com'
    },
    ordonnances: [
      {
        id: 'ord-201',
        title: 'Régulation Glycémique intensive',
        date: '2026-05-10',
        description: 'Traitement oral quotidien pour réguler la glycémie postprandiale.',
        doctorName: 'Dr. Sofia Amara',
        medications: [
          'Glucophage 1000mg - 1 comprimé au milieu du petit déjeuner et dîner',
          'Jardiance 10mg - 1 comprimé le matin'
        ]
      }
    ],
    analyses: [
      {
        id: 'ana-301',
        type: 'Hémoglobine Glyquée HbA1c',
        resultat: 'HbA1c: 6.9% (Contrôle glycémique satisfaisant, cible < 7.0%)',
        date: '2026-05-15',
        valeurNormale: 'Cible pour diabétique: < 7.0%',
        statut: 'Normal',
        laboratoire: 'Centre d\'Imagerie et de Biologie Al-Hikma'
      }
    ],
    imagesMedicales: [
      {
        id: 'img-401',
        nom: 'Échographie Abdominale Générale',
        url: 'abdominal_ultrasound',
        dateAjout: '2026-02-28',
        modality: 'Échographie',
        doctorNotes: 'Léger foie gras sans hépatomégalie. Les autres organes abdominaux sont d\'un aspect normal.'
      }
    ],
    resultatsMedicaux: [
      {
        id: 'res-501',
        date: '2026-05-16',
        dateExamen: '2026-05-15',
        diagnostic: 'Diabète de type 2 contrôlé par l\'association metformine et inhibiteur SGLT2. Poursuite des règles hygiéno-diététiques.',
        statutOrdonnance: 'Traitement efficace, réévaluation dans 6 mois.'
      }
    ]
  },
  'dm-3': {
    id: 'dm-3',
    dateCreation: '2025-11-10',
    historique: 'Historique patient : Entorse grave du genou droit suite à une activité sportive. Chirurgie de reconstruction du ligament croisé en décembre 2025.',
    coordonneesPersonnelles: {
      adresse: 'Villa N° 45, Hydra, Alger',
      telephone: '+213 552 44 88 11',
      emailContact: 's.chaoui@example.com'
    },
    ordonnances: [
      {
        id: 'ord-301',
        title: 'Antalgiques & Anti-inflammatoires',
        date: '2025-12-15',
        description: 'Traitement post-opératoire et séances de kinésithérapie.',
        doctorName: 'Dr. Reda Mansouri',
        medications: [
          'Profénid 100mg - 1 gélule matin et soir pendant 10 jours',
          'Doliprane 1g - 1 comprimé toutes les 6 heures si douleur',
          '30 séances de rééducation fonctionnelle du genou droit chez le kinésithérapeute'
        ]
      }
    ],
    analyses: [
      {
        id: 'ana-401',
        type: 'Bilan d\'hémostase pré-opératoire',
        resultat: 'Taux de Prothrombine (TP): 92% (Normal), TCA: 31 secondes (Normal)',
        date: '2025-12-05',
        valeurNormale: 'TP 70% - 100%',
        statut: 'Normal',
        laboratoire: 'Laboratoire Diagnostic Al-Farabi'
      }
    ],
    imagesMedicales: [
      {
        id: 'img-501',
        nom: 'IRM du Genou Droit post-opératoire',
        url: 'mri_knee',
        dateAjout: '2026-03-10',
        modality: 'IRM',
        doctorNotes: 'Greffon du croisé antérieur tendu et bien positionné. Pas d\'épanchement articulaire résiduel majeur.'
      }
    ],
    resultatsMedicaux: [
      {
        id: 'res-601',
        date: '2026-03-15',
        dateExamen: '2026-03-10',
        diagnostic: 'Évolution favorable de la ligamentoplastie du genou droit. Force musculaire quadricipitale à 80%. Autorisée à reprendre le vélo.',
        statutOrdonnance: 'Poursuite de la rééducation active.'
      }
    ]
  }
};

export const mockPatients: Patient[] = [
  {
    id: 'pat-1',
    nom: 'Hadj',
    prenom: 'Farid',
    email: 'farid.hadj@example.com',
    role: 'Patient',
    dateNaissance: '1979-05-18',
    adresse: '12 Rue Didouche Mourad, Alger',
    telephone: '+213 550 12 34 56',
    qrCode: 'chifaNet-PAT-1093-Hadj-Farid',
    dossierMedicalId: 'dm-1',
    bloodType: 'A+',
    taille: '178 cm',
    poids: '82 kg',
    allergies: ['Pénicilline', 'Pollen'],
    disabilities: [],
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'pat-2',
    nom: 'Belkacem',
    prenom: 'Amine',
    email: 'amine.belkacem@example.com',
    role: 'Patient',
    dateNaissance: '1992-11-04',
    adresse: 'Cité 500 Logements, Oran',
    telephone: '+213 561 98 76 54',
    qrCode: 'chifaNet-PAT-4402-Belkacem-Amine',
    dossierMedicalId: 'dm-2',
    bloodType: 'O-',
    taille: '183 cm',
    poids: '76 kg',
    allergies: ['Amandes', 'Fruits de mer'],
    disabilities: [],
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'pat-3',
    nom: 'Chaoui',
    prenom: 'Sarah',
    email: 'sarah.chaoui@example.com',
    role: 'Patient',
    dateNaissance: '1996-02-14',
    adresse: 'Villa N° 45, Hydra, Alger',
    telephone: '+213 552 44 88 11',
    qrCode: 'chifaNet-PAT-8812-Chaoui-Sarah',
    dossierMedicalId: 'dm-3',
    bloodType: 'B+',
    taille: '165 cm',
    poids: '58 kg',
    allergies: ['Aspirine'],
    disabilities: [],
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  }
];

export const mockAlerts: MedicalAlert[] = [
  {
    id: 'alt-1',
    type: 'warning',
    patientName: 'Hadj Farid',
    message: 'Cholestérol LDL légèrement au-dessus du seuil critique (2.10 g/L).',
    date: '2026-05-24'
  },
  {
    id: 'alt-2',
    type: 'danger',
    patientName: 'Chaoui Sarah',
    message: 'Aspirine prescrite par mégarde - Contredit la liste des allergies signalées.',
    date: '2026-05-25'
  },
  {
    id: 'alt-3',
    type: 'info',
    patientName: 'Belkacem Amine',
    message: 'HbA1c mesurée à 6.9%, excellente réponse thérapeutique.',
    date: '2026-05-26'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    patientName: 'Hadj Farid',
    doctorName: 'Dr. Karim Benali',
    date: '2026-05-28',
    time: '09:30',
    type: 'Contrôle Cardiologique'
  },
  {
    id: 'apt-2',
    patientName: 'Belkacem Amine',
    doctorName: 'Dr. Sofia Amara',
    date: '2026-05-28',
    time: '11:00',
    type: 'Suivi Diabétologique'
  },
  {
    id: 'apt-3',
    patientName: 'Chaoui Sarah',
    doctorName: 'Dr. Reda Mansouri',
    date: '2026-05-29',
    time: '14:15',
    type: 'Consultation Post-Opératoire'
  }
];

export const mockChats: ChatSession[] = [
  {
    id: 'chat-1',
    recipientId: 'doc-1',
    recipientName: 'Dr. Karim Benali',
    recipientRole: 'Cardiologue',
    recipientAvatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop',
    messages: [
      {
        id: 'm-1',
        senderId: 'pat-1',
        senderName: 'Farid Hadj',
        senderRole: 'Patient',
        text: 'Bonjour Docteur, j\'ai commencé le nouveau traitement d\'amlodipine. Ma tension semble se stabiliser autour de 13/8.',
        timestamp: '10:15'
      },
      {
        id: 'm-2',
        senderId: 'doc-1',
        senderName: 'Dr. Karim Benali',
        senderRole: 'Docteur',
        text: 'Bonjour Farid, c\'est une excellente nouvelle. Continuez à la mesurer quotidiennement le matin et n\'hésitez pas s\'il y a des vertiges.',
        timestamp: '11:30'
      }
    ]
  },
  {
    id: 'chat-2',
    recipientId: 'centre-1',
    recipientName: 'Lab Farabi (Analyste)',
    recipientRole: 'CentreAnalyse',
    messages: [
      {
        id: 'm-3',
        senderId: 'doc-1',
        senderName: 'Dr. Karim Benali',
        senderRole: 'Docteur',
        text: 'Pourriez-vous valider le statut des analyses de M. Hadj ? J\'aimerais y jeter un coup d\'œil avant notre consultation.',
        timestamp: '08:45'
      },
      {
        id: 'm-4',
        senderId: 'centre-1',
        senderName: 'Laboratoire Diagnostic Al-Farabi',
        senderRole: 'CentreAnalyse',
        text: 'Bonjour Dr. Benali, oui, les résultats sont disponibles et transmis au DME chifaNet du patient. Le cholestérol est légèrement haut.',
        timestamp: '09:12'
      }
    ]
  }
];

export const mockAuditLogs = [
  { id: 'log-1', action: 'Accès DME', author: 'Dr. Karim Benali', target: 'Dossier Farid Hadj', date: '2026-05-26 12:45', ip: '192.168.1.104', status: 'Succès' },
  { id: 'log-2', action: 'Création Ordonnance', author: 'Dr. Sofia Amara', target: 'Patient Amine Belkacem', date: '2026-05-26 11:15', ip: '192.168.1.120', status: 'Signé électroniquement' },
  { id: 'log-3', action: 'Ajout Analyse', author: 'Lab Farabi', target: 'Patient Farid Hadj', date: '2026-05-26 09:10', ip: '10.0.4.88', status: 'Succès' },
  { id: 'log-4', action: 'Connexion Utilisateur', author: 'Farid Hadj', target: 'Portail Patient', date: '2026-05-26 08:30', ip: '105.234.12.98', status: 'MFA Validé' },
  { id: 'log-5', action: 'Téléchargement DME PDF', author: 'Farid Hadj', target: 'Dossier Farid Hadj', date: '2026-05-26 08:35', ip: '105.234.12.98', status: 'Succès' }
];

// Rich datasets for analytic visualisations
export const patientAgeDistribution = [
  { name: '18-29', patients: 124, percentage: 15 },
  { name: '30-49', patients: 382, percentage: 46 },
  { name: '50-69', patients: 212, percentage: 25 },
  { name: '70+', patients: 114, percentage: 14 }
];

export const systemActivityData = [
  { month: 'Jan', consultations: 240, prescriptions: 180, labResults: 90 },
  { month: 'Feb', consultations: 350, prescriptions: 220, labResults: 140 },
  { month: 'Mar', consultations: 410, prescriptions: 310, labResults: 280 },
  { month: 'Apr', consultations: 490, prescriptions: 400, labResults: 350 },
  { month: 'May', consultations: 560, prescriptions: 480, labResults: 420 }
];

export const consultationBreakdown = [
  { name: 'Cardiologie', value: 400, color: '#3b82f6' },
  { name: 'Pédiatrie', value: 300, color: '#06b6d4' },
  { name: 'Neurologie', value: 200, color: '#8b5cf6' },
  { name: 'Généraliste', value: 600, color: '#10b981' }
];
