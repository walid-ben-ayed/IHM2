/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Mail, Lock, Eye, EyeOff, Phone, RefreshCw } from 'lucide-react';
import Logo from '../components/Logo';
import { login } from '../api/auth';

export default function LoginPage() {
  const { setCurrentPage, currentRole, setCurrentRole, setCurrentUser } = useAppState();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = login({ email, password });

      if (result.success && result.user) {
        // Save the authenticated user
        setCurrentUser(result.user);
        
        // Set the role based on authenticated user
        setCurrentRole(result.user.role as any);

        // Auto-redirect to appropriate page based on role
        setTimeout(() => {
          setIsSubmitting(false);
          
          if (result.user!.role === 'Patient') {
            setCurrentPage('medical-record-detail');
          } else if (result.user!.role === 'CentreAnalyse') {
            setCurrentPage('laboratory');
          } else if (result.user!.role === 'Admin') {
            setCurrentPage('admin');
          } else {
            setCurrentPage('doctor-dashboard');
          }
        }, 1200);
      } else {
        setIsSubmitting(false);
        alert('❌ ' + (result.message || 'Email ou mot de passe incorrect'));
      }
    } catch (error: any) {
      setIsSubmitting(false);
      alert('❌ Erreur de connexion: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden font-sans">
      
      {/* BACKGROUND IMAGE with enhanced filters */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-[zoom_20s_ease-in-out_infinite]"
        style={{
          backgroundImage: 'url(/assets/images/wmremove-transformed.png)',
          animation: 'zoom 20s ease-in-out infinite alternate',
        }}
      />
      
      {/* Enhanced gradient overlay for depth and clarity */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-blue-950/60 to-slate-950/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
      
      {/* Animated floating orbs for visual interest */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Animated grid pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        animation: 'gridMove 20s linear infinite'
      }} />

      {/* Decorative Network particles dots */}
      <div className="absolute inset-x-0 top-12 bottom-12 opacity-25 flex flex-wrap gap-20 overflow-hidden pointer-events-none select-none px-12 justify-center">
        {Array.from({ length: 48 }).map((_, i) => (
          <div 
            key={i} 
            className="w-1 h-1 rounded-full bg-cyan-400 opacity-20 animate-pulse"
            style={{ animationDelay: `${i * 120}ms`, animationDuration: '3s' }}
          />
        ))}
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left column: Visual branding with animations */}
        <div className="hidden md:flex flex-col md:col-span-6 text-left space-y-8 pr-8 animate-[fadeInLeft_0.8s_ease-out]">
          
          {/* Big gorgeous ambient SVG medical cross overlay with rotation animation */}
          <div className="relative animate-[float_6s_ease-in-out_infinite]">
            <div className="absolute -inset-10 bg-cyan-500/10 rounded-full filter blur-[80px] animate-pulse" />
            <svg 
              viewBox="0 0 200 200" 
              className="w-80 h-80 text-cyan-400 stroke-cyan-500/20 animate-[spin_30s_linear_infinite]" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Complex medical mesh */}
              <circle cx="100" cy="100" r="85" strokeWidth="1" strokeDasharray="4 6" className="animate-[dash_8s_linear_infinite]" />
              <path 
                d="M100 30 C110 30 110 90 100 100 C90 110 30 100 30 100 C30 100 90 90 100 100 C110 110 100 170 100 170" 
                stroke="url(#ambientGrad)" 
                strokeWidth="2" 
                strokeLinecap="round"
                className="animate-pulse" 
              />
              <path 
                d="M100 30 V170 M30 100 H170" 
                stroke="url(#ambientGrad)" 
                strokeWidth="3" 
                strokeLinecap="round" 
                className="opacity-40"
              />
              <defs>
                <linearGradient id="ambientGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="space-y-3 animate-[fadeIn_1s_ease-out_0.3s_both]">
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              L'intégrité de vos dossiers médicaux.
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Incorporez vos ordonnances certifiées, archivez les analyses moléculaires et collaborez en temps réel entre médecins et laboratoires de diagnostic médicaux.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-blue-950/30 backdrop-blur-sm border border-blue-500/20 p-3.5 rounded-xl animate-[fadeIn_1s_ease-out_0.6s_both] hover:border-cyan-500/40 transition-all duration-300">
            <Phone className="text-cyan-400 shrink-0 animate-pulse" size={20} />
            <span className="text-xs text-slate-350">
              Besoin d'aide ? Contactez-nous au +216 54 755 733.
            </span>
          </div>
        </div>

        {/* Right column: Login form with enhanced animations */}
        <div className="w-full md:col-span-6 max-w-md mx-auto animate-[fadeInRight_0.8s_ease-out]">
          <div className="professional-glass p-8 rounded-3xl shadow-[0_20px_50px_rgba(3,7,18,0.8)] backdrop-blur-xl relative overflow-hidden border border-white/5 hover:border-cyan-500/30 transition-all duration-500">
            
            {/* Top decorative gradient border glow with animation */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 animate-[shimmer_3s_ease-in-out_infinite]" />
            
            {/* Animated background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 animate-pulse" />
            
            {/* chifaNet corporate header with animation */}
            <div className="flex flex-col items-center justify-center text-center space-y-6 relative z-10">
              <div className="animate-[fadeIn_0.6s_ease-out]">
                <Logo className="scale-110" />
              </div>

              <div className="space-y-1 animate-[fadeIn_0.8s_ease-out_0.2s_both]">
                <h3 className="text-xl font-bold text-white tracking-tight">Welcome Back</h3>
                <p className="text-xs text-slate-400">Sign in to your account to continue</p>
              </div>
            </div>

            {/* Simulated RBAC trigger notification with animation */}
            <div className="mt-5 p-2 px-3 rounded-lg bg-cyan-950/40 border border-cyan-800/30 text-left relative z-10 animate-[fadeIn_1s_ease-out_0.4s_both] hover:bg-cyan-950/50 transition-colors duration-300">
              <label className="text-[10px] uppercase font-mono text-cyan-400 block mb-1">Rôle de Connexion Simulée</label>
              <select
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded p-1 select-none focus:outline-none focus:border-cyan-500 transition-all duration-300"
              >
                <option value="Docteur">🩺 Docteur</option>
                <option value="Patient">👤 Patient</option>
                <option value="CentreAnalyse">🔬 Laboratoire</option>
              </select>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left relative z-10 animate-[fadeIn_1.2s_ease-out_0.6s_both]">
              {/* Email address field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@agency.com"
                    className="w-full bg-slate-950/80 text-slate-100 placeholder:text-slate-600 rounded-xl pl-10 pr-4 py-2.5 text-xs border border-slate-700 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password field with forget trigger */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-300">Password</label>
                  <button 
                    type="button"
                    onClick={() => alert(`Un lien de ré-initialisation conforme HDS a été transmis par chifaNet à votre messagerie patient.`)}
                    className="text-[10.5px] font-semibold text-cyan-400 hover:underline hover:text-cyan-300"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                    <Lock size={16} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-slate-950/80 text-slate-100 placeholder:text-slate-600 rounded-xl pl-10 pr-10 py-2.5 text-xs border border-slate-700 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit CTA button with enhanced animation */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 font-bold text-xs py-3 rounded-xl shadow-lg hover:shadow-cyan-500/30 flex items-center justify-center gap-2 text-white mt-4 active:scale-[0.98] transition-all duration-300 cursor-pointer relative overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                {isSubmitting ? (
                  <>
                    <RefreshCw className="animate-spin" size={14} />
                    <span>Création de session chifaNet...</span>
                  </>
                ) : (
                  <span className="relative z-10">Login</span>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400 relative z-10">
              Don't have an account?{' '}
              <button 
                onClick={() => setCurrentPage('register')}
                className="text-cyan-400 font-bold hover:underline"
              >
                Create account
              </button>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}
