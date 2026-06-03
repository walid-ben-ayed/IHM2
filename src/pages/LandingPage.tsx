/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppState } from '../StateContext';
import { Shield, Sparkles, HeartPulse, Activity, Key, CheckCircle, RefreshCw, Users, FileText } from 'lucide-react';
import Logo from '../components/Logo';

export default function LandingPage() {
  const { setCurrentPage } = useAppState();

  const features = [
    {
      title: "Chiffrement AES-256 Bout-en-Bout",
      desc: "Toutes les ordonnances et clichés IRM sont stockés de manière chiffrée. Seuls les praticiens accrédités ayant les clés d'accès peuvent les déverrouiller.",
      icon: Shield
    },
    {
      title: "Identité QR Code Chifa",
      desc: "Chaque patient possède son identifiant QR physique ou mobile unique chifaNet, permettant aux urgentistes d'accéder au dossier vital en moins de 3 secondes.",
      icon: Key
    },
    {
      title: "Intégration Labo en Temps Réel",
      desc: "Les résultats d'analyses sanguines sont directement acheminés du dispositif d'analyse vers le DME du patient sans intermédiaire papier.",
      icon: RefreshCw
    }
  ];

  return (
    <div className="professional-gradient-bg min-h-screen text-slate-100 font-sans relative overflow-hidden flex flex-col justify-between">
      {/* Abstract Medical Wave background glowing vectors */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-blue-900/15 via-cyan-950/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-400/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/5 right-1/10 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Hero Banner Grid layout */}
      <main className="max-w-6xl mx-auto px-6 pt-16 pb-24 flex-1">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 font-mono text-[10.5px]">
            <Sparkles size={12} className="animate-pulse" />
            <span>ÉCOSYSTÈME MÉDICAL ENTERPRISE GRADE CONFORME HDS & RGPD</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            La santé connectée. <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent text-glow-cyan">
              Sécurisée, Unifiée, Instantanée.
            </span>
          </h1>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            chifaNet est l'écosystème de Dossiers Médicaux Électroniques (DME) de nouvelle génération qui fusionne l'excellence clinique et la sécurité bancaire. Notre réseau réunit Patients, Médecins, Radiologues et Laboratoires en un maillage fluide.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setCurrentPage('login')}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-xs px-8 py-3.5 rounded-xl shadow-lg shadow-cyan-500/10 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              Accéder au Portail Clinique
            </button>
            <button
              onClick={() => setCurrentPage('register')}
              className="bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 font-semibold border border-white/10 text-xs px-8 py-3.5 rounded-xl active:scale-95 transition-all duration-150 cursor-pointer"
            >
              Créer un Compte Praticien/Patient
            </button>
          </div>
        </div>

        {/* Hero mockup illustration */}
        <div className="mt-16 relative rounded-2xl overflow-hidden shadow-2xl professional-glass p-6 max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />
          
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="text-[10px] font-mono text-slate-500 ml-2">Console chifaNet Security Core v2.8 (MFA Active)</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono">
              CONNECTÉ
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 text-left space-y-2">
              <div className="h-2 w-1/3 bg-slate-850 rounded mb-4" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
                  <HeartPulse size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block">DME Actifs</span>
                  <span className="text-lg font-bold text-slate-250">2,419 Patients</span>
                </div>
              </div>
              <p className="text-[10.5px] text-slate-400">Archivage sécurisé à vie des prescriptions médicales certifiées.</p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 text-left space-y-2">
              <div className="h-2 w-1/4 bg-slate-855 rounded mb-4" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Activity size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block">Labos Partenaires</span>
                  <span className="text-lg font-bold text-slate-250">92 laboratoires</span>
                </div>
              </div>
              <p className="text-[10.5px] text-slate-400">Interfaçage HL7 et FHIR pour la distribution sécurisée de résultats.</p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 text-left space-y-2">
              <div className="h-2 w-1/2 bg-slate-860 rounded mb-4" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Shield size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block">Audit Logs</span>
                  <span className="text-lg font-bold text-slate-250">100% Signés</span>
                </div>
              </div>
              <p className="text-[10.5px] text-slate-400">Chaque accès ou ordonnance fait l'objet d'un hash immuable de traçabilité.</p>
            </div>
          </div>
        </div>

        {/* Feature list section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          {features.map((feat, index) => (
            <div key={index} className="text-left space-y-3 p-5 rounded-2xl professional-glass professional-glass-hover select-none">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 inline-block">
                <feat.icon size={22} />
              </div>
              <h3 className="text-sm font-semibold text-white tracking-tight">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Compact footer */}
      <footer className="border-t border-slate-900 bg-[#060b13] py-8 text-center text-slate-550 text-[11px] font-mono text-slate-500">
        <p>© 2026 chifaNet Premium Medical Ecosystem. Tous droits réservés.</p>
        <p className="mt-1 text-slate-600">Certifié Hébergeur de Données de Santé (HDS) Niveaux 1-6 & RGPD compliant.</p>
      </footer>
    </div>
  );
}
