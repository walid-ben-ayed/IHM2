/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = '', iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Custom Logo Image */}
      <div className="relative flex items-center justify-center w-19 h-19 shrink-0">
        <img 
          src="/assets/images/Gemini_Generated_Image_bqx5cbqx5cbqx5cb__1_-removebg-preview.png"
          alt="chifaNet Logo"
          className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(6,182,212,0.5)]"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl font-semibold tracking-tight text-white font-sans">chifa</span>
            <span className="text-xl font-black tracking-tight text-cyan-400 font-sans">Net</span>
          </div>
          <span className="text-[7.5px] uppercase tracking-widest text-[#94a3b8] font-mono leading-none">
            EMR ECOSYSTEM
          </span>
        </div>
      )}
    </div>
  );
}
