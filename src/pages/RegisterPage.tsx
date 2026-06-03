/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Mail, Shield, User, Landmark, HelpCircle, Phone, Calendar, Heart, Lock, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';
import { registerDoctor, registerPatient } from '../api/auth';

export default function RegisterPage() {
  const { setCurrentPage, currentRole, setCurrentRole } = useAppState();

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [adresse, setAdresse] = useState('');
  const [telephone, setTelephone] = useState('');
  const [dateNaissance, setDateNaissance] = useState('1990-01-01');

  // Doctor Specific
  const [specialite, setSpecialite] = useState('Cardiologie');
  const [numeroLicence, setNumeroLicence] = useState('LIC-2026-');

  // Patient Specific
  const [bloodType, setBloodType] = useState('O+');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate passwords match
    if (password !== confirmPassword) {
      alert('Les mots de passe ne correspondent pas!');
      return;
    }

    // Validate password strength
    if (password.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères!');
      return;
    }

    try {
      if (currentRole === 'Patient') {
        const result = registerPatient({
          nom,
          prenom,
          email,
          password,
          telephone,
          adresse,
          dateNaissance,
          bloodType
        });

        if (result.success) {
          alert('✅ Votre compte patient a été créé avec succès! Vous pouvez maintenant vous connecter.');
          setCurrentPage('login');
        } else {
          alert('❌ ' + result.message);
        }
      } else {
        const result = registerDoctor({
          nom,
          prenom,
          email,
          password,
          telephone,
          adresse,
          specialite,
          numeroLicence
        });

        if (result.success) {
          alert('✅ Votre compte docteur a été créé avec succès! Vous pouvez maintenant vous connecter.');
          setCurrentPage('login');
        } else {
          alert('❌ ' + result.message);
        }
      }
    } catch (error: any) {
      alert('❌ Erreur: ' + error.message);
    }
  };

  return (
    <div className="professional-gradient-bg min-h-screen relative flex items-center justify-center p-4 overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[#030614]/20 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-950/25 via-slate-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 filter blur-[120px] pointer-events-none" />

      <div className="w-full max-w-xl z-10">
        <div className="professional-glass p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-left relative">
          
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-505" />

          <div className="flex flex-col items-center mb-6">
            <Logo />
            <h3 className="text-lg font-bold text-white mt-4">Nouveau Compte Clinique</h3>
            <p className="text-xs text-slate-400">Rejoignez le réseau interconnecté chifaNet</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-950/80 rounded-xl mb-6">
            <button
              onClick={() => setCurrentRole('Docteur')}
              className={`py-2 rounded-lg text-xs font-semibold cursor-pointer text-center ${
                currentRole === 'Docteur' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🩺 Docteur Praticien
            </button>
            <button
              onClick={() => setCurrentRole('Patient')}
              className={`py-2 rounded-lg text-xs font-semibold cursor-pointer text-center ${
                currentRole === 'Patient' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              👤 Patient Assuré
            </button>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Nom</label>
                <input
                  type="text"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="El-Khabour"
                  className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Prénom</label>
                <input
                  type="text"
                  required
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  placeholder="Yacine"
                  className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300">Adresse Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yacine.k@chifanet.com"
                className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 pr-8 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Confirmer mot de passe</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 pr-8 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-2 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Téléphone</label>
                <input
                  type="tel"
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  placeholder="+213 655 44 33 22"
                  className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Adresse</label>
                <input
                  type="text"
                  required
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  placeholder="Cercle des Martyrs, Alger"
                  className="w-full bg-slate-950/50 text-slate-100 rounded-lg p-2 text-xs border border-slate-800 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {currentRole === 'Docteur' && (
              <div className="grid grid-cols-2 gap-4 p-3 bg-blue-950/15 border border-blue-500/10 rounded-xl">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-cyan-400">Spécialité Praticien</label>
                  <select
                    value={specialite}
                    onChange={(e) => setSpecialite(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 text-xs rounded p-1.5 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Cardiologie">Cardiologie</option>
                    <option value="Neurologie">Neurologie</option>
                    <option value="Pédiatrie">Pédiatrie</option>
                    <option value="Radiologie">Radiologie</option>
                    <option value="Orthopédie">Orthopédie</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-cyan-400">N° Licence Médicale</label>
                  <input
                    type="text"
                    required
                    value={numeroLicence}
                    onChange={(e) => setNumeroLicence(e.target.value)}
                    placeholder="LIC-2026-X83"
                    className="w-full bg-slate-900 text-slate-100 rounded p-1.5 text-xs border border-slate-850"
                  />
                </div>
              </div>
            )}

            {currentRole === 'Patient' && (
              <div className="grid grid-cols-2 gap-4 p-3 bg-cyan-950/15 border border-cyan-500/10 rounded-xl">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-cyan-400">Date de Naissance</label>
                  <input
                    type="date"
                    required
                    value={dateNaissance}
                    onChange={(e) => setDateNaissance(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 text-xs rounded p-1.5"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-cyan-400">Groupe Sanguin</label>
                  <select
                    value={bloodType}
                    onChange={(e) => setBloodType(e.target.value)}
                    className="w-full bg-slate-900 text-slate-200 text-xs rounded p-1.5 focus:outline-none"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-650 bg-blue-600 hover:opacity-95 text-white py-3 rounded-xl shadow-lg text-xs font-bold active:scale-95 transition cursor-pointer"
            >
              Créer mon accès chifaNet
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-slate-400">
            Vous disposez déjà d'un compte ?{' '}
            <button 
              onClick={() => setCurrentPage('login')}
              className="text-cyan-400 font-bold hover:underline"
            >
              Se connecter
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
