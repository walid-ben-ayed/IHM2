/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { 
  FileText, 
  Pill, 
  Activity, 
  Image, 
  Clock, 
  Download, 
  User, 
  MapPin, 
  Phone, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  RefreshCw 
} from 'lucide-react';

export default function MedicalRecordDetailPage() {
  const { 
    patients, 
    dossiers, 
    selectedPatientId, 
    ajouterEntreeHistorique, 
    supprimerImage, 
    ajouterImageMedicale, 
    ajouterAnalyse 
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'profil' | 'ordonnances' | 'analyses' | 'images' | 'historique'>('profil');
  const [newNote, setNewNote] = useState('');
  
  // Quick adding state (Lab test simulation inside DME)
  const [showAnalysesForm, setShowAnalysesForm] = useState(false);
  const [testType, setTestType] = useState('Glycémie à jeun');
  const [testResult, setTestResult] = useState('0.85 g/L');
  const [testStatut, setTestStatut] = useState<'Normal' | 'Anormal'>('Normal');

  // Quick adding state (Radiology simulation inside DME)
  const [showRadioForm, setShowRadioForm] = useState(false);
  const [radioNom, setRadioNom] = useState('Cliché IRM Rachis');
  const [radioModality, setRadioModality] = useState<'IRM' | 'Scanner' | 'Radiographie'>('IRM');
  const [radioNotes, setRadioNotes] = useState('Pas de hernie discale visible');

  const patient = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : null;

  const dm = patient ? dossiers[patient.dossierMedicalId] : null;

  if (!patient || !dm) {
    return (
      <div className="p-8 text-center bg-[#0b1329]/40 border border-dashed border-slate-800 rounded-2xl space-y-3">
        <p className="text-slate-400 text-sm">Veuillez sélectionner un patient dans le panneau d'administration pour charger son dossier médical.</p>
      </div>
    );
  }

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    ajouterEntreeHistorique(dm.id, newNote);
    setNewNote('');
    alert(`La note clinique a été ajoutée à l'historique d'audit d'accès du DME.`);
  };

  const handleSimulatePDF = () => {
    alert(`Génération chifaNet PDF Cryptée en cours pour Monsieur ${patient.prenom} ${patient.nom}.\nLe document contient la synthèse du dossier et les signatures cryptographiques.`);
    window.print();
  };

  const handleSimulateAddAnalyse = (e: React.FormEvent) => {
    e.preventDefault();
    ajouterAnalyse(dm.id, {
      type: testType,
      resultat: testResult,
      date: new Date().toISOString().split('T')[0],
      valeurNormale: testType.includes('Glycémie') ? '0.70 - 1.10 g/L' : 'NFS Standard',
      statut: testStatut as any,
      laboratoire: 'Laboratoire Diagnostic Al-Farabi'
    });
    setTestResult('');
    setShowAnalysesForm(false);
    alert(`Analyse biologique ajoutée au dossier!`);
  };

  const handleSimulateAddRadio = (e: React.FormEvent) => {
    e.preventDefault();
    ajouterImageMedicale(dm.id, {
      nom: radioNom,
      url: 'radiography_sample',
      dateAjout: new Date().toISOString().split('T')[0],
      modality: radioModality as any,
      doctorNotes: radioNotes
    });
    setRadioNotes('');
    setShowRadioForm(false);
    alert(`Cliché d'accès d'imagerie médicale déversé dans le DME!`);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Patient EMR Header */}
      <div className="professional-glass p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <img 
            src={patient.avatarUrl} 
            alt="" 
            className="w-16 h-16 rounded-2xl object-cover border border-cyan-500/10 shadow-lg shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">{patient.prenom} {patient.nom}</h2>
              <span className="text-[10px] bg-cyan-950 font-mono text-cyan-400 border border-cyan-500/20 rounded-md p-1 leading-none uppercase">
                {patient.bloodType}
              </span>
            </div>
            
            <p className="text-xs text-slate-400 font-sans flex items-wrap items-center gap-2.5">
              <span>Né(e) le {patient.dateNaissance}</span> • 
              <span className="flex items-center gap-1"><MapPin size={11} /> {patient.adresse}</span> •
              <span className="flex items-center gap-1"><Phone size={11} /> {patient.telephone}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto self-stretch justify-between md:justify-end">
          {/* Patient identification QR code representation */}
          <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-xl flex items-center justify-center cursor-pointer" title={patient.qrCode}>
            <svg viewBox="0 0 100 100" className="w-10 h-10 fill-white">
              {/* Complex medical custom mesh representation of a QR code */}
              <rect x="10" y="10" width="20" height="20" />
              <rect x="70" y="10" width="20" height="20" />
              <rect x="10" y="70" width="20" height="20" />
              <rect x="40" y="40" width="20" height="20" />
              <rect x="15" y="15" width="10" height="10" fill="#06b6d4" />
              <rect x="75" y="15" width="10" height="10" fill="#06b6d4" />
              <rect x="15" y="75" width="10" height="10" fill="#06b6d4" />
              <rect x="45" y="45" width="10" height="10" />
              <rect x="40" y="10" width="10" height="10" />
              <rect x="70" y="40" width="10" height="10" />
            </svg>
          </div>

          <button
            onClick={handleSimulatePDF}
            className="bg-slate-900 hover:bg-slate-800 text-slate-350 border border-slate-800 font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
          >
            <Download size={13} />
            <span>Exporter PDF (DME)</span>
          </button>
        </div>
      </div>

      {/* Tabs navigation list */}
      <div className="flex border-b border-slate-850 overflow-x-auto text-xs pb-px select-none">
        {(['profil', 'ordonnances', 'analyses', 'images', 'historique'] as const).map((tab) => {
          const labels = {
            profil: 'Fiche d\'identité',
            ordonnances: 'Prescriptions',
            analyses: 'Analyses Labo',
            images: 'Imagerie/MRI',
            historique: 'Notes & Journal d\'accès'
          };
          const icons = {
            profil: User,
            ordonnances: Pill,
            analyses: Activity,
            images: Image,
            historique: Clock
          };
          const TabIcon = icons[tab];
          const isSelected = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 py-3.5 px-5 border-b-2 font-semibold transition shrink-0 cursor-pointer ${
                isSelected 
                  ? 'border-cyan-400 text-cyan-400' 
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              <TabIcon size={14} />
              <span>{labels[tab]}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Renderers */}
      <div className="professional-glass rounded-2xl p-6 min-h-[300px]">
        
        {/* Tab 1: Clinical Profile info */}
        {activeTab === 'profil' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-1.5">
                <span>Coordonnées Personnelles</span>
              </h3>
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500">Adresse Complète</span>
                  <span className="font-semibold">{patient.adresse}</span>
                </div>
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500">Téléphone mobile</span>
                  <span className="font-semibold">{patient.telephone}</span>
                </div>
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500">Email de contact</span>
                  <span className="font-semibold">{patient.email}</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-slate-500">Identifiant Unique chifaNet</span>
                  <span className="font-mono text-cyan-400 font-bold">{patient.qrCode}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Allergies & Facteurs de Risque</h3>
              <div className="space-y-20 flex flex-wrap gap-2 text-xs">
                {patient.allergies && patient.allergies.length > 0 ? (
                  patient.allergies.map((allergy, i) => (
                    <span 
                      key={i} 
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-red-500/20 bg-red-950/20 text-red-300 font-semibold"
                    >
                      <AlertTriangle size={12} />
                      <span>Allergie : {allergy}</span>
                    </span>
                  ))
                ) : (
                  <span className="text-slate-500">Aucune allergie documentée.</span>
                )}
              </div>
              
              <div className="mt-4 p-4 rounded-xl bg-slate-900/60 border border-slate-850 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <CheckCircle size={15} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-200">Facteurs Vitaux (Dernières constantes)</label>
                  <p className="text-[11px] text-slate-400">Taille: {patient.taille || '178 cm'}, Poids: {patient.poids || '82 kg'} (IMC: {patient.taille ? (parseFloat(patient.poids || '0') / Math.pow(parseFloat(patient.taille || '1') / 100, 2)).toFixed(1) : '25.9'})</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Ordonnances list */}
        {activeTab === 'ordonnances' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Ordonnances électroniques certifiées ({dm.ordonnances.length})</h3>
            </div>
            
            {dm.ordonnances.length === 0 ? (
              <p className="text-slate-500 text-xs text-center py-8">Aucune ordonnance répertoriée dans ce dossier.</p>
            ) : (
              <div className="space-y-4">
                {dm.ordonnances.map((ord) => (
                  <div key={ord.id} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
                    <div className="flex justify-between items-start border-b border-slate-850 pb-2 mb-3">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-200 text-sm flex items-center gap-1.5">
                          <Pill size={14} className="text-[#06b6d4]" /> {ord.title}
                        </h4>
                        <p className="text-slate-500 text-[10px]">Émis par <span className="text-slate-350">{ord.doctorName || 'Praticien chifaNet'}</span></p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">{ord.date}</span>
                    </div>

                    <p className="text-slate-400 leading-normal mb-3 italic">{ord.description}</p>
                    
                    <div className="space-y-2 bg-[#090e1c] p-3 rounded-lg border border-slate-850">
                      <span className="text-[10px] font-mono text-cyan-400 block tracking-widest uppercase mb-1.5">LIGNE DE TRAITEMENT</span>
                      {ord.medications.map((med, i) => (
                        <div key={i} className="flex justify-between items-center text-slate-300 border-b border-slate-900/40 pb-1.5 last:border-0 last:pb-0 font-sans">
                          <span>{med}</span>
                          <span className="text-[9px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400">Délivré</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Analyses list */}
        {activeTab === 'analyses' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Examens biochimiques ({dm.analyses.length})</h3>
              
              <button
                onClick={() => setShowAnalysesForm(!showAnalysesForm)}
                className="bg-cyan-950/40 hover:bg-cyan-950 border border-cyan-500/30 text-cyan-300 font-semibold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Plus size={13} />
                <span>Simuler Ajout Analyse</span>
              </button>
            </div>

            {showAnalysesForm && (
              <form onSubmit={handleSimulateAddAnalyse} className="p-4 rounded-xl bg-slate-900/80 border border-blue-500/20 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Examen</label>
                  <select
                    value={testType}
                    onChange={(e) => setTestType(e.target.value)}
                    className="w-full bg-slate-950 text-slate-250 text-xs rounded p-1.5"
                  >
                    <option value="Hémogramme Numération NFS">Hémogramme Numération NFS</option>
                    <option value="Glycémie à jeun">Glycémie à jeun</option>
                    <option value="Lipidogramme HDL Cholesterol">Lipidogramme HDL Cholesterol</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Statut</label>
                  <select
                    value={testStatut}
                    onChange={(e) => setTestStatut(e.target.value as any)}
                    className="w-full bg-slate-950 text-slate-250 text-xs rounded p-1.5"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Anormal">Anormal</option>
                  </select>
                </div>
                <div className="space-y-1 flex flex-col justify-end">
                  <label className="text-[11px] text-slate-400">Valeur numérique brute</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={testResult}
                      onChange={(e) => setTestResult(e.target.value)}
                      placeholder="e.g. 5.12 M/mm³"
                      className="flex-1 bg-slate-950 text-white rounded p-1 text-xs border border-slate-800"
                    />
                    <button type="submit" className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded font-semibold cursor-pointer">Ajouter</button>
                  </div>
                </div>
              </form>
            )}

            {dm.analyses.length === 0 ? (
              <p className="text-slate-500 text-xs text-center py-8">Aucun résultat biologique disponible.</p>
            ) : (
              <div className="space-y-3">
                {dm.analyses.map((ana) => (
                  <div key={ana.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-slate-200">{ana.type}</h4>
                      <p className="text-[10px] text-slate-500">{ana.date} • {ana.laboratoire || 'chifaNet Lab'}</p>
                      <p className="text-[11px] text-slate-350 bg-[#090e1c] p-2 rounded-lg border border-slate-850 mt-1.5 max-w-lg leading-relaxed"><span className="text-cyan-400 font-semibold font-mono">Résultat: </span>{ana.resultat}</p>
                    </div>
                    
                    <div className="text-right shrink-0">
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                        ana.statut === 'Anormal' 
                          ? 'bg-amber-950/40 text-amber-400 border border-amber-500/20' 
                          : 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {ana.statut || 'Normal'}
                      </span>
                      <p className="text-[9px] text-slate-550 text-slate-500 mt-1 font-mono">Réf: {ana.valeurNormale}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Images list */}
        {activeTab === 'images' && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Compte d'Imagerie Clinique / MRI ({dm.imagesMedicales.length})</h3>
              
              <button
                onClick={() => setShowRadioForm(!showRadioForm)}
                className="bg-cyan-950/40 hover:bg-cyan-950 border border-cyan-500/30 text-cyan-300 font-semibold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Plus size={13} />
                <span>Simuler Téléversement Imagerie</span>
              </button>
            </div>

            {showRadioForm && (
              <form onSubmit={handleSimulateAddRadio} className="p-4 rounded-xl bg-slate-900/80 border border-blue-500/20 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400">Nom du Cliché / Examen</label>
                    <input
                      type="text"
                      required
                      value={radioNom}
                      onChange={(e) => setRadioNom(e.target.value)}
                      className="w-full bg-slate-950 text-slate-200 rounded p-1.5 border border-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400">Modalité</label>
                    <select
                      value={radioModality}
                      onChange={(e) => setRadioModality(e.target.value as any)}
                      className="w-full bg-slate-950 text-slate-200 rounded p-1.5"
                    >
                      <option value="IRM">IRM Rachis / Cerveau</option>
                      <option value="Scanner">Scanner Abdominal</option>
                      <option value="Radiographie">Radiographie Thorax</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400">Note d'interprétation du Radiologue</label>
                  <textarea
                    rows={2}
                    value={radioNotes}
                    onChange={(e) => setRadioNotes(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 p-2 rounded border border-slate-800"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button type="submit" className="bg-blue-600 text-white font-semibold px-4 py-1.5 rounded cursor-pointer">Ajouter cliché</button>
                </div>
              </form>
            )}

            {dm.imagesMedicales.length === 0 ? (
              <p className="text-slate-500 text-xs text-center py-8">Aucun dossier radiologique rattaché.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {dm.imagesMedicales.map((img) => (
                  <div key={img.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start border-b border-slate-850 pb-2 mb-2">
                        <h4 className="font-bold text-slate-200 text-xs leading-none flex items-center gap-1.5">
                          <Image size={13} className="text-cyan-400" /> {img.nom}
                        </h4>
                        <span className="text-[9px] font-mono bg-cyan-950/50 border border-cyan-500/20 text-cyan-400 p-0.5 px-2 rounded max-w-max uppercase">{img.modality}</span>
                      </div>
                      
                      <p className="text-slate-500 text-[10px] mb-2">{img.dateAjout} • Chiffrement MD5 actif</p>
                      
                      <div className="bg-[#040815] aspect-video border border-slate-850 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden group">
                        {/* High-fidelity radiological canvas mock representation */}
                        <div className="text-center space-y-1 select-none">
                          <span className="text-[10px] font-mono text-slate-600 block">DICOM CHIFANET VIEWER</span>
                          <span className="text-[12px] font-bold text-slate-400">{img.modality} SECURE PREVIEW</span>
                          <span className="text-[9px] text-[#06b6d4] block">Cliquez sur l'onglet Imagerie pour zoomer</span>
                        </div>
                        {/* Fake medical overlay decorations */}
                        <div className="absolute top-2 left-2 text-[8px] font-mono text-slate-650 text-slate-600 uppercase">W: 400 L: 40</div>
                        <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-650 text-slate-600">chifaNet-V2.8</div>
                      </div>

                      <p className="text-slate-350 italic text-[11px] leading-relaxed bg-[#0b1329]/80 p-2 border border-slate-850 rounded-lg">{img.doctorNotes}</p>
                    </div>

                    <div className="mt-3.5 pt-3 border-t border-slate-850 flex justify-between">
                      <button 
                        onClick={() => alert(`Téléchargement sécurisé du fichier DICOM original (.dcm, 24 Mo)...`)}
                        className="text-[11px] text-cyan-400 font-semibold flex items-center gap-1.5"
                      >
                        <Download size={12} /> Télécharger (.dcm)
                      </button>

                      <button 
                        onClick={() => supprimerImage(dm.id, img.id)}
                        className="text-[11px] text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1"
                      >
                        <Trash2 size={12} /> Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Clinician Logs list */}
        {activeTab === 'historique' && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Registre de Collaboration & Activités Cliniques</h3>
            
            {/* Note form */}
            <form onSubmit={handleAddNote} className="space-y-2">
              <label className="text-[11px] text-slate-400">Ajouter une note d'observation clinique (Docteur)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="E.g. Le patient réagit de manière excellente à l'amlodipine quotidienne. Prochaine visite dans 3 mois."
                  className="flex-1 bg-slate-950 text-slate-100 placeholder:text-slate-600 text-xs rounded-xl px-4 py-2.5 border border-slate-800 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 rounded-xl cursor-pointer"
                >
                  Ajouter Note
                </button>
              </div>
            </form>

            <div className="space-y-3 mt-4">
              {dm.historique.split('\n').filter(Boolean).map((log, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-900/40 border border-slate-850/60 flex items-start gap-3">
                  <div className="p-1 rounded bg-slate-950 text-cyan-400 shrink-0 text-[10px] uppercase font-mono mt-0.5">
                    log
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed text-left">{log}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
