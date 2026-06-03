/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Search, UserPlus, Filter, Shield, Activity, Phone, ArrowUpRight, Check, Lock, Eye, EyeOff } from 'lucide-react';
import { registerPatient } from '../api/auth';

export default function PatientManagementPage() {
  const { patients, setSelectedPatientId, setCurrentPage } = useAppState();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBloodSelect, setSelectedBloodSelect] = useState('ALL');
  
  // Modal State for adding a patient
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNom, setNewNom] = useState('');
  const [newPrenom, setNewPrenom] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [newAdresse, setNewAdresse] = useState('');
  const [newTelephone, setNewTelephone] = useState('');
  const [newBirthday, setNewBirthday] = useState('1985-05-15');
  const [newBloodType, setNewBloodType] = useState('A+');

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = `${patient.prenom} ${patient.nom}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) || 
      patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBlood = selectedBloodSelect === 'ALL' || patient.bloodType === selectedBloodSelect;
    return matchesSearch && matchesBlood;
  });

  const handlePatientClick = (patientId: string) => {
    setSelectedPatientId(patientId);
    setCurrentPage('medical-record-detail');
  };

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate password
    if (newPassword.length < 6) {
      alert('❌ Le mot de passe doit contenir au moins 6 caractères!');
      return;
    }

    const result = registerPatient({
      nom: newNom,
      prenom: newPrenom,
      email: newEmail,
      password: newPassword,
      dateNaissance: newBirthday,
      adresse: newAdresse,
      telephone: newTelephone,
      bloodType: newBloodType
    });

    if (result.success) {
      // Reset Form
      setIsModalOpen(false);
      setNewNom('');
      setNewPrenom('');
      setNewEmail('');
      setNewPassword('');
      setNewAdresse('');
      setNewTelephone('');
      alert(`✅ Dossier Patient créé avec succès!\nEmail: ${newEmail}\nMot de passe: ${newPassword}\n\nLe patient peut maintenant se connecter avec ces identifiants.`);
      
      // Refresh page to show new patient
      window.location.reload();
    } else {
      alert('❌ ' + result.message);
    }
  };

  return (
    <div className="space-y-6 text-left relative">
      
      {/* Page Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800/80">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Gestion des Comptes Patients</h2>
          <p className="text-xs text-slate-455 text-slate-450">Consulter, configurer, et éditer les fiches cliniques DME assurées</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-blue-550/10 flex items-center gap-2 cursor-pointer transition active:scale-95"
        >
          <UserPlus size={15} />
          <span>Créer Compte Patient (UML)</span>
        </button>
      </div>

      {/* Filter and Search Bar controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 professional-glass p-4 rounded-xl">
        <div className="md:col-span-8 relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search size={14} />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher par nom, prénom ou email d'assuré..."
            className="w-full bg-slate-950/80 text-slate-100 placeholder:text-slate-650 rounded-lg pl-10 pr-4 py-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-2">
          <Filter size={14} className="text-slate-500 shrink-0" />
          <span className="text-[10px] font-mono text-slate-400 shrink-0 uppercase">Groupe Sanguin:</span>
          <select
            value={selectedBloodSelect}
            onChange={(e) => setSelectedBloodSelect(e.target.value)}
            className="flex-1 bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">Tous les sangs</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
          </select>
        </div>
      </div>

      {/* Patients list grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            onClick={() => handlePatientClick(patient.id)}
            className="professional-glass professional-glass-hover rounded-2xl p-5 cursor-pointer text-left space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={patient.avatarUrl}
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover border border-blue-500/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{patient.prenom} {patient.nom}</h4>
                  <p className="text-[10px] font-mono text-[#06b6d4]">{patient.qrCode.split('-')[2]} • ASSURÉ</p>
                </div>
              </div>

              {/* Patient mini descriptor */}
              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-950/60 p-2.5 rounded-xl border border-slate-900">
                <div>
                  <span className="text-slate-500 text-[10px] block">Date Naissance</span>
                  <span className="text-slate-300 font-medium">{patient.dateNaissance}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Groupe Sanguin</span>
                  <span className="text-cyan-400 font-bold">{patient.bloodType || 'N/A'}</span>
                </div>
              </div>

              {/* Details strip */}
              <div className="text-[11px] text-slate-400 space-y-1">
                <p className="truncate flex items-center gap-1.5"><Phone size={11} className="text-slate-600" /> {patient.telephone}</p>
                <p className="truncate text-[10.5px]">{patient.adresse}</p>
              </div>
            </div>

            <button 
              className="mt-3 w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs text-slate-300 font-semibold py-2 rounded-lg flex items-center justify-center gap-1 group-hover:text-white cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handlePatientClick(patient.id);
              }}
            >
              <span>Accéder au DME Patient</span>
              <ArrowUpRight size={12} className="text-[#06b6d4]" />
            </button>
          </div>
        ))}
      </div>

      {/* Renders beautiful creation popup clinical MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0b1329] border border-blue-505 border-blue-500/20 rounded-3xl p-6 w-full max-w-lg shadow-2xl relative">
            <h3 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
              <UserPlus className="text-cyan-400" size={18} />
              <span>Création de Dossier Électronique (DME)</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">Initialisez le profil de l'assuré pour générer ses accès chifaNet sécurisés</p>

            <form onSubmit={handleCreatePatient} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">NOM DE FAMILLE</label>
                  <input
                    type="text"
                    required
                    value={newNom}
                    onChange={(e) => setNewNom(e.target.value)}
                    placeholder="E.g. Meziane"
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">PRÉNOM</label>
                  <input
                    type="text"
                    required
                    value={newPrenom}
                    onChange={(e) => setNewPrenom(e.target.value)}
                    placeholder="E.g. Samy"
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase block">EMAIL DE CONTACT</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="samy.m@example.com"
                  className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 uppercase block">MOT DE PASSE (Min 6 caractères)</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 pr-8 border border-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">TÉLÉPHONE</label>
                  <input
                    type="tel"
                    required
                    value={newTelephone}
                    onChange={(e) => setNewTelephone(e.target.value)}
                    placeholder="+213 550 99 88 77"
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">ADRESSE DU DOMICILE</label>
                  <input
                    type="text"
                    required
                    value={newAdresse}
                    onChange={(e) => setNewAdresse(e.target.value)}
                    placeholder="Alger Centre"
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">DATE DE NAISSANCE</label>
                  <input
                    type="date"
                    required
                    value={newBirthday}
                    onChange={(e) => setNewBirthday(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase block">GROUPE SANGUIN</label>
                  <select
                    value={newBloodType}
                    onChange={(e) => setNewBloodType(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg p-2 border border-slate-800"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-900">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-slate-900 border border-slate-800 text-slate-400 text-xs hover:text-white px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-550 bg-blue-600 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg cursor-pointer"
                >
                  Valider l'Accréditation patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
