import React from 'react';
import { 
  Car, 
  Activity, 
  HeartPulse, 
  ShieldAlert, 
  AlertCircle, 
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { EMERGENCY_CONTEXTS } from '../services/aiService';

const ICON_MAP = {
  CarCrash: Car,
  ActivitySquare: Activity,
  HeartPulse: HeartPulse,
  ShieldAlert: ShieldAlert,
  AlertCircle: AlertCircle,
};

export default function EmergencyContextSelector({ selectedContextKey, onSelectContext, compact = false }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-white text-base sm:text-lg flex items-center space-x-2">
            <span>Select Emergency Context</span>
            <span className="text-xs font-normal text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-800/50">
              5 Scenarios
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            The AI engine dynamically re-orders and prioritizes patient records based on the clinical crisis.
          </p>
        </div>
      </div>

      <div className={`grid gap-3 ${compact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
        {EMERGENCY_CONTEXTS.map((ctx) => {
          const isSelected = selectedContextKey === ctx.key;
          const Icon = ICON_MAP[ctx.icon] || AlertCircle;

          return (
            <button
              key={ctx.key}
              type="button"
              onClick={() => onSelectContext(ctx.key)}
              className={`relative text-left p-4 rounded-2xl transition-all duration-200 border text-slate-100 ${
                isSelected
                  ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950/70 border-cyan-400 shadow-xl shadow-cyan-500/10 ring-2 ring-cyan-500/30 -translate-y-1'
                  : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Top Accent Icon & Badge */}
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isSelected 
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30' 
                    : 'bg-slate-800 text-cyan-400 border border-slate-700'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                {isSelected ? (
                  <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[11px] font-semibold animate-fade-in">
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                    <span>Active Triage</span>
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                    Click to Select
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <h4 className={`font-display font-bold text-sm sm:text-base mb-1 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                {ctx.label}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                {ctx.description}
              </p>

              {/* Dynamic Focus Footer */}
              <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Primary Focus:</span>
                <span className={`font-semibold ${isSelected ? 'text-cyan-300' : 'text-slate-300'}`}>
                  {ctx.primaryFocus}
                </span>
              </div>

              {/* Subtle background glow when active */}
              {isSelected && (
                <div className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
