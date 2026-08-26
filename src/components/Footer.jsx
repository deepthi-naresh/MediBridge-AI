import React from 'react';
import { HeartPulse, ShieldAlert, AlertTriangle, FileText, CheckCircle2, Lock, ExternalLink } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#070b14] text-slate-400 text-xs">
      {/* Top Disclaimer Highlight */}
      <div className="border-b border-slate-800/80 bg-cyan-950/20 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center space-x-2 text-cyan-300 font-semibold text-xs sm:text-sm">
            <ShieldAlert className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>Safety & Clinical Scope Statement</span>
          </div>
          <p className="text-slate-300 text-xs max-w-4xl">
            “MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.”
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-600 text-white shadow-md">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                MEDIBRIDGE <span className="text-cyan-400">AI</span>
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-md">
              Intelligent healthcare emergency information prioritization and medical document intelligence prototype. Transforming dense medical records into actionable context during critical golden-hour triage.
            </p>
            <div className="flex items-center space-x-3 text-[11px] text-slate-400">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Zero-Key Demo Active
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Lock className="w-3 h-3 mr-1" />
                Local Privacy Sandbox
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Application Modules
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActivePage('landing')} className="hover:text-cyan-400 transition-colors">
                  Overview & Landing
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('dashboard')} className="hover:text-cyan-400 transition-colors">
                  Patient Health Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('profile')} className="hover:text-cyan-400 transition-colors">
                  Medical Profile & Vitals
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('documents')} className="hover:text-cyan-400 transition-colors">
                  Medical Document Intelligence
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('emergency')} className="text-rose-400 font-medium hover:text-rose-300 transition-colors">
                  First Responder Triage Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('about')} className="hover:text-cyan-400 transition-colors">
                  Architecture & How It Works
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance & Synthetic Notice */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Data & Ethics Notice
            </h4>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 space-y-1.5">
              <div className="flex items-center space-x-1.5 text-amber-400 font-medium">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Synthetic Demo Records</span>
              </div>
              <p>
                All patient profiles (Aarav Kumar, Sarah Jenkins, David Chen), physician signatures, and clinical discharge summaries are 100% synthetic for prototype demonstration.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <p>© 2026 MediBridge AI Prototype. Healthcare Emergency Prioritization System.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-300">HIPAA & GDPR Concept Design</span>
            <span>•</span>
            <span className="hover:text-slate-300">Client-Side Persistence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
