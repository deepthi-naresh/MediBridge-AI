import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, X, Info } from 'lucide-react';

export default function SafetyDisclaimerBanner({ compact = false, dismissible = true }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  if (compact) {
    return (
      <div className="flex items-center justify-between p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Safety Notice:</strong> MediBridge AI is an informational prioritization prototype and does not provide medical diagnosis or treatment advice.
          </span>
        </div>
        {dismissible && (
          <button 
            onClick={() => setDismissed(true)} 
            className="text-amber-400/70 hover:text-amber-200 p-0.5 ml-2"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-950/60 via-slate-900/90 to-blue-950/60 border border-cyan-500/30 p-4 sm:p-5 shadow-lg">
      <div className="flex items-start space-x-3.5">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1 pr-6">
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-white text-sm tracking-wide">
              Medical Safety & Informational Boundary Disclaimer
            </h4>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
              Important
            </span>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            “MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.”
          </p>
          <p className="text-slate-400 text-xs">
            First responders and clinicians must exercise independent professional judgment. Information is synthesized from available patient-provided records.
          </p>
        </div>
      </div>
      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          title="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
