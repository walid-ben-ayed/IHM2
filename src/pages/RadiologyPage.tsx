/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Image, Search, ChevronRight, RotateCw, Sun, ZoomIn, Download, Trash } from 'lucide-react';

export default function RadiologyPage() {
  const { patients, dossiers, selectedPatientId, supprimerImage } = useAppState();
  const [zoomScale, setZoomScale] = useState(1);
  const [rotateDeg, setRotateDeg] = useState(0);
  const [brightness, setBrightness] = useState(1);
  const [selectedImgId, setSelectedImgId] = useState<string | null>(null);

  const patient = selectedPatientId 
    ? patients.find(p => p.id === selectedPatientId) 
    : patients[0];

  const dm = patient ? dossiers[patient.dossierMedicalId] : null;
  const allImages = dm ? dm.imagesMedicales : [];

  const handleZoom = () => {
    setZoomScale(prev => (prev >= 2 ? 1 : prev + 0.25));
  };

  const handleRotate = () => {
    setRotateDeg(prev => (prev >= 270 ? 0 : prev + 90));
  };

  const handleBrightness = () => {
    setBrightness(prev => (prev >= 1.6 ? 0.8 : prev + 0.2));
  };

  // Find currently selected radiograph
  const activeImg = allImages.find(img => img.id === selectedImgId) || allImages[0];

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Imagerie Médicale & Radiographie (DICOM)</h2>
          <p className="text-xs text-slate-400">Examen d'imagerie diagnostique haute définition chifaNet</p>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 p-1 px-3 border border-cyan-500/20 rounded">
          CRYPTO-DICOM v3.0 ENCRIPTED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Images Select Rail */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase">Clichés du Patient Acteur ({allImages.length})</h3>
          
          {allImages.length === 0 ? (
            <div className="p-6 text-center text-slate-500 border border-slate-850 rounded-xl text-xs">
              Aucun cliché d'imagerie rattaché.
            </div>
          ) : (
            <div className="space-y-2">
              {allImages.map((img) => {
                const isSelected = activeImg?.id === img.id;
                return (
                  <div
                    key={img.id}
                    onClick={() => setSelectedImgId(img.id)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition flex justify-between items-center ${
                      isSelected 
                        ? 'bg-blue-600/15 border-blue-500/40 text-slate-100' 
                        : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="space-y-1 overflow-hidden">
                      <p className="font-semibold text-slate-200 truncate">{img.nom}</p>
                      <p className="text-[10px] text-slate-500">{img.modality} • {img.dateAjout}</p>
                    </div>
                    <ChevronRight size={14} className="text-slate-500" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side: DICOM Interactive Console */}
        <div className="lg:col-span-8 space-y-4">
          {activeImg ? (
            <div className="space-y-4">
              
              {/* Interactive preview box */}
              <div className="bg-[#030712] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
                
                {/* Control bar */}
                <div className="p-3 bg-slate-950 border-b border-slate-850 flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-500 uppercase tracking-widest text-[9.5px]">MODALITÉ: {activeImg.modality} PREVIEW</span>
                  
                  <div className="flex gap-2.5">
                    <button
                      onClick={handleZoom}
                      className="p-1 px-2.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1 cursor-pointer transition"
                      title="Changer Zoom"
                    >
                      <ZoomIn size={12} />
                      <span>Zoom ({zoomScale}x)</span>
                    </button>

                    <button
                      onClick={handleRotate}
                      className="p-1 px-2.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1 cursor-pointer transition"
                      title="Pivoter 90°"
                    >
                      <RotateCw size={12} />
                      <span>Pivoter ({rotateDeg}°)</span>
                    </button>

                    <button
                      onClick={handleBrightness}
                      className="p-1 px-2.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1 cursor-pointer transition"
                      title="Ajuster Brillance"
                    >
                      <Sun size={12} />
                      <span>Brillance ({brightness.toFixed(1)})</span>
                    </button>
                  </div>
                </div>

                {/* Simulated DICOM Medical Canvas Visuals */}
                <div className="aspect-video relative flex items-center justify-center p-8 overflow-hidden select-none bg-slate-950">
                  <div 
                    className="space-y-2 transition-all duration-200 flex flex-col items-center justify-center border border-dashed border-cyan-500/10 p-6 rounded-2xl bg-cyan-950/5"
                    style={{
                      transform: `scale(${zoomScale}) rotate(${rotateDeg}deg)`,
                      filter: `brightness(${brightness})`,
                      transition: 'transform 0.2s ease, filter 0.2s ease'
                    }}
                  >
                    {/* Generative schematic cross shape detailing radiological bone alignments */}
                    <svg viewBox="0 0 100 100" className="w-36 h-36 drop-shadow-[0_0_15px_rgba(6,182,212,0.15)] filter invert">
                      <rect x="48" y="5" width="4" height="90" fill="#a1a1aa" opacity="0.65" />
                      <path d="M10 50 Q50 30 90 50 Q50 70 10 50 Z" stroke="#a1a1aa" strokeWidth="2" fill="none" opacity="0.4" />
                      <circle cx="50" cy="50" r="16" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 3" fill="none" />
                      <circle cx="50" cy="50" r="8" fill="#d4d4d8" opacity="0.8" />
                      {/* Bone vertebra mock lines representing the IRM image details */}
                      <path d="M40 20 H60 M42 30 H58 M40 40 H60 M44 60 H56 M42 70 H58" stroke="#a1a1aa" strokeWidth="1.5" />
                    </svg>

                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-2">{activeImg.modality} EXAM GRAPH</span>
                  </div>

                  {/* Aesthetic grid overlays on the DICOM workstation */}
                  <div className="absolute top-2.5 left-2.5 font-mono text-[9px] text-zinc-600 uppercase text-left space-y-0.5 leading-none">
                    <p>Pat ID: {patient.id.toUpperCase()}</p>
                    <p>Modality: {activeImg.modality}</p>
                    <p>KVP: 120kv</p>
                  </div>

                  <div className="absolute bottom-2.5 right-2.5 font-mono text-[9px] text-zinc-650 text-zinc-600 text-right uppercase">
                    <p>chifaNet backoffice v2.8</p>
                    <p>MD5 Hash Validated</p>
                  </div>
                </div>

                {/* DICOM specs footer */}
                <div className="p-3 bg-slate-950/70 border-t border-slate-900 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-mono">Dernier cliché consigné</span>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => alert(`Fichier d'imagerie clinique exporté au format universel DICOM (.dcm).`)}
                      className="text-cyan-400 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Download size={12} />
                      Exporter (.dcm)
                    </button>
                    
                    <button 
                      onClick={() => {
                        supprimerImage(dm.id, activeImg.id);
                        alert(`Le cliché d'imagerie médicale a été retiré.`);
                      }}
                      className="text-rose-450 hover:text-rose-300 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash size={12} />
                      Supprimer du dossier
                    </button>
                  </div>
                </div>

              </div>

              {/* Radiological Interpretation Note Card */}
              <div className="bg-[#0b1329]/40 border border-slate-850 p-4 rounded-xl space-y-2 text-left">
                <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest leading-none block">Compte-rendu du Radiologue accrédité</h4>
                <p className="text-xs text-slate-300 leading-relaxed italic">{activeImg.doctorNotes || 'Pas de note répertoriée pour ce cliché.'}</p>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center border border-dashed border-slate-800 rounded-3xl bg-slate-900/10 text-slate-500">
              Aucun cliché d'imagerie sélectionné à examiner.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
