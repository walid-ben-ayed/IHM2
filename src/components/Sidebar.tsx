/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { 
  Home, 
  Lock, 
  UserPlus, 
  LayoutDashboard, 
  Users, 
  HeartPulse, 
  FileText, 
  Pill, 
  Activity, 
  Image, 
  FlaskConical, 
  Bell, 
  MessageSquare, 
  Settings, 
  TrendingUp, 
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function Sidebar() {
  const { currentPage, setCurrentPage, currentRole, setSelectedPatientId, isDarkMode } = useAppState();
  
  // State for collapsible sections
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'presentation': false,
    'dashboard': true,
    'dme': true,
    'collaboration': false
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const primaryRolePages: Record<string, string[]> = {
    Docteur: ['doctor-dashboard', 'patients', 'medical-record-detail', 'prescriptions', 'messaging'],
    Patient: ['medical-record-detail', 'prescriptions', 'analyses', 'radiology', 'messaging'],
    CentreAnalyse: ['laboratory', 'analyses', 'radiology', 'messaging'],
    Admin: ['dashboard', 'admin', 'analytics', 'auditLogs']
  };

  const navGroups = [
    {
      id: 'presentation',
      title: 'Présentation',
      icon: Home,
      items: [
        { id: 'landing', label: 'Portail chifaNet', icon: Home },
        { id: 'login', label: 'Connexion', icon: Lock },
        { id: 'register', label: 'Inscription', icon: UserPlus }
      ]
    },
    {
      id: 'dashboard',
      title: 'Tableaux de Bord',
      icon: LayoutDashboard,
      items: [
        { id: 'dashboard', label: 'Statistiques Générales', icon: LayoutDashboard },
        { id: 'doctor-dashboard', label: 'Espace Docteur', icon: HeartPulse, restricted: 'Docteur' },
        { id: 'patients', label: 'Gestion Patients', icon: Users, restricted: 'Docteur' },
        { id: 'laboratory', label: 'Portail Laboratoire', icon: FlaskConical, restricted: 'CentreAnalyse' }
      ]
    },
    {
      id: 'dme',
      title: 'Dossier Médical',
      icon: FileText,
      items: [
        { 
          id: 'medical-record-detail', 
          label: 'Dossier Patient', 
          icon: FileText,
          onClick: () => {
            setSelectedPatientId('pat-1');
            setCurrentPage('medical-record-detail');
          }
        },
        { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
        { id: 'analyses', label: 'Analyses Bio', icon: Activity },
        { id: 'radiology', label: 'Imagerie Médicale', icon: Image }
      ]
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      icon: MessageSquare,
      items: [
        { id: 'messaging', label: 'Messagerie', icon: MessageSquare },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'analytics', label: 'Analytics', icon: TrendingUp },
        { id: 'settings', label: 'Paramètres', icon: Settings }
      ]
    }
  ];

  const isClinicallySuggested = (pageId: string) => {
    return primaryRolePages[currentRole]?.includes(pageId);
  };

  const bgClass = isDarkMode ? 'bg-[#0f172a]' : 'bg-white';
  const borderClass = isDarkMode ? 'border-white/5' : 'border-gray-200';
  const textClass = isDarkMode ? 'text-slate-300' : 'text-gray-700';
  const textMutedClass = isDarkMode ? 'text-slate-500' : 'text-gray-500';
  const hoverBgClass = isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-100';
  const activeBgClass = isDarkMode ? 'bg-white/10' : 'bg-blue-50';
  const activeTextClass = isDarkMode ? 'text-white' : 'text-blue-600';
  const sectionBgClass = isDarkMode ? 'bg-white/5' : 'bg-gray-50';

  return (
    <aside className={`w-64 ${bgClass} border-r ${borderClass} flex flex-col h-[calc(100vh-4rem)] ${textClass} font-sans shrink-0 hidden lg:flex select-none transition-colors duration-300`}>
      {/* Role Badge */}
      <div className={`p-4 mx-3 my-3 rounded-xl ${sectionBgClass} border ${borderClass} text-left relative overflow-hidden`}>
        <div className={`absolute top-0 right-0 w-12 h-12 ${isDarkMode ? 'bg-cyan-500/10' : 'bg-blue-500/10'} rounded-full filter blur-xl`} />
        <span className={`text-[9px] font-mono tracking-widest ${isDarkMode ? 'text-cyan-400' : 'text-blue-600'} uppercase block leading-none mb-1`}>
          RÔLE SESSION ACTIVE
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} tracking-tight`}>{currentRole}</span>
          <span className={`h-1.5 w-1.5 rounded-full ${isDarkMode ? 'bg-cyan-400' : 'bg-blue-500'} animate-pulse`} />
        </div>
        <p className={`text-[10px] ${textMutedClass} font-sans mt-1`}>
          {currentRole === 'Docteur' && 'Accès signé aux DME'}
          {currentRole === 'Patient' && 'Consultation chifaNet'}
          {currentRole === 'CentreAnalyse' && 'Enregistrement bilans'}
          {currentRole === 'Admin' && 'Supervision & audits'}
        </p>
      </div>

      {/* Navigation Groups with Collapsible Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 text-xs">
        {navGroups.map((group) => {
          const isExpanded = expandedSections[group.id];
          const SectionIcon = group.icon;

          return (
            <div key={group.id} className="space-y-1">
              {/* Section Header - Collapsible */}
              <button
                onClick={() => toggleSection(group.id)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg ${hoverBgClass} transition-all duration-200 cursor-pointer group`}
              >
                <div className="flex items-center gap-2">
                  <SectionIcon size={14} className={`${textMutedClass} group-hover:${isDarkMode ? 'text-cyan-400' : 'text-blue-500'} transition-colors`} />
                  <h4 className={`text-[11px] font-semibold ${textMutedClass} uppercase tracking-wider group-hover:${isDarkMode ? 'text-slate-300' : 'text-gray-700'} transition-colors`}>
                    {group.title}
                  </h4>
                </div>
                {isExpanded ? (
                  <ChevronDown size={14} className={textMutedClass} />
                ) : (
                  <ChevronRight size={14} className={textMutedClass} />
                )}
              </button>

              {/* Section Items - Collapsible Content */}
              {isExpanded && (
                <div className="space-y-0.5 pl-2 animate-[fadeIn_0.2s_ease-out]">
                  {group.items.map((item) => {
                    const isActive = currentPage === item.id;
                    const isSuggested = isClinicallySuggested(item.id);
                    const ItemIcon = item.icon;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          if (item.onClick) {
                            item.onClick();
                          } else {
                            setCurrentPage(item.id);
                          }
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-all duration-200 group cursor-pointer ${
                          isActive 
                            ? `${activeBgClass} ${activeTextClass} font-medium shadow-sm border-l-2 ${isDarkMode ? 'border-cyan-400' : 'border-blue-500'}` 
                            : `${textMutedClass} ${hoverBgClass} hover:${isDarkMode ? 'text-slate-200' : 'text-gray-900'}`
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ItemIcon 
                            size={15} 
                            className={`shrink-0 ${
                              isActive 
                                ? `${isDarkMode ? 'text-cyan-400' : 'text-blue-600'}` 
                                : `${textMutedClass} group-hover:${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`
                            }`} 
                          />
                          <span className="truncate text-[11px]">{item.label}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          {isSuggested && !isActive && (
                            <span 
                              title="Recommandé pour votre rôle" 
                              className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                                isDarkMode 
                                  ? 'bg-cyan-950/40 border border-cyan-500/20 text-cyan-400'
                                  : 'bg-blue-50 border border-blue-200 text-blue-600'
                              }`}
                            >
                              ★
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={`p-3 ${isDarkMode ? 'bg-[#0a0f1d]' : 'bg-gray-50'} border-t ${borderClass} text-center flex flex-col items-center gap-1`}>
        <div className={`flex items-center gap-1.5 text-[10px] ${textMutedClass}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>chifaNet TLS v1.3</span>
        </div>
        <span className={`text-[8.5px] font-mono ${isDarkMode ? 'text-slate-600' : 'text-gray-400'}`}>CLIENT ID #E89-CN</span>
      </div>
    </aside>
  );
}
