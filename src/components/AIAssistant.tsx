/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, CheckCircle, AlertTriangle, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  type?: 'text' | 'report' | 'alert';
  reportData?: any;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Bonjour Docteur. Je suis l'assistant Clinique IA chifaNet. Je peux analyser vos dossiers médicaux électroniques (DME), résumer les antécédents de vos patients, et lancer des diagnostics croisés sur les contre-indictions de médicaments. Que souhaitez-vous analyser aujourd'hui ?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    {
      label: "Synthèse clinique : Farid Hadj",
      query: "Fais-moi un résumé clinique du patient Farid Hadj avec statut cardiologique."
    },
    {
      label: "Alerte allergies : Sarah Chaoui",
      query: "Y a-t-il un conflit d'allergie ou une contre-indication avec l'aspirine pour Sarah Chaoui ?"
    },
    {
      label: "Analyse biochimique : Amine Belkacem",
      query: "Quelle est l'évolution de l'hémoglobine glyquée d'Amine Belkacem ?"
    }
  ];

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate clinical AI response
    setTimeout(() => {
      let responseText = '';
      let msgType: 'text' | 'report' | 'alert' = 'text';
      let reportDataObj: any = null;

      const normText = textToSend.toLowerCase();

      if (normText.includes('farid') || normText.includes('hadj')) {
        msgType = 'report';
        responseText = "Analyse clinique automatisée pour Monsieur Farid Hadj (47 ans) :";
        reportDataObj = {
          title: "Bilan Cardio-Vasculaire Synthétique",
          patient: "Farid Hadj, 47 ans",
          indicators: [
            { label: "Pression Artérielle", value: "135/82 mmHg", status: "Stabilisé (Grade I)", color: "text-emerald-400" },
            { label: "Cholestérol LDL", value: "2.10 g/L", status: "Élevé (Cible < 1.90)", color: "text-amber-400" },
            { label: "Traitement actif", value: "Amlodipine + Co-Triatec", status: "Excellent contrôle", color: "text-cyan-400" }
          ],
          notes: "Recommandations cliniques : Maintenir l'amlodipine quotidienne. Ajouter une consultation diététique pour modérer le cholestérol lipidique par les conseils hygiéno-diététiques avant prescription de statines plus fortes."
        };
      } else if (normText.includes('sarah') || normText.includes('chaoui') || normText.includes('aspirine')) {
        msgType = 'alert';
        responseText = "ALERTE SÉCURITÉ PATIENT - CHIFANET CO-PILOT :";
        reportDataObj = {
          title: "Contre-Indication Allergique Majeure",
          description: "Le dossier médical de Sarah Chaoui (ID: dm-3) contient une allergie formellement documentée à l'Aspirine (Acide acétylsalicylique).",
          severity: "Haute",
          recommandation: "NE PAS PRESCRIRE d'Aspirine ou d'anti-inflammatoires de la même famille (AINS) comme l'Ibuprofène si une alternative antalgique pure comme le Paracétamol (Doliprane) est disponible."
        };
      } else if (normText.includes('amine') || normText.includes('belkacem') || normText.includes('glyquée')) {
        msgType = 'report';
        responseText = "Analyse métabolique pour Monsieur Amine Belkacem :";
        reportDataObj = {
          title: "Rapport de Suivi Diabète Type 2",
          patient: "Amine Belkacem, 33 ans",
          indicators: [
            { label: "Dernière HbA1c", value: "6.9 %", status: "Objectif atteint (Cible < 7.0%)", color: "text-emerald-400" },
            { label: "Glycémie moyenne", value: "1.24 g/L", status: "Stable", color: "text-emerald-400" },
            { label: "Traitement", value: "Glucophage 1000mg + Jardiance", status: "Observance excellente", color: "text-cyan-400" }
          ],
          notes: "L'association de la Metformine avec le gliflozine (Jardiance) montre un excellent résultat protecteur cardorénal et une HbA1c en deçà du seuil critique."
        };
      } else {
        responseText = "Je comprends. En tant qu'assistant de chifaNet, je recherche des corrélations cliniques. Essayez de me poser des questions sur un patient énuméré comme Farid Hadj, Amine Belkacem ou Sarah Chaoui pour voir des diagnostics croisés basés sur le dossier d'analyses et de prescriptions.";
      }

      setMessages(prev => [...prev, {
        id: Math.random().toString(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: msgType,
        reportData: reportDataObj
      }]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-[520px] bg-[#0f172a]/70 backdrop-blur-xl border border-blue-500/10 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-b border-blue-500/15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
            <Bot size={20} className="animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
              Co-Pilote Médical chifaNet AI
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Modèle Gemini-Clinical-Agent v2.8 (Sécurisé)</p>
          </div>
        </div>
        <div className="p-1 rounded bg-[#1e293b] text-slate-400 border border-slate-700/50 text-[10px] font-mono">
          HIPAA & GDPR COMPLIANT
        </div>
      </div>

      {/* Preset triggers */}
      <div className="p-2 bg-[#0b1329]/40 border-b border-blue-500/5 flex flex-wrap gap-1.5">
        {presets.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(preset.query)}
            className="flex items-center gap-1 text-[11px] text-slate-300 bg-slate-800/65 hover:bg-slate-700/80 hover:text-white border border-slate-700/60 rounded-lg px-2.5 py-1.5 transition duration-150 text-left shrink-0 cursor-pointer"
          >
            <Sparkles size={11} className="text-cyan-400 shrink-0" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/10 shrink-0 self-start mt-0.5">
                  <Bot size={16} />
                </div>
              )}
              
              <div className="max-w-[85%] space-y-2">
                <div
                  className={`p-3.5 rounded-2xl relative ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-800/85 text-slate-100 border border-slate-700/50 rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Attachment clinical cards */}
                  {msg.type === 'report' && msg.reportData && (
                    <div className="mt-3 bg-slate-900/90 border border-cyan-500/20 rounded-xl p-3 text-slate-200 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                        <span className="font-bold text-cyan-400 tracking-wide uppercase text-[10px] sm:text-xs">
                          {msg.reportData.title}
                        </span>
                        <span className="text-[10px] text-slate-400">{msg.reportData.patient}</span>
                      </div>
                      <div className="space-y-2">
                        {msg.reportData.indicators.map((ind: any, i: number) => (
                          <div key={i} className="flex justify-between items-center bg-[#0f172a]/70 p-1.5 px-2 rounded-lg border border-slate-800/50">
                            <span className="text-slate-400 font-medium">{ind.label}</span>
                            <span className="flex items-center gap-1.5">
                              <span className="font-mono font-bold text-white">{ind.value}</span>
                              <span className={`text-[10px] font-semibold ${ind.color}`}>{ind.status}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-300 italic border-t border-slate-800/50 pt-2">
                        {msg.reportData.notes}
                      </p>
                    </div>
                  )}

                  {msg.type === 'alert' && msg.reportData && (
                    <div className="mt-3 bg-red-950/40 border border-red-500/30 rounded-xl p-3 text-white text-xs">
                      <div className="flex items-center gap-2 text-red-400 font-bold mb-1 pb-1 border-b border-red-500/10">
                        <AlertTriangle size={14} className="animate-bounce" />
                        <span>{msg.reportData.title}</span>
                      </div>
                      <p className="font-medium text-slate-200 mb-2 leading-relaxed">{msg.reportData.description}</p>
                      <div className="bg-red-900/20 p-2 rounded-lg border border-red-500/15">
                        <span className="font-semibold text-red-300 text-[10px] block uppercase mb-0.5">Recommandation AI</span>
                        <p className="text-slate-300 leading-normal">{msg.reportData.recommandation}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className={`text-[10px] text-slate-500 px-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 justify-start"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/10 shrink-0">
                <Bot size={16} />
              </div>
              <div className="bg-slate-800/85 text-slate-300 border border-slate-700/50 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-1.5">
                <span className="text-slate-400 text-xs">Analyse en cours par chifaNet AI</span>
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputValue);
        }}
        className="p-3 bg-slate-900 border-t border-blue-500/10 flex gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Poser une question clinique (ex: 'vérifier allergies Sarah')"
          className="flex-1 bg-slate-800 text-slate-100 placeholder:text-slate-500 rounded-xl px-4 py-2 text-xs border border-slate-700 focus:outline-none focus:border-cyan-500 transition duration-150"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-2 px-3.5 hover:opacity-90 active:scale-95 transition flex items-center gap-1 cursor-pointer"
        >
          <Send size={14} />
          <span className="text-xs font-medium hidden sm:inline">Envoyer</span>
        </button>
      </form>
    </div>
  );
}
