/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Settings, Shield, User, Landmark, Key, Save, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const { currentRole, currentUser, doctors, patients } = useAppState();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'security'>('profile');
  
  // Get current user details
  const getUserDetails = () => {
    if (!currentUser) {
      return { nom: '', prenom: '', email: '', telephone: '' };
    }
    
    if (currentRole === 'Docteur' && currentUser.doctorId) {
      const doctor = doctors.find(d => d.id === currentUser.doctorId);
      return {
        nom: doctor?.nom || currentUser.nom,
        prenom: doctor?.prenom || currentUser.prenom,
        email: doctor?.email || currentUser.email,
        telephone: doctor?.email || '+213 550 11 22 33'
      };
    } else if (currentRole === 'Patient' && currentUser.patientId) {
      const patient = patients.find(p => p.id === currentUser.patientId);
      return {
        nom: patient?.nom || currentUser.nom,
        prenom: patient?.prenom || currentUser.prenom,
        email: patient?.email || currentUser.email,
        telephone: patient?.telephone || '+213 550 12 34 56'
      };
    }
    
    return {
      nom: currentUser.nom,
      prenom: currentUser.prenom,
      email: currentUser.email,
      telephone: '+213 550 00 00 00'
    };
  };

  const userDetails = getUserDetails();
  
  // Profile state
  const [profileNom, setProfileNom] = useState(userDetails.nom);
  const [profilePrenom, setProfilePrenom] = useState(userDetails.prenom);
  const [profileEmail, setProfileEmail] = useState(userDetails.email);
  const [profilePhone, setProfilePhone] = useState(userDetails.telephone);

  // Security credentials state
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Succès : Les modifications de profil pour ${profilePrenom} ${profileNom} ont été enregistrées sur le référentiel chifaNet.`);
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Succès : Vos identifiants cryptographiques et paramètres MFA ont été mis à jour.`);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Paramètres du Compte</h2>
          <p className="text-xs text-slate-400 font-sans">Ajustez vos informations personnelles et configurez la sécurité réglementaire HDS</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sub Navigation */}
        <div className="lg:col-span-3 space-y-2 select-none">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs rounded-xl text-left transition ${
              activeSubTab === 'profile' 
                ? 'bg-blue-600/15 text-slate-100 border border-blue-500/20 font-bold' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User size={14} />
            <span>Fiche d'identité Profil</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab('security')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs rounded-xl text-left transition ${
              activeSubTab === 'security' 
                ? 'bg-blue-600/15 text-slate-100 border border-blue-500/20 font-bold' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield size={14} />
            <span>Sécurité & Clés Secrètes</span>
          </button>
        </div>

        {/* Content Box */}
        <div className="lg:col-span-9 bg-[#0b1329]/50 border border-slate-850 p-6 rounded-2xl">
          
          {activeSubTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs text-left">
              <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
                <User size={15} className="text-cyan-405 text-cyan-400" />
                Détails du Compte Praticien / Patient (UML)
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Nom de famille</label>
                  <input
                    type="text"
                    value={profileNom}
                    onChange={(e) => setProfileNom(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 rounded p-2 border border-slate-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Prénom</label>
                  <input
                    type="text"
                    value={profilePrenom}
                    onChange={(e) => setProfilePrenom(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 rounded p-2 border border-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Courriel Accrédité</label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 rounded p-2 border border-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Numéro de téléphone sécurisé</label>
                <input
                  type="text"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 rounded p-2 border border-slate-800"
                />
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs p-2.5 px-6 rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer active:scale-95 transition"
                >
                  <Save size={13} />
                  <span>Enregistrer mon dossier profil</span>
                </button>
              </div>
            </form>
          )}

          {activeSubTab === 'security' && (
            <form onSubmit={handleSaveSecurity} className="space-y-4 text-xs text-left">
              <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
                <Shield size={15} className="text-cyan-405 text-cyan-400" />
                Accréditations & Double Authentification (MFA)
              </h3>

              <div className="space-y-3 bg-[#0d1527] p-4 rounded-xl border border-blue-500/10 mb-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-slate-100 font-bold block">Double Facteur chifaNet MFA</span>
                    <span className="text-[10px] text-slate-500">Un code à 6 chiffres par SMS/Authenticator est requis à chaque session</span>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setMfaEnabled(!mfaEnabled);
                      alert(`Multi-Factor-Authentication ${!mfaEnabled ? 'activée' : 'désactivée'}.`);
                    }}
                    className={`p-1 px-3.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                      mfaEnabled ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 border text-slate-500'
                    }`}
                  >
                    {mfaEnabled ? '🟢 RECOMMANDÉ ACTIF' : '⚪ DÉSACTIVÉ'}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Mot de passe actuel</label>
                <input
                  type="password"
                  value={currentPassword}
                  placeholder="••••••••••••"
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-slate-950 text-slate-250 rounded p-2 border border-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Identifiant de Clé Privée</label>
                <div className="w-full bg-slate-950 p-2.5 rounded border border-slate-900 font-mono text-[10px] text-cyan-400">
                  chifaNet-SEC-KEY-99A1-XEC4870B
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs p-2.5 px-6 rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer active:scale-95 transition"
                >
                  <Save size={13} />
                  <span>Mettre à jour les clés d'accès</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
