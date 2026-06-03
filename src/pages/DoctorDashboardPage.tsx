/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { HeartPulse, Plus, CheckCircle, FileText, AlertCircle, Clock, Sparkles } from 'lucide-react';

export default function DoctorDashboardPage() {
  const { 
    patients, 
    dossiers, 
    ajouterOrdonnance, 
    selectedPatientId, 
    setSelectedPatientId, 
    setCurrentPage,
    currentUser,
    doctors
  } = useAppState();

  const [prescriptionTitle, setPrescriptionTitle] = useState('');
  const [prescriptionDesc, setPrescriptionDesc] = useState('');
  const [medsInput, setMedsInput] = useState('');

  const activePatientName = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : null;

  const currentPatientDME = selectedPatientId 
    ? dossiers[activePatientName?.dossierMedicalId || ''] 
    : null;

  const handleCreatePrescription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !currentPatientDME) {
      alert(`Veuillez d'abord sélectionner un patient pour émettre une ordonnance.`);
      return;
    }

    const medList = medsInput.split('\n').filter(line => line.trim().length > 0);
    if (medList.length === 0) {
      alert('Veuillez ajouter au moins un médicament.');
      return;
    }

    const doctorName = currentUser ? `Dr. ${currentUser.prenom} ${currentUser.nom}` : 'Médecin';

    ajouterOrdonnance(currentPatientDME.id, {
      title: prescriptionTitle || 'Ordonnance de Régulation',
      date: new Date().toISOString().split('T')[0],
      description: prescriptionDesc || 'Prescription clinique régulière',
      doctorName: doctorName,
      medications: medList
    });

    setPrescriptionTitle('');
    setPrescriptionDesc('');
    setMedsInput('');
    alert(`L'ordonnance électronique [${prescriptionTitle}] a été signée avec succès et incorporée au dossier de ${activePatientName?.prenom} ${activePatientName?.nom}.`);
    setCurrentPage('medical-record-detail');
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Top Welcome Title */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          🩺 Tableau de bord Praticien — Dr. Karim Benali
        </h2>
        <p className="text-xs text-slate-450 text-slate-400">Cardiologue Consultant • Centre de Référence Hospitalier</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Clinician Case Tracker Column */}
        <div className="lg:col-span-1 professional-glass p-4.5 rounded-2xl text-left flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-200 tracking-wider uppercase mb-1 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Clock size={12} className="text-[#06b6d4]" />
              Assurés sous votre examen ({patients.length})
            </h3>
            <div className="space-y-2">
              {patients.map((pat) => (
                <div
                  key={pat.id}
                  onClick={() => setSelectedPatientId(pat.id)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition flex items-center gap-3 ${
                    selectedPatientId === pat.id 
                      ? 'bg-blue-600/15 border-blue-500/40 text-slate-100' 
                      : 'bg-slate-900/60 border-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <img
                    src={pat.avatarUrl}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-200 truncate">{pat.prenom} {pat.nom}</p>
                    <p className="text-[10px] text-slate-500 truncate">{pat.bloodType} • {pat.dateNaissance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cyan-950/20 border border-cyan-500/10 p-3 rounded-xl mt-4 space-y-1">
            <span className="text-[9px] font-mono text-cyan-400 block tracking-widest uppercase">STATUT CLINIQUE</span>
            <p className="text-[10px] text-slate-350 leading-relaxed">
              Sélectionnez un patient à gauche pour lui prescrire un traitement ou consulter son DME instantanément.
            </p>
          </div>
        </div>

        {/* Prescription Issuer Column */}
        <div className="lg:col-span-3 space-y-6">
          <div className="professional-glass p-5 rounded-2xl relative">
            <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-550 border border-slate-700 rounded px-2 py-0.5 select-none text-slate-500">
              SIGNATURE ÉLECTRONIQUE ACTIVE
            </div>
            
            <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-1.5 border-b border-slate-800 pb-3.5 mb-4">
              <FileText size={15} className="text-cyan-400" />
              Prescripteur Médical Unifié chifaNet —{' '}
              <span className="text-cyan-400 font-bold">
                {activePatientName ? `${activePatientName.prenom} ${activePatientName.nom}` : '(aucun patient sélectionné)'}
              </span>
            </h3>

            {activePatientName ? (
              <form onSubmit={handleCreatePrescription} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-300">Intitulé du Traitement / Ordonnance</label>
                    <input
                      type="text"
                      required
                      value={prescriptionTitle}
                      onChange={(e) => setPrescriptionTitle(e.target.value)}
                      placeholder="E.g. Traitement d'Inhibition Cardiaque"
                      className="w-full bg-slate-950 text-slate-100 rounded-lg p-2.5 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-300">Mémo / Consignes d'administration</label>
                    <input
                      type="text"
                      value={prescriptionDesc}
                      onChange={(e) => setPrescriptionDesc(e.target.value)}
                      placeholder="E.g. À renouveler dans 3 mois si tolérance clinique correcte"
                      className="w-full bg-slate-950 text-slate-100 rounded-lg p-2.5 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[11px] font-semibold text-slate-300">Médicaments et posologies (Un par ligne)</label>
                    <span className="text-[10px] text-slate-500 font-mono">Format: [Nom du médicament] - [Dose] - [Fréquence]</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={medsInput}
                    onChange={(e) => setMedsInput(e.target.value)}
                    placeholder="E.g.&#10;Doliprane 1g - 1 comprimé matin midi soir&#10;Kardegic 75mg - 1 sachet par jour au déjeuner"
                    className="w-full bg-slate-100/5 bg-slate-950 text-slate-100 rounded-xl p-3 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-800/60">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('medical-record-detail')}
                    className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-lg transition shrink-0 cursor-pointer"
                  >
                    Consulter le dossier cliniques d'abord
                  </button>

                  <button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-lg flex items-center gap-1 cursor-pointer transition active:scale-95"
                  >
                    <Plus size={14} />
                    <span>Signer et émettre l'ordonnance</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl space-y-3">
                <AlertCircle size={24} className="text-slate-500 mx-auto" />
                <h4 className="text-slate-300 font-bold text-xs">Aucun patient sélectionné</h4>
                <p className="text-slate-500 text-xs max-w-sm mx-auto">
                  Veuillez sélectionner un assuré dans le panneau latéral pour pouvoir dresser une ordonnance clinique.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
