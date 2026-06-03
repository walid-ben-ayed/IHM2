/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../StateContext';
import { Bell, AlertTriangle, CheckCircle, Info, ShieldAlert } from 'lucide-react';

export default function NotificationsPage() {
  const { alerts, auditLogs } = useAppState();

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'danger': return <AlertTriangle className="text-red-405 text-red-400 shrink-0 mt-0.5 animate-bounce" size={16} />;
      case 'warning': return <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />;
      default: return <Info className="text-[#06b6d4] shrink-0 mt-0.5" size={16} />;
    }
  };

  const getAlertBgClass = (type: string) => {
    switch (type) {
      case 'danger': return 'bg-rose-955/20 border-red-500/20 text-rose-100';
      case 'warning': return 'bg-amber-955/15 border-yellow-500/15 text-amber-100';
      default: return 'bg-blue-955/10 border-blue-500/10 text-slate-100';
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Centre de Notifications Cliniques</h2>
          <p className="text-xs text-slate-400">Suivi d'activité médicale critiques et diagnostic chifaNet AI</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts list Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-1">Alertes cliniques prioritaires ({alerts.length})</h3>
          
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-4 rounded-xl border flex gap-3 text-xs ${getAlertBgClass(alert.type)}`}
              >
                {getAlertIcon(alert.type)}
                <div className="space-y-1 text-left min-w-0 flex-1">
                  <div className="flex justify-between font-bold text-slate-200">
                    <span className="truncate">{alert.patientName}</span>
                    <span className="text-[9px] font-mono text-slate-500">{alert.date}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-[11px] font-sans">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security / Health status sidebar column */}
        <div className="space-y-4">
          <div className="bg-gradient-to-b from-[#0b1329] to-slate-900 border border-slate-800 p-5 rounded-2xl text-xs text-slate-355 text-slate-300 space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <ShieldAlert size={14} className="text-[#06b6d4]" />
              Rapport de conformité
            </h3>
            
            <div className="space-y-3 font-sans">
              <div className="flex items-center gap-2 border-b border-slate-850 pb-2">
                <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                <div>
                  <p className="text-white font-semibold text-[11px]">Certificat SSL/TLS Actif</p>
                  <p className="text-[10px] text-slate-500">Chiffrement AES 256 de bout en bout</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                <div>
                  <p className="text-white font-semibold text-[11px]">MFA Clinique validé</p>
                  <p className="text-[10px] text-slate-500">Double authentification certifiée HDS</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
