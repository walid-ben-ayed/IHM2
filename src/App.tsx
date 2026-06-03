/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StateProvider, useAppState } from './StateContext';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AIAssistant from './components/AIAssistant';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import PatientManagementPage from './pages/PatientManagementPage';
import DoctorDashboardPage from './pages/DoctorDashboardPage';
import MedicalRecordDetailPage from './pages/MedicalRecordDetailPage';
import PrescriptionPage from './pages/PrescriptionPage';
import LaboratoryPage from './pages/LaboratoryPage';
import AnalysesPage from './pages/AnalysesPage';
import RadiologyPage from './pages/RadiologyPage';
import NotificationsPage from './pages/NotificationsPage';
import MessagingPage from './pages/MessagingPage';
import SettingsPage from './pages/SettingsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AdminPanelPage from './pages/AdminPanelPage';

function AppContent() {
  const { currentPage, currentRole, setSelectedPatientId, setCurrentPage, isDarkMode } = useAppState();

  // Helper page renderer
  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'patients':
        return <PatientManagementPage />;
      case 'doctor-dashboard':
        return <DoctorDashboardPage />;
      case 'medical-record-detail':
        return <MedicalRecordDetailPage />;
      case 'prescriptions':
        return <PrescriptionPage />;
      case 'laboratory':
        return <LaboratoryPage />;
      case 'analyses':
        return <AnalysesPage />;
      case 'radiology':
        return <RadiologyPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'messaging':
        return <MessagingPage />;
      case 'settings':
        return <SettingsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'admin':
        return <AdminPanelPage />;
      default:
        return <DashboardPage />;
    }
  };

  // Outer screens (Unauthenticated or Presentation layouts)
  const isOuterPage = ['landing', 'login', 'register'].includes(currentPage);

  if (isOuterPage) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen bg-[#030712]"
        >
          {currentPage === 'landing' && <LandingPage />}
          {currentPage === 'login' && <LoginPage />}
          {currentPage === 'register' && <RegisterPage />}
        </motion.div>
      </AnimatePresence>
    );
  }

  // Inner backoffice workspace template
  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#050814] text-slate-100' : 'bg-gray-50 text-gray-900'} flex flex-col font-sans select-none overflow-x-hidden antialiased transition-colors duration-300`}>
      {/* Dynamic Header */}
      <Navbar />

      {/* Primary console body */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Dynamic Sidebar */}
        <Sidebar />

        {/* Dynamic Main Workspace with motion container */}
        <main className={`flex-1 overflow-y-auto px-4 py-6 md:p-8 space-y-8 relative max-w-7xl mx-auto w-full ${isDarkMode ? '' : 'bg-white'}`}>
          {/* Diagnostic Active context tag */}
          <div className={`flex border-b ${isDarkMode ? 'border-white/5' : 'border-gray-200'} pb-2.5 mb-1.5 justify-between items-center ${isDarkMode ? 'text-slate-500' : 'text-gray-500'} text-[10px] font-mono leading-none`}>
            <span className="uppercase">chifaNet Clinical Cloud Console</span>
            <span className="uppercase">SESSION ACCESS ACCREDITED</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-6"
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>

          {/* Quick AI clinical assistant dock widget at the bottom right of doctor/lab views */}
          {['dashboard', 'doctor-dashboard', 'laboratory'].includes(currentPage) && (
            <div className="mt-12 pointer-events-auto">
              <div className="border-t border-slate-900 pt-6 mb-4">
                <h4 className="text-xs font-bold font-mono tracking-widest text-[#06b6d4] uppercase text-left mb-2.5">
                  ✦ Assistant Clinique de Télé-expertise chifaNet AI
                </h4>
              </div>
              <AIAssistant />
            </div>
          )}
        </main>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <StateProvider>
      <AppContent />
    </StateProvider>
  );
}
