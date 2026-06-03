/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../StateContext';
import { 
  Users, 
  Heart, 
  Layers, 
  FileText, 
  AlertTriangle, 
  Calendar, 
  TrendingUp, 
  Sparkles, 
  ChevronRight, 
  FlaskConical, 
  ArrowUpRight 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { systemActivityData, consultationBreakdown, patientAgeDistribution } from '../data';

export default function DashboardPage() {
  const { 
    patients, 
    doctors, 
    alerts, 
    appointments, 
    setCurrentPage, 
    setSelectedPatientId 
  } = useAppState();

  const totalPrescriptions = 5; // Static representative stat
  const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981'];

  return (
    <div className="space-y-6 text-left">
      
      {/* Top Banner with AI insights */}
      <div className="professional-glass p-6 rounded-2xl border-t-2 border-t-cyan-400 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full filter blur-2xl" />
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-[10px] font-bold uppercase tracking-wider">
            <Sparkles size={11} className="animate-spin" style={{ animationDuration: '6s' }} />
            <span>Smart Insight chifaNet AI</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Réseau Clinique chifaNet Opérationnel</h2>
          <p className="text-xs text-slate-350 max-w-xl leading-relaxed">
            Les dossiers d'analyses du <strong>Laboratoire Al-Farabi</strong> ont été synchronisés avec succès. 1 nouvelle alerte d'allergie critique a été détectée et isolée automatiquement.
          </p>
        </div>
        <button
          onClick={() => setCurrentPage('analytics')}
          className="bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 font-semibold text-xs px-4 py-2.5 rounded-xl border border-cyan-500/35 transition shrink-0 cursor-pointer self-start md:self-center"
        >
          Analyser les performances →
        </button>
      </div>

      {/* KPI Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl text-left space-y-1">
          <span className="text-[10px] font-mono text-cyan-400 uppercase">PATIENTS TOTALS</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-black text-white">{patients.length}</span>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center">
              +12% <ArrowUpRight size={10} />
            </span>
          </div>
          <div className="text-[10px] text-slate-400">Comptes validés par signature</div>
        </div>

        {/* KPI 2 */}
        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl text-left space-y-1">
          <span className="text-[10px] font-mono text-cyan-400 uppercase">MÉDECINS INSCRITS</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-black text-white">{doctors.length}</span>
            <span className="text-[10px] text-slate-400 font-mono">En activité</span>
          </div>
          <div className="text-[10px] text-slate-400">4 spécialistes accrédités</div>
        </div>

        {/* KPI 3 */}
        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl text-left space-y-1">
          <span className="text-[10px] font-mono text-cyan-400 uppercase">ORDONNANCES SIGNÉES</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-black text-white">{totalPrescriptions}</span>
            <span className="text-[10px] text-[#06b6d4] font-bold">Livrées</span>
          </div>
          <div className="text-[10px] text-slate-400">Émises cryptographiquement</div>
        </div>

        {/* KPI 4 */}
        <div className="professional-glass professional-glass-hover p-4.5 rounded-xl text-left space-y-1">
          <span className="text-[10px] font-mono text-cyan-400 uppercase">ALERTES SYSTÈME</span>
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-black text-rose-500">{alerts.length}</span>
            <span className="text-[10px] text-rose-450 font-bold animate-pulse">CRITIQUE</span>
          </div>
          <div className="text-[10px] text-slate-400">{alerts.filter(a => a.type === 'danger').length} allergies croisées actives</div>
        </div>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart 1: Activity line chart */}
        <div className="lg:col-span-8 professional-glass p-5 rounded-2xl">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
            <div>
              <h3 className="text-sm font-semibold text-white">Activité Globale de chifaNet</h3>
              <p className="text-[11px] text-slate-400">Représentation du trafic des dossiers et prescriptions mensuels</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 p-1 px-2 rounded border border-cyan-500/10">
              HL7/FHIR PROTOCOLE
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={systemActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorConsults" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrescripts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9', fontSize: '11px' }} />
                <Area type="monotone" dataKey="consultations" name="Consultations" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorConsults)" />
                <Area type="monotone" dataKey="prescriptions" name="Ordonnances" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorPrescripts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Polar distribution */}
        <div className="lg:col-span-4 professional-glass p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Consultations par Spécialité</h3>
            <p className="text-[11px] text-slate-500">Volume réparti sur la plateforme</p>
          </div>
          <div className="h-44 flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={consultationBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {consultationBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-slate-800/40 pt-3">
            {consultationBreakdown.map((breakdown, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: breakdown.color }} />
                <span className="text-slate-400 font-sans truncate">{breakdown.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower modules: (List of Appointments details & System Medical Alerts) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Appointments List */}
        <div className="professional-glass p-5 rounded-2xl text-left">
          <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
              <Calendar size={13} className="text-cyan-400" /> Consultations Plannifiées ({appointments.length})
            </h4>
            <span className="text-[10px] text-slate-500">Flux Synchrone</span>
          </div>
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div 
                key={apt.id} 
                onClick={() => {
                  setSelectedPatientId('pat-1');
                  setCurrentPage('medical-record-detail');
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-850 hover:border-slate-700 hover:bg-slate-900 cursor-pointer transition duration-150"
              >
                <div>
                  <h5 className="text-xs font-bold text-slate-200">{apt.patientName}</h5>
                  <p className="text-[10px] text-slate-400 font-sans flex items-center gap-1">
                    <span>{apt.type}</span> • <span className="text-cyan-400">{apt.doctorName}</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-white block">{apt.time}</span>
                  <span className="text-[9px] font-mono text-slate-500">{apt.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time medical alerts center */}
        <div className="professional-glass p-5 rounded-2xl text-left">
          <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
              <AlertTriangle size={13} className="text-yellow-400" /> Alertes Cliniques chifaNet AI ({alerts.length})
            </h4>
            <button 
              onClick={() => setCurrentPage('notifications')}
              className="text-[10px] text-cyan-400 hover:underline"
            >
              Plus d'alertes →
            </button>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-3 rounded-xl border text-xs flex justify-between gap-4 ${
                  alert.type === 'danger' 
                    ? 'bg-rose-950/20 border-rose-500/20 text-rose-200' 
                    : 'bg-amber-950/20 border-amber-500/20 text-amber-200'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    <span className="font-bold text-slate-200 truncate">{alert.patientName}</span>
                  </div>
                  <p className="text-slate-350 text-[11px] leading-relaxed">{alert.message}</p>
                </div>
                <span className="text-[9px] font-mono text-slate-500 text-right shrink-0">{alert.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
