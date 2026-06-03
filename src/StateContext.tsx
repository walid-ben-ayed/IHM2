/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  Patient, 
  Docteur, 
  CentreAnalyse, 
  DossierMedical, 
  Message, 
  ChatSession, 
  MedicalAlert, 
  Appointment, 
  Ordonnance, 
  AnalyseMedicale, 
  ImageMedicale,
  ResultatsMedication,
  CoordonneesPerso
} from './types';
import { 
  mockPatients as initialPatients, 
  mockDoctors as initialDoctors, 
  mockAnalysesCenters as initialCenters, 
  mockDossiersMedicaux as initialDossiers, 
  mockAlerts as initialAlerts, 
  mockAppointments as initialAppointments, 
  mockChats as initialChats, 
  mockAuditLogs as initialLogs 
} from './data';

interface StateContextType {
  // Navigation & Role State
  currentPage: string;
  setCurrentPage: (page: string) => void;
  currentRole: 'Admin' | 'Docteur' | 'Patient' | 'CentreAnalyse';
  setCurrentRole: (role: 'Admin' | 'Docteur' | 'Patient' | 'CentreAnalyse') => void;
  selectedPatientId: string | null;
  setSelectedPatientId: (id: string | null) => void;
  
  // Current authenticated user
  currentUser: { id: string; nom: string; prenom: string; email: string; role: string; doctorId?: string; patientId?: string } | null;
  setCurrentUser: (user: { id: string; nom: string; prenom: string; email: string; role: string; doctorId?: string; patientId?: string } | null) => void;
  
  // Theme State
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;

  // Domain Entity Collections
  patients: Patient[];
  doctors: Docteur[];
  centers: CentreAnalyse[];
  dossiers: Record<string, DossierMedical>;
  alerts: MedicalAlert[];
  appointments: Appointment[];
  chats: ChatSession[];
  auditLogs: typeof initialLogs;

  // Actions / Methods complying with UML Diagram
  creerComptePatient: (patient: Omit<Patient, 'id' | 'qrCode' | 'dossierMedicalId'>) => void;
  ajouterOrdonnance: (dossierId: string, ordonnance: Omit<Ordonnance, 'id'>) => void;
  ajouterAnalyse: (dossierId: string, analyse: Omit<AnalyseMedicale, 'id'>) => void;
  ajouterImageMedicale: (dossierId: string, image: Omit<ImageMedicale, 'id'>) => void;
  modifierAnalyse: (dossierId: string, analyseId: string, updatedFields: Partial<AnalyseMedicale>) => void;
  supprimerImage: (dossierId: string, imageId: string) => void;
  addChatMessage: (sessionId: string, text: string) => void;
  ajouterEntreeHistorique: (dossierId: string, memo: string) => void;
  logAction: (action: string, author: string, target: string) => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export function StateProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<string>('login');
  const [currentRole, setCurrentRole] = useState<'Admin' | 'Docteur' | 'Patient' | 'CentreAnalyse'>('Docteur');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>('pat-1'); // Default to first patient
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<{ id: string; nom: string; prenom: string; email: string; role: string; doctorId?: string; patientId?: string } | null>(null);

  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [doctors] = useState<Docteur[]>(initialDoctors);
  const [centers] = useState<CentreAnalyse[]>(initialCenters);
  const [dossiers, setDossiers] = useState<Record<string, DossierMedical>>(initialDossiers);
  const [alerts, setAlerts] = useState<MedicalAlert[]>(initialAlerts);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [chats, setChats] = useState<ChatSession[]>(initialChats);
  const [auditLogs, setAuditLogs] = useState(initialLogs);

