/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { FlaskConical, Search, CheckCircle, PlusCircle, AlertCircle, FileText } from 'lucide-react';

export default function LaboratoryPage() {
  const { patients, dossiers, ajouterAnalyse, setSelectedPatientId, setCurrentPage } = useAppState();
  
  const [labSearch, setLabSearch] = useState('');
  const [labSelectedPatientId, setLabSelectedPatientId] = useState<string>('pat-1');
  
  // Adding Test findings
  const [testType, setTestType] = useState('Bilan Rénal complet');
  const [testResult, setTestResult] = useState('Urée: 0.32 g/L, Créatinine: 9.1 mg/L');
  const [testStatut, setTestStatut] = useState<'Normal' | 'Anormal'>('Normal');
  const [testRef, setTestRef] = useState('Urée < 0.50 g/L, Créatinine 5.0 - 12.0 mg/L');

  const filteredPatients = patients.filter(p => 
    `${p.prenom} ${p.nom}`.toLowerCase().includes(labSearch.toLowerCase()) ||
    p.email.toLowerCase().includes(labSearch.toLowerCase())
  );

  const activePat = patients.find(p => p.id === labSelectedPatientId);

  const handleAddLabResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePat) return;

    ajouterAnalyse(activePat.dossierMedicalId, {
      type: testType,
      resultat: testResult,
      date: new Date().toISOString().split('T')[0],
      valeurNormale: testRef,
      statut: testStatut,
      laboratoire: 'Laboratoire Diagnostic Al-Farabi'
    });

    setTestResult('');
    setTestRef('');
    alert(`L'analyse clinique a été rédigée avec succès, signée électroniquement, puis synchronisée avec le DME chifaNet de ${activePat.prenom} ${activePat.nom}.`);
    
    // Redirect to patient detail to see it!
    setSelectedPatientId(activePat.id);
    setCurrentPage('medical-record-detail');
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <FlaskConical className="text-cyan-400" />
            Portail Analyste \& Laboratoire — Lab Farabi
          </h2>
          <p className="text-xs text-slate-400">Ressort d'analyse agréé N° AGR-LAB-9922 • Liaison inter-hospitalière</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Patient Selection list inside lab */}
        <div className="lg:col-span-5 professional-glass p-4.5 rounded-2xl text-left space-y-4">
          <div className="space-y-1">
            <h4 className="text-[10.5px] font-mono text-slate-400 uppercase tracking-widest leading-none block mb-1">Rechercher et Accréditer patient</h4>
            <div className="relative">
              <input
                type="text"
                value={labSearch}
                onChange={(e) => setLabSearch(e.target.value)}
                placeholder="Nom ou email de l'assuré..."
                className="w-full bg-slate-950 text-slate-100 rounded-lg p-2 pl-3 text-xs border border-slate-800"
              />
            </div>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {filteredPatients.map(pat => {
              const isSelected = pat.id === labSelectedPatientId;
              return (
                <div
                  key={pat.id}
                  onClick={() => setLabSelectedPatientId(pat.id)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition flex justify-between items-center ${
                    isSelected 
                      ? 'bg-blue-600/15 border-blue-500/40 text-slate-100' 
                      : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-bold text-slate-200 truncate">{pat.prenom} {pat.nom}</p>
                    <p className="text-[9.5px] text-slate-500 font-mono truncate">{pat.qrCode}</p>
                  </div>
                  {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-cyan-405 bg-cyan-400" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Append medical analysis results */}
        <div className="lg:col-span-7 professional-glass p-6 rounded-2xl">
          <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3 mb-4 flex items-center gap-1.5">
            <FileText size={15} className="text-cyan-400" />
            Transmettre des Résultats Biologiques sous DME :{' '}
            <span className="text-cyan-400 font-bold">
              {activePat ? `${activePat.prenom} ${activePat.nom}` : '(sélectionnez un patient)'}
            </span>
          </h3>

          {activePat ? (
            <form onSubmit={handleAddLabResult} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-350 text-slate-300">Intitulé du Bilan / Analyse</label>
                  <input
                    type="text"
                    required
                    value={testType}
                    onChange={(e) => setTestType(e.target.value)}
                    placeholder="E.g. Hémogramme Numération NFS"
                    className="w-full bg-slate-950 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-350 text-slate-300">Valeurs de Référence biologique</label>
                  <input
                    type="text"
                    required
                    value={testRef}
                    onChange={(e) => setTestRef(e.target.value)}
                    placeholder="E.g. Glycémie 0.70 - 1.10 g/L"
                    className="w-full bg-slate-950 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-350 text-slate-300">Observations / Valeurs Brutes des analyses</label>
                  <input
                    type="text"
                    required
                    value={testResult}
                    onChange={(e) => setTestResult(e.target.value)}
                    placeholder="E.g. Glycémie mesurée à 0.88 g/L (Normal)"
                    className="w-full bg-slate-950 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-cyan-400">Diagnostic d'Alerte biologique</label>
                  <select
                    value={testStatut}
                    onChange={(e) => setTestStatut(e.target.value as any)}
                    className="w-full bg-slate-950 text-slate-200 rounded-lg p-1.5 focus:outline-none border border-slate-850"
                  >
                    <option value="Normal">🟢 Statut Clinique Normal</option>
                    <option value="Anormal">🟡 Statut Clinique Anormal (Alerte émise)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg active:scale-95 transition cursor-pointer"
                >
                  Signer et synchroniser au DME
                </button>
              </div>
            </form>
          ) : (
            <p className="p-8 text-center text-slate-500">Sélectionnez d'abord un patient assurée dans la liste à gauche.</p>
          )}
        </div>

      </div>

    </div>
  );
}
