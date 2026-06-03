/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { MessageSquare, Send, Shield, Users, Bot, Sparkles, AlertCircle } from 'lucide-react';

export default function MessagingPage() {
  const { chats, addChatMessage, currentRole } = useAppState();
  const [activeSessionId, setActiveSessionId] = useState<string>('chat-1');
  const [messageInput, setMessageInput] = useState('');

  const activeChat = chats.find(c => c.id === activeSessionId) || chats[0];

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    addChatMessage(activeSessionId, messageInput);
    setMessageInput('');
  };

  const getRecipientRoleLabel = (role: string) => {
    if (role === 'CentreAnalyse') return '🧬 Laboratoire Diagnostic';
    if (role === 'Docteur') return '🩺 Praticien Principal';
    return '👤 Assuré chifaNet';
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <MessageSquare className="text-cyan-405 text-cyan-400" />
            Messagerie Sécurisée \& Télé-expertise
          </h2>
          <p className="text-xs text-slate-400">Canal crypté de bout-en-bout conforme HDS HIPAA</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[500px]">
        
        {/* Chat Switcher List Rail */}
        <div className="lg:col-span-4 bg-[#0b1329]/40 border border-slate-850 p-4.5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1 border-b border-slate-800 pb-2">Canaux de télé-expertise</h3>
            
            <div className="space-y-2">
              {chats.map((chat) => {
                const isSelected = chat.id === activeSessionId;
                const lastMsg = chat.messages[chat.messages.length - 1];

                return (
                  <div
                    key={chat.id}
                    onClick={() => setActiveSessionId(chat.id)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition text-left space-y-1 block ${
                      isSelected 
                        ? 'bg-blue-600/15 border-blue-500/40 text-slate-100' 
                        : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-200 truncate">{chat.recipientName}</span>
                      <span className="text-[9px] font-mono text-slate-500">{lastMsg?.timestamp}</span>
                    </div>
                    <p className="text-[10px] text-slate-450 truncate text-slate-400">{lastMsg?.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-cyan-950/25 border border-cyan-500/15 p-3 rounded-xl">
            <div className="flex gap-2 items-center text-cyan-400 font-bold uppercase tracking-wider text-[9px] font-mono mb-1">
              <Shield size={12} />
              <span>Chiffrement AES-256</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-400">
              Chaque message fait l'objet d'un scellement temporel conforme aux référentiels HDS français.
            </p>
          </div>
        </div>

        {/* Real Active Chat Frame */}
        <div className="lg:col-span-8 bg-[#0b1329]/50 border border-slate-850 p-5 rounded-3xl flex flex-col h-full overflow-hidden">
          {activeChat ? (
            <div className="flex flex-col justify-between h-full space-y-4">
              
              {/* Chat Sub-Header */}
              <div className="flex justify-between items-center pb-3 border-b border-slate-800 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <div>
                    <h4 className="font-bold text-slate-200 text-xs">{activeChat.recipientName}</h4>
                    <p className="text-[9px] text-slate-500 uppercase font-mono">{getRecipientRoleLabel(activeChat.recipientRole)}</p>
                  </div>
                </div>
              </div>

              {/* Message scroll list */}
              <div className="flex-1 overflow-y-auto space-y-3.5 pr-2">
                {activeChat.messages.map((msg) => {
                  const isOuterSender = (currentRole === 'Docteur' && msg.senderRole === 'Docteur') || 
                    (currentRole === 'Patient' && msg.senderRole === 'Patient') || 
                    (currentRole === 'CentreAnalyse' && msg.senderRole === 'CentreAnalyse');

                  return (
                    <div 
                      key={msg.id}
                      className={`flex flex-col text-xs space-y-1 ${isOuterSender ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                        isOuterSender 
                          ? 'bg-blue-600 text-white rounded-tr-none' 
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                      }`}>
                        <p>{msg.text}</p>
                      </div>
                      <div className="text-[9.5px] text-slate-500 font-mono px-1">
                        {msg.senderName} • {msg.timestamp}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleMessageSubmit} className="flex gap-2 shrink-0">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Rédiger votre communication clinique sécurisée..."
                  className="flex-1 bg-slate-950 text-slate-100 placeholder:text-slate-650 rounded-xl px-4 py-2.5 text-xs focus:outline-none border border-slate-800 focus:border-cyan-500 transition"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs p-3.5 px-5 rounded-xl cursor-pointer flex items-center gap-1.5 active:scale-95 transition"
                >
                  <Send size={12} />
                  <span>Envoyer</span>
                </button>
              </form>

            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs">
              <AlertCircle size={24} className="mb-2" />
              <span>Pour démarrer, veuillez sélectionner une session active.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