  // Log user audit activities
  const logAction = (action: string, author: string, target: string) => {
    const newLog = {
      id: `log-${Date.now()}`,
      action,
      author,
      target,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      ip: '192.168.1.' + Math.floor(100 + Math.random() * inventoryHelper(100)),
      status: 'Succès'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const inventoryHelper = (max: number) => {
    return Math.floor(Math.random() * max);
  };

  // Creer compte patient (Docteur feature)
  const creerComptePatient = (newPatData: Omit<Patient, 'id' | 'qrCode' | 'dossierMedicalId'>) => {
    const patId = `pat-${patients.length + 1}`;
    const dmId = `dm-${patients.length + 1}`;

    const authorName = currentUser ? `Dr. ${currentUser.prenom} ${currentUser.nom}` : 'Médecin';

    const newDm: DossierMedical = {
      id: dmId,
      dateCreation: new Date().toISOString().split('T')[0],
      historique: `Dossier créé médicalement par chifaNet. Initialisation d'antécédents cliniques.`,
      coordonneesPersonnelles: {
        adresse: newPatData.adresse,
        telephone: newPatData.telephone,
        emailContact: newPatData.email
      },
      ordonnances: [],
      analyses: [],
      imagesMedicales: [],
      resultatsMedicaux: []
    };

    const newPat: Patient = {
      ...newPatData,
      id: patId,
      qrCode: `chifaNet-PAT-${Math.floor(1000 + Math.random() * 9000)}-${newPatData.nom}-${newPatData.prenom}`,
      dossierMedicalId: dmId,
      role: 'Patient',
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop`
    };

    setDossiers(prev => ({ ...prev, [dmId]: newDm }));
    setPatients(prev => [...prev, newPat]);
    logAction('Création de Compte Patient', authorName, `${newPat.prenom} ${newPat.nom}`);
  };

  // Ajouter ordonnance Complies with UML: ajouterOrdonnance()
  const ajouterOrdonnance = (dossierId: string, ord: Omit<Ordonnance, 'id'>) => {
    const newOrd: Ordonnance = {
      ...ord,
      id: `ord-${Date.now()}`
    };

    const authorName = currentUser ? `Dr. ${currentUser.prenom} ${currentUser.nom}` : 'Médecin';

    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          ordonnances: [newOrd, ...dm.ordonnances],
          historique: `Ajout ordonnance [${newOrd.title}] par ${authorName} le ${new Date().toLocaleDateString('fr-FR')}.\n` + dm.historique
        }
      };
    });

    logAction('Ajout Ordonnance', authorName, `Dossier ID: ${dossierId}`);
  };

  // Ajouter analyse Complies with UML: ajouterAnalyse()
  const ajouterAnalyse = (dossierId: string, ana: Omit<AnalyseMedicale, 'id'>) => {
    const newAna: AnalyseMedicale = {
      ...ana,
      id: `ana-${Date.now()}`,
      statut: ana.statut || 'Normal'
    };

    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          analyses: [newAna, ...dm.analyses],
          historique: `Analyse médicale ajoutée [${newAna.type}] le ${new Date().toLocaleDateString('fr-FR')}.\n` + dm.historique
        }
      };
    });

    logAction('Ajout Analyse Médicale', 'Lab Diagnostic Farabi', `Dossier ID: ${dossierId}`);
  };

  // Ajouter image medicale Complies with UML
  const ajouterImageMedicale = (dossierId: string, img: Omit<ImageMedicale, 'id'>) => {
    const newImg: ImageMedicale = {
      ...img,
      id: `img-${Date.now()}`
    };

    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          imagesMedicales: [newImg, ...dm.imagesMedicales],
          historique: `Imagerie médicale ajoutée [${newImg.nom} (${newImg.modality})] le ${new Date().toLocaleDateString('fr-FR')}.\n` + dm.historique
        }
      };
    });

    logAction('Ajout Imagerie Médicale', 'Centre de Radiologie', `Dossier ID: ${dossierId}`);
  };

  // Modifier analyse Complies with UML: modifierAnalyse()
  const modifierAnalyse = (dossierId: string, analyseId: string, updatedFields: Partial<AnalyseMedicale>) => {
    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      const updatedAnalyses = dm.analyses.map(ana => {
        if (ana.id === analyseId) {
          return { ...ana, ...updatedFields };
        }
        return ana;
      });
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          analyses: updatedAnalyses,
          historique: `Mise à jour de l'analyse ID [${analyseId}] le ${new Date().toLocaleDateString('fr-FR')}.\n` + dm.historique
        }
      };
    });

    logAction('Modification Analyse', 'Lab Diagnostic', `Dossier ID: ${dossierId}`);
  };

  // Supprimer image Complies with UML: supprimerImage()
  const supprimerImage = (dossierId: string, imageId: string) => {
    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          imagesMedicales: dm.imagesMedicales.filter(img => img.id !== imageId),
          historique: `Image ID [${imageId}] supprimée du dossier par l'administrateur.\n` + dm.historique
        }
      };
    });

    logAction('Suppression Imagerie', 'Opérateur chifaNet', `Dossier ID: ${dossierId}`);
  };

  // Peer-to-peer Messaging Update
  const addChatMessage = (sessionId: string, text: string) => {
    const senderName = currentUser ? `${currentUser.prenom} ${currentUser.nom}` : 'Utilisateur';
    const senderRole = currentRole;
    const senderId = currentUser?.id || 'unknown';

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId,
      senderName,
      senderRole,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(prev => {
      return prev.map(chat => {
        if (chat.id === sessionId) {
          return {
            ...chat,
            messages: [...chat.messages, newMsg]
          };
        }
        return chat;
      });
    });
  };

  // Ajouter entrée direct Complies with UML: ajouterEntree() on DossierMedical
  const ajouterEntreeHistorique = (dossierId: string, memo: string) => {
    const authorName = currentUser ? `${currentUser.prenom} ${currentUser.nom}` : 'Utilisateur';
    
    setDossiers(prev => {
      const dm = prev[dossierId];
      if (!dm) return prev;
      return {
        ...prev,
        [dossierId]: {
          ...dm,
          historique: `[Note Clinique - ${new Date().toLocaleDateString('fr-FR')}] ${memo}\n` + dm.historique
        }
      };
    });

    logAction('Ajout Note clinique', authorName, `Dossier ID: ${dossierId}`);
  };

  return (
    <StateContext.Provider value={{
      currentPage,
      setCurrentPage,
      currentRole,
      setCurrentRole,
      selectedPatientId,
      setSelectedPatientId,
      currentUser,
      setCurrentUser,
      isDarkMode,
      setIsDarkMode,
      patients,
      doctors,
      centers,
      dossiers,
      alerts,
      appointments,
      chats,
      auditLogs,
      creerComptePatient,
      ajouterOrdonnance,
      ajouterAnalyse,
      ajouterImageMedicale,
      modifierAnalyse,
      supprimerImage,
      addChatMessage,
      ajouterEntreeHistorique,
      logAction
    }}>
      {children}
    </StateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
}
