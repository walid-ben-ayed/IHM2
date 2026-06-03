/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Pill, Search, Calendar, CheckSquare, Printer, Award, ShieldAlert } from 'lucide-react';

export default function PrescriptionPage() {
  const { patients, dossiers, selectedPatientId } = useAppState();
  const [rxSearch, setRxSearch] = useState('');

  const patient = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : patients[0];

  const dm = patient ? dossiers[patient.dossierMedicalId] : null;

  const allOrds = dm ? dm.ordonnances : [];
  const filteredOrds = allOrds.filter(ord => 
    ord.title.toLowerCase().includes(rxSearch.toLowerCase()) || 
    ord.medications.some(med => med.toLowerCase().includes(rxSearch.toLowerCase()))
  );

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Prescriptions & Médicaments</h2>
          <p className="text-xs text-slate-400">Gestion et signature d'ordonnances chiffrées chifaNet</p>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 p-1 px-3 border border-cyan-500/20 rounded">
          RÉSEAU PHARMACEUTIQUE ACTIF
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Prescription List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search size={14} />
            </div>
            <input
              type="text"
              value={rxSearch}
              onChange={(e) => setRxSearch(e.target.value)}
              placeholder="Rechercher un médicament (e.g. Amlodipine)..."
              className="w-full bg-slate-950/80 text-slate-100 placeholder:text-slate-650 rounded-xl pl-10 pr-4 py-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="space-y-4">
            {filteredOrds.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/10 border border-slate-850 rounded-2xl">
                <Pill size={16} className="text-slate-600 mx-auto mb-2" />
                <p className="text-slate-500 text-xs">Aucune ordonnance correspondante trouvée.</p>
              </div>
            ) : (
              filteredOrds.map((ord) => (
                <div key={ord.id} className="p-5 rounded-xl bg-[#0b1329]/50 border border-slate-800 space-y-4">
                  <div className="flex justify-between items-start border-b border-slate-850 pb-2.5">
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-slate-100 text-sm flex items-center gap-1.5">
                        <Pill size={14} className="text-cyan-400" />
                        {ord.title}
                      </h4>
                      <p className="text-[10px] text-slate-500">Signataire : <span className="text-slate-350 font-semibold">{ord.doctorName || 'Praticien chifaNet'}</span></p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-500 block">{ord.date}</span>
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-500/20 rounded px-1 flex items-center gap-0.5 mt-0.5 font-bold uppercase">
                        <Award size={10} /> Signature certifiée
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 italic">Consigne clinique : {ord.description}</p>

                  <div className="space-y-2 bg-slate-950/70 p-3.5 rounded-xl border border-slate-900">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">DÉTAIL COMPATIBILITÉ DOSES</span>
                    {ord.medications.map((med, i) => (
                      <div key={i} className="flex justify-between items-center text-xs pb-1.5 border-b border-slate-900 last:border-0 last:pb-0">
                        <span className="text-slate-300 font-medium">{med}</span>
                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                          <CheckSquare size={12} className="text-[#06b6d4]" />
                          Vérifié
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-850 flex justify-between">
                    <button 
                      onClick={() => alert(`Impression de l'ordonnance en cours...`)}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <Printer size={12} />
                      Imprimer
                    </button>
                    <span className="text-[9px] font-mono text-slate-500">ID ORDO: #{ord.id.substring(0, 8)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar Info Card */}
        <div className="space-y-4">
          <div className="bg-gradient-to-b from-blue-950/40 to-slate-900/40 border border-blue-500/10 p-5 rounded-2xl space-y-4 text-xs text-slate-300">
            <h3 className="font-bold text-white text-sm flex items-center gap-1 border-b border-slate-800 pb-2">
              <ShieldAlert size={14} className="text-cyan-400" />
              Règles d'Accréditation
            </h3>
            <p className="leading-relaxed text-slate-400">
              Conformément à la réglementation sur la pharmacie à distance et le DME chifaNet :
            </p>
            <ul className="space-y-2 text-slate-350 list-disc list-inside">
              <li>Chaque ordonnance doit être indexée avec le Code de Licence du Praticien (accrédité).</li>
              <li>Les alertes d'interactions croisées vérifient en continu votre dossier d'analyses biologiques et allergies signalées.</li>
              <li>Toute substitution en pharmacie agréée émet un log de traçabilité instantané vers la console d'audit clinique.</li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
}
