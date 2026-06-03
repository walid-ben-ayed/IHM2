/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Search, Bell, Shield, User, LogOut, Settings as SettingsIcon, AlertCircle, Sun, Moon } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const { 
    currentRole, 
    setCurrentRole, 
    currentPage, 
    setCurrentPage, 
    patients, 
    setSelectedPatientId, 
    alerts,
    isDarkMode,
    setIsDarkMode,
    currentUser,
    doctors
  } = useAppState();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  const filteredPatients = patients.filter(p => 
    `${p.prenom} ${p.nom}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePatientSelect = (id: string) => {
    setSelectedPatientId(id);
    setCurrentPage('medical-record-detail');
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const getRoleLabel = (role: string) => {
    if (!currentUser) {
      switch (role) {
        case 'Docteur': return 'Docteur';
        case 'Patient': return 'Patient';
        case 'CentreAnalyse': return 'Centre d\'Analyse';
        case 'Admin': return 'Admin Système';
        default: return role;
      }
    }

    // Get doctor specialty if user is a doctor
    let specialty = '';
    if (role === 'Docteur' && currentUser.doctorId) {
      const doctor = doctors.find(d => d.id === currentUser.doctorId);
      if (doctor) {
        specialty = ` (${doctor.specialite})`;
      }
    }

    switch (role) {
      case 'Docteur': 
        return `Dr. ${currentUser.prenom} ${currentUser.nom}${specialty}`;
      case 'Patient': 
        return `${currentUser.prenom} ${currentUser.nom} (Patient)`;
      case 'CentreAnalyse': 
        return `${currentUser.prenom || 'Centre'} ${currentUser.nom || 'Analyse'} (Biolab)`;
      case 'Admin': 
        return `${currentUser.prenom} ${currentUser.nom} (Admin)`;
      default: 
        return `${currentUser.prenom} ${currentUser.nom}`;
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Docteur': return '🩺';
      case 'Patient': return '👤';
      case 'CentreAnalyse': return '🔬';
      case 'Admin': return '🛡️';
      default: return '👤';
    }
  };

  const bgClass = isDarkMode ? 'professional-glass' : 'bg-white';
  const borderClass = isDarkMode ? 'border-white/5' : 'border-gray-200';
  const textClass = isDarkMode ? 'text-slate-300' : 'text-gray-700';

  return (
    <header className={`sticky top-0 z-40 w-full ${bgClass} border-b ${borderClass} px-4 h-16 flex items-center justify-between transition-colors duration-300`}>
      {/* Brand Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('landing')}>
        <Logo />
      </div>

      {/* Global Clinical Search Bar (with instantaneous predictive autocomplete) */}
      <div className="relative flex-1 max-w-md mx-6 hidden md:block">
        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
          <Search size={14} className="text-cyan-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSearchResults(e.target.value.length > 0);
          }}
          onFocus={() => {
            if (searchQuery.length > 0) setShowSearchResults(true);
          }}
          placeholder="Rechercher instantanément un dossier patient (ex: Farid, Amine)..."
          className="w-full bg-slate-950/40 text-slate-150 placeholder:text-slate-500 rounded-full pl-10 pr-4 py-1.5 text-xs border border-white/5 focus:outline-none focus:border-cyan-500/80 transition duration-150"
        />

        {showSearchResults && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setShowSearchResults(false)} 
            />
            <div className="absolute top-11 left-0 right-0 z-50 bg-[#0f172a] border border-blue-500/15 rounded-xl shadow-2xl p-2 max-h-80 overflow-y-auto">
              <span className="text-[10px] font-mono tracking-wider text-cyan-400 uppercase p-2 block">
                Résultats DME chifaNet Correspondants ({filteredPatients.length})
              </span>
              {filteredPatients.length === 0 ? (
                <div className="p-3 text-xs text-slate-500 text-center">Aucun patient trouvé.</div>
              ) : (
                filteredPatients.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handlePatientSelect(p.id)}
                    className="flex items-center gap-3 p-2 hover:bg-slate-800/80 rounded-lg cursor-pointer transition duration-150"
                  >
                    <img 
                      src={p.avatarUrl} 
                      alt="" 
                      className="w-8 h-8 rounded-full border border-blue-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-xs font-semibold text-slate-200 truncate">{p.prenom} {p.nom}</p>
                      <p className="text-[10px] text-slate-500 truncate">Né(e) le {p.dateNaissance} • Sang: {p.bloodType}</p>
                    </div>
                    <span className="text-[9px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-500/20 rounded px-1.5 py-0.5 shrink-0 uppercase">
                      consulter
                    </span>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 text-slate-450 hover:bg-slate-800 rounded-lg border border-slate-800 hover:text-white transition cursor-pointer"
          title={isDarkMode ? 'Mode clair' : 'Mode sombre'}
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Dynamic RBAC Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/5 text-cyan-200 text-[11px] font-semibold px-3 py-1.5 rounded-full cursor-pointer transition duration-150"
          >
            <Shield size={12} className="text-cyan-400" />
            <span className="max-w-[150px] truncate">{getRoleLabel(currentRole)}</span>
            <span className="text-[10px]">{showRoleDropdown ? '▲' : '▼'}</span>
          </button>

          {showRoleDropdown && (
            <>
              <div className="fixed inset-0 z-45" onClick={() => setShowRoleDropdown(false)} />
              <div className="absolute right-0 top-10 mt-1 z-50 w-56 bg-[#0f172a] border border-blue-500/15 rounded-xl shadow-2xl p-2">
                <div className="py-1 px-3 border-b border-slate-800 mb-1">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">Simulateur RBAC</span>
                  <p className="text-[11px] text-slate-400 font-sans">Sélectionnez le rôle clinique pour tester l'interface :</p>
                </div>
                {(['Docteur', 'Patient', 'CentreAnalyse'] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setCurrentRole(role);
                      setShowRoleDropdown(false);
                      // Auto-redirect to appropriate landing page
                      if (role === 'Patient') {
                        setSelectedPatientId('pat-1'); // ফরিদ
                        setCurrentPage('medical-record-detail');
                      } else if (role === 'CentreAnalyse') {
                        setCurrentPage('laboratory');
                      } else {
                        setCurrentPage('doctor-dashboard');
                      }
                    }}
                    className={`w-full flex items-center justify-between text-left px-3 py-2 text-xs rounded-lg cursor-pointer transition-all ${
                      currentRole === role
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{getRoleIcon(role)} {role}</span>
                    {currentRole === role && <span className="text-[10px]">🟢 Actif</span>}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Alerts / Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
            className="p-2 text-slate-450 hover:bg-slate-800 rounded-lg border border-slate-800 hover:text-white transition cursor-pointer relative"
          >
            <Bell size={16} />
            {alerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            )}
          </button>

          {showNotificationDropdown && (
            <>
              <div className="fixed inset-0 z-45" onClick={() => setShowNotificationDropdown(false)} />
              <div className="absolute right-0 top-10 mt-1 z-50 w-72 bg-[#0f172a] border border-red-500/20 rounded-xl shadow-2xl p-2.5">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 mb-1.5 px-1">
                  <span className="text-[11px] font-bold text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} /> Alertes Médicales Actives ({alerts.length})
                  </span>
                  <button 
                    onClick={() => {
                      setCurrentPage('notifications');
                      setShowNotificationDropdown(false);
                    }}
                    className="text-[10px] text-slate-400 hover:text-white underline"
                  >
                    Voir tout
                  </button>
                </div>
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`text-[11px] p-2 rounded-lg border text-left ${
                        alert.type === 'danger' 
                          ? 'border-red-500/20 bg-red-950/20 text-red-200' 
                          : 'border-yellow-500/20 bg-yellow-950/10 text-yellow-200'
                      }`}
                    >
                      <div className="flex justify-between font-bold mb-0.5">
                        <span className="font-sans text-slate-200 truncate">{alert.patientName}</span>
                        <span className="text-[9px] font-mono text-slate-500">{alert.date}</span>
                      </div>
                      <p className="leading-tight text-[10.5px] text-slate-300">{alert.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Account Capsule with Logout */}
        <div className="flex items-center gap-2 pl-1.5 border-l border-slate-800">
          <div 
            onClick={() => setCurrentPage('settings')}
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
          >
            <img
              src={
                currentRole === 'Docteur' && currentUser?.doctorId
                  ? doctors.find(d => d.id === currentUser.doctorId)?.avatarUrl || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop'
                  : currentRole === 'Patient' && currentUser?.patientId
                  ? patients.find(p => p.id === currentUser.patientId)?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
                  : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
              }
              alt=""
              className="w-7 h-7 rounded-lg border border-blue-500/20 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-200">
                {currentUser ? (currentRole === 'Docteur' ? `Dr. ${currentUser.nom}` : `${currentUser.prenom} ${currentUser.nom}`) : 'Utilisateur'}
              </span>
              <span className="text-[9px] font-mono text-slate-400 capitalize">{currentRole}</span>
            </div>
          </div>
          
          {/* Logout Button */}
          <button
            onClick={() => setCurrentPage('login')}
            className="p-2 text-slate-450 hover:bg-red-950/30 hover:text-red-400 rounded-lg border border-slate-800 hover:border-red-500/30 transition cursor-pointer"
            title="Déconnexion"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
