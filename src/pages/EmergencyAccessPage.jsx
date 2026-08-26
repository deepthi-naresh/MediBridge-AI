import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Search, 
  HeartPulse, 
  Sparkles, 
  User, 
  ArrowRight, 
  Check, 
  AlertTriangle, 
  Activity, 
  Clock, 
  Lock,
  Volume2,
  Printer
} from 'lucide-react';
import { getPatientById, getPatients, logEmergencyAccess } from '../services/storageService';
import { generateEmergencyBrief } from '../services/aiService';
import EmergencyContextSelector from '../components/EmergencyContextSelector';
import EmergencyIntelligenceBrief from '../components/EmergencyIntelligenceBrief';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

export default function EmergencyAccessPage({ initialPatientId, initialContext = 'road_accident' }) {
  const [searchId, setSearchId] = useState(initialPatientId || 'MB-89241');
  const [patient, setPatient] = useState(getPatientById(initialPatientId || 'MB-89241'));
  const [selectedContext, setSelectedContext] = useState(initialContext);
  const [brief, setBrief] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [responderNotes, setResponderNotes] = useState('');

  const patientsList = getPatients();

  // Load initial brief or when patient / context changes
  useEffect(() => {
    if (initialPatientId) {
      const found = getPatientById(initialPatientId);
      if (found) {
        setPatient(found);
        setSearchId(found.id);
      }
    }
  }, [initialPatientId]);

  useEffect(() => {
    if (patient) {
      handleGenerateBrief(patient, selectedContext);
    }
  }, [patient, selectedContext]);

  const handleSearch = (e) => {
    e?.preventDefault();
    setSearchError('');
    const found = getPatientById(searchId);
    if (found) {
      setPatient(found);
    } else {
      setSearchError(`Emergency ID "${searchId}" not found. Try MB-89241, MB-44109, or MB-12093.`);
    }
  };

  const handleSelectQuickPatient = (p) => {
    setSearchId(p.id);
    setPatient(p);
    setSearchError('');
  };

  const handleGenerateBrief = async (targetPatient, contextKey) => {
    setIsGenerating(true);
    try {
      const result = await generateEmergencyBrief(targetPatient, contextKey);
      setBrief(result);
      logEmergencyAccess(targetPatient.id, contextKey, responderNotes);
    } catch (e) {
      console.error('Failed to generate emergency brief', e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
              <span>First Responder Triage Portal</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Zero-Login Emergency Access</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-4xl text-white mt-1">
            AI Emergency Intelligence Briefing
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 max-w-2xl">
            Select the crisis scenario to dynamically prioritize vital medical history, identify severe drug contraindications, and streamline golden-hour decision-making.
          </p>
        </div>

        {/* Quick Triage Mode Indicator */}
        <div className="flex items-center space-x-2 p-3 rounded-2xl bg-slate-900 border border-slate-800 self-start md:self-auto">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
          <div className="text-xs">
            <div className="font-bold text-white">Emergency Active</div>
            <div className="text-[10px] text-slate-400">All data synthesized offline</div>
          </div>
        </div>
      </div>

      <SafetyDisclaimerBanner />

      {/* Responder Search & Demo Patient Quick Select Bar */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <Search className="w-4 h-4 text-cyan-400" />
            <span>Search by Patient Emergency ID:</span>
          </label>
          
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 text-[11px]">Quick Load Demo:</span>
            {patientsList.map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectQuickPatient(p)}
                className={`px-2.5 py-1 rounded-lg font-medium text-xs border transition-all ${
                  patient?.id === p.id 
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' 
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {p.name} ({p.id})
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value.toUpperCase())}
              placeholder="e.g. MB-89241"
              className="w-full px-4 py-3 pl-10 rounded-2xl bg-slate-950 border border-slate-700 text-xs sm:text-sm font-mono font-bold text-white tracking-wider focus:outline-none focus:border-cyan-400 uppercase"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-cyan-600/20 transition-all shrink-0"
          >
            Lookup Patient
          </button>
        </form>

        {searchError && (
          <p className="text-xs text-rose-400 font-medium">{searchError}</p>
        )}
      </div>

      {/* Context Selector */}
      {patient && (
        <div className="space-y-6">
          <EmergencyContextSelector
            selectedContextKey={selectedContext}
            onSelectContext={(key) => setSelectedContext(key)}
          />

          {/* Generated Emergency Intelligence Brief */}
          {isGenerating ? (
            <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
              <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <h4 className="font-bold text-white text-base">Synthesizing Emergency Dossier...</h4>
              <p className="text-xs text-slate-400">Evaluating contraindications and prioritizing clinical hierarchy for {selectedContext}...</p>
            </div>
          ) : (
            brief && <EmergencyIntelligenceBrief brief={brief} />
          )}
        </div>
      )}

    </div>
  );
}
