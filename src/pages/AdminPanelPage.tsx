/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../StateContext';
import { ShieldCheck, Search, Users, ShieldAlert, Key } from 'lucide-react';

export default function AdminPanelPage() {
  const { auditLogs, patients, doctors } = useAppState();

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="text-cyan-400" />
            Console d'Administration \& Journal d'Audits
          </h2>
          <p className="text-xs text-slate-400 font-sans">Surveillance de l'intégrité réglementaire chifaNet HDS / RGPD</p>
        </div>
      </div>

      {/* KPI mini-cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl space-y-1 text-left">
          <span className="text-[10px] font-mono text-cyan-400 uppercase block">INTÉGRITÉ BASE</span>
          <span className="text-lg font-bold text-slate-200">100% OK</span>
          <p className="text-[10px] text-slate-400 font-sans">Aucun hash corrompu détecté</p>
        </div>

        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl space-y-1 text-left">
          <span className="text-[10px] font-mono text-cyan-400 uppercase block">CHIFFREMENT TLS</span>
          <span className="text-lg font-bold text-cyan-400 text-glow-cyan">AES-256 GCM</span>
          <p className="text-[10px] text-slate-400 font-sans">Protocole SSL de transit certifié</p>
        </div>

        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl space-y-1 text-left">
          <span className="text-[10px] font-mono text-cyan-400 uppercase block">RÔLES ACTIFS SÉCURISÉS</span>
          <span className="text-lg font-bold text-slate-200">{patients.length + doctors.length + 1} Comptes</span>
          <p className="text-[10px] text-slate-400 font-sans">Tous les praticiens ont signé la charte</p>
        </div>
      </div>

      {/* Audits table */}
      <div className="professional-glass p-5 rounded-2xl">
        <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4 text-xs font-bold text-slate-200">
          <h3 className="uppercase tracking-wider text-xs">REGISTRE DES LOGS D'ACCÈS CLINIQUES (UML AUDITS)</h3>
          <span className="text-[10px] text-slate-500 font-mono">FR-HDS-TRACE v1.2</span>
        </div>

        <div className="overflow-x-auto text-xs font-sans">
          <table className="w-full text-slate-300 min-w-[600px] border-collapse">
            <thead>
              <tr className="border-b border-slate-850 text-slate-5s0 font-semibold text-slate-400 text-left">
                <th className="pb-3 pr-2 font-mono">HOD ID</th>
                <th className="pb-3 pr-2">Action / Type</th>
                <th className="pb-3 pr-2">Praticien / Auteur</th>
                <th className="pb-3 pr-2">Cible / Dossier</th>
                <th className="pb-3 pr-2 font-mono">Heure d'Accès</th>
                <th className="pb-3 pr-2 text-right">Adresse IP / Statut</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id} className="border-b border-slate-900 hover:bg-slate-900/30 transition text-slate-300">
                  <td className="py-3 pr-2 font-mono text-[10.5px] text-slate-500">{log.id.substring(0, 8)}</td>
                  <td className="py-3 pr-2 font-bold text-[#06b6d4]">{log.action}</td>
                  <td className="py-3 pr-2">{log.author}</td>
                  <td className="py-3 pr-2 text-slate-400 font-semibold">{log.target}</td>
                  <td className="py-3 pr-2 font-mono text-[10px] text-slate-500">{log.date}</td>
                  <td className="py-3 pr-2 text-right">
                    <span className="font-mono text-[10.5px] block text-slate-400">{log.ip}</span>
                    <span className="text-[9.5px] text-slate-500 bg-slate-950 font-semibold border border-slate-850 rounded px-1.5 py-0.5 leading-none">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
