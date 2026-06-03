/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Activity, Search, AlertCircle, Sparkles, Filter } from 'lucide-react';

export default function AnalysesPage() {
  const { patients, dossiers, selectedPatientId } = useAppState();
  const [testSearch, setTestSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Normal' | 'Anormal'>('ALL');

  const patient = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : patients[0];

  const dm = patient ? dossiers[patient.dossierMedicalId] : null;

  const allAnalyses = dm ? dm.analyses : [];
  
  const filteredAnalyses = allAnalyses.filter(ana => {
    const matchesSearch = ana.type.toLowerCase().includes(testSearch.toLowerCase()) || 
      ana.resultat.toLowerCase().includes(testSearch.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || ana.statut === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Analyses Biologiques & Résultats</h2>
          <p className="text-xs text-slate-400">Interfaçage HL7 automatisé des laboratoires agrées chifaNet</p>
        </div>
        <span className="text-[10px] bg-red-950/30 text-rose-450 border border-red-500/10 rounded p-1 px-3">
          SÉCURISÉ HDS
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main List */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <Search size={14} />
              </div>
              <input
                type="text"
                value={testSearch}
                onChange={(e) => setTestSearch(e.target.value)}
                placeholder="Rechercher par type d'examen (ex: HbA1c)..."
                className="w-full bg-slate-950/80 text-slate-100 placeholder:text-slate-650 rounded-xl pl-10 pr-4 py-2.5 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div className="flex items-center gap-2 bg-slate-950/50 p-2 rounded-xl border border-slate-850">
              <Filter size={13} className="text-slate-500 shrink-0" />
              <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Filtre:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="flex-1 bg-slate-900 text-slate-200 text-xs focus:outline-none"
              >
                <option value="ALL">Tous les statuts</option>
                <option value="Normal">🟢 Normal</option>
                <option value="Anormal">🟡 Alerte / Anormal</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filteredAnalyses.length === 0 ? (
              <p className="p-8 text-center text-slate-550 text-xs text-slate-400 border border-slate-850 rounded-2xl">
                Aucune analyse ne correspond à vos filtres actifs.
              </p>
            ) : (
              filteredAnalyses.map((ana) => (
                <div key={ana.id} className="p-4 rounded-xl bg-[#0b1329]/50 border border-slate-800 text-xs flex justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-200 text-sm flex items-center gap-1.5">
                      <Activity size={14} className="text-cyan-400" />
                      {ana.type}
                    </h4>
                    <p className="text-[10px] text-slate-500">{ana.date} • Laboratoire : {ana.laboratoire || 'chifaNet Farabi'}</p>
                    
                    <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-900 mt-2 font-mono">
                      <span className="text-[9px] text-slate-500 block uppercase mb-0.5">Valeur brute</span>
                      <span className="text-white font-semibold text-xs">{ana.resultat}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex flex-col justify-between">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                      ana.statut === 'Anormal' 
                        ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20' 
                        : 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {ana.statut || 'Normal'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">Norme: {ana.valeurNormale || 'N/A'}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gradient-to-br from-blue-955/40 from-blue-900/40 to-cyan-950/40 border border-blue-500/10 p-5 rounded-2xl space-y-3.5 text-xs">
            <div className="flex items-center gap-1.5 text-cyan-400 font-bold uppercase tracking-wider font-mono text-[10px]">
              <Sparkles size={13} className="animate-pulse" />
              <span>Bio-Analyse Synthétique</span>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              Le dossier biologique de <strong>{patient?.prenom} {patient?.nom}</strong> fait l'objet d'un suivi automatisé :
            </p>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Total Examens</span>
                <span className="text-white font-bold">{allAnalyses.length} bilans</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Alertes Critiques</span>
                <span className="text-amber-400 font-bold">{allAnalyses.filter(a => a.statut === 'Anormal').length}</span>
              </div>
            </div>

            <p className="text-[10.5px] text-slate-400 italic">
              "Note chifaNet AI : Les constantes lipidiques montrent de légères fluctuations mais témoignent d'un contrôle globalement supérieur grâce au suivi rigoureux."
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
