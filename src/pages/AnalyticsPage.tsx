/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../StateContext';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area 
} from 'recharts';
import { TrendingUp, Award, Layers, Search, Sparkles } from 'lucide-react';
import { patientAgeDistribution, systemActivityData, consultationBreakdown } from '../data';

export default function AnalyticsPage() {
  const COLORS = ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981'];

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Espace Analytics & Télémétrie chifaNet</h2>
          <p className="text-xs text-slate-400">Analyse statistique globale de l'utilisation du réseau et des dossiers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Analytics graph */}
        <div className="lg:col-span-8 bg-[#0b1329]/40 border border-slate-850 p-6 rounded-2xl">
          <div className="flex justify-between items-center pb-4 border-b border-slate-850 mb-6">
            <div>
              <h3 className="text-sm font-bold text-white">Activité Clinique Trimestrielle</h3>
              <p className="text-[11px] text-slate-500">Flux d'ordonnances émises et de bilans de laboratoires stockés</p>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={systemActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '11px', borderRadius: '8px' }} />
                <Bar dataKey="consultations" name="Consultations" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="prescriptions" name="Ordonnances Certifiées" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="labResults" name="Résultats d'Analyses" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar mini analytics widgets */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#0b1329]/40 border border-slate-850 p-5 rounded-2xl">
            <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest border-b border-slate-800 pb-2">Démographie des assurés</h3>
            
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={patientAgeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="patients"
                    nameKey="name"
                  >
                    {patientAgeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '11px', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] pt-3 border-t border-slate-850 mt-1">
              {patientAgeDistribution.map((dist, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="text-slate-400 font-sans">{dist.name} ans ({dist.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
