import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  HeartPulse, 
  Volume2, 
  VolumeX, 
  Printer, 
  Copy, 
  Check, 
  Phone, 
  Droplet, 
  Pill, 
  Activity, 
  UserCheck, 
  Clock, 
  Sparkles, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';
import { speakEmergencyBrief, stopSpeaking } from '../services/aiService';
import { printEmergencyTriageSheet, generateTriagePlainText } from '../utils/triageExport';

export default function EmergencyIntelligenceBrief({ brief, onPrint }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [expandedCards, setExpandedCards] = useState({
    blood_group: true,
    allergies: true,
    medications: true,
    conditions: true,
    contacts: true,
  });

  if (!brief) return null;

  const toggleCard = (id) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleVoicePlay = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const res = speakEmergencyBrief(brief);
      if (res.supported && res.utterance) {
        res.utterance.onend = () => setIsSpeaking(false);
        res.utterance.onerror = () => setIsSpeaking(false);
      } else {
        setIsSpeaking(false);
      }
    }
  };

  const handleCopy = () => {
    const text = generateTriagePlainText(brief);
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      printEmergencyTriageSheet(brief);
    }
  };

  const getUrgencyBadgeStyle = (urgency) => {
    switch (urgency) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 ring-1 ring-rose-500/20';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40 ring-1 ring-amber-500/20';
      case 'ADVISORY':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      default:
        return 'bg-slate-700/50 text-slate-300 border-slate-600';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Hero Emergency Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#0d1b2a] border border-cyan-500/30 p-5 sm:p-7 shadow-2xl">
        
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-700/70">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-400 shadow-lg shadow-rose-500/20">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  {brief.patientId}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-wide">
                  {brief.priorityIndex}
                </span>
              </div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white mt-0.5">
                {brief.patientName}
                <span className="text-slate-400 font-normal text-base ml-2">
                  ({brief.patientAge}y • {brief.patientGender})
                </span>
              </h2>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              onClick={handleVoicePlay}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                isSpeaking
                  ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                  : 'bg-slate-800/90 text-cyan-300 border-slate-700 hover:bg-slate-700 hover:border-cyan-500/50'
              }`}
              title="Audible emergency briefing for paramedics"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
              <span>{isSpeaking ? 'Stop Audio' : 'Audio Brief'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors"
              title="Print Emergency Triage Sheet"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span>Print Sheet</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors"
              title="Copy Triage Text"
            >
              {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copiedText ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Emergency Context Highlight Strip */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60">
            <span className="text-slate-400 block mb-1">Emergency Context:</span>
            <span className="font-semibold text-rose-300 text-sm flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
              <span>{brief.emergencyContext?.label}</span>
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60">
            <span className="text-slate-400 block mb-1">Blood Group:</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono font-extrabold text-sm px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                {brief.orderedCards.find(c => c.id === 'blood_group')?.data?.bloodGroup || 'O+'}
              </span>
              <span className="text-[11px] text-slate-300 truncate">
                {brief.orderedCards.find(c => c.id === 'blood_group')?.data?.universalDonorStatus || 'Documented'}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60">
            <span className="text-slate-400 block mb-1">Prioritization Engine:</span>
            <span className="font-medium text-cyan-300 text-[11px] flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{brief.engineMode}</span>
            </span>
          </div>
        </div>

      </div>

      {/* INFORMATIONAL RED FLAGS & PROFILE NOTICES */}
      {brief.redFlags && brief.redFlags.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs tracking-wider uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>Critical Profile Alerts & Documented Sensitivities ({brief.redFlags.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {brief.redFlags.map((flag, idx) => (
              <div 
                key={idx}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-950/80 via-slate-900/90 to-rose-950/50 border-2 border-rose-500/60 p-4 shadow-xl"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 shrink-0 mt-0.5 border border-rose-500/40 font-bold">
                    !
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-600 text-white uppercase tracking-wider">
                        {flag.severity}
                      </span>
                      <h4 className="font-bold text-white text-sm">
                        {flag.title}
                      </h4>
                    </div>
                    <p className="text-rose-200 text-xs font-medium leading-relaxed">
                      {flag.description}
                    </p>
                    <div className="pt-1.5 text-slate-300 text-xs">
                      <strong className="text-cyan-400">Informational Note:</strong> {flag.informationalContext}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI CLINICAL REASONING EXPLANATION */}
      <div className="rounded-2xl bg-cyan-950/30 border border-cyan-500/30 p-4 sm:p-5">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shrink-0">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-display font-bold text-white text-sm">
                AI Information Prioritization Explanation
              </h4>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Context: {brief.emergencyContext?.label}
              </span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {brief.aiExplanation}
            </p>
          </div>
        </div>
      </div>

      {/* DYNAMICALLY ORDERED CLINICAL CARDS (PRIORITY 1 TO 5) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-white text-base sm:text-lg flex items-center space-x-2">
            <span>Prioritized Patient Records</span>
            <span className="text-xs font-normal text-slate-400">
              (Ranked 1 → 5 for {brief.emergencyContext?.label})
            </span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Generated: {new Date(brief.generatedAt).toLocaleTimeString()}
          </span>
        </div>

        <div className="space-y-3">
          {brief.orderedCards.map((card) => {
            const isExpanded = expandedCards[card.id] !== false;

            return (
              <div 
                key={card.id}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all overflow-hidden shadow-lg"
              >
                {/* Card Header */}
                <div 
                  onClick={() => toggleCard(card.id)}
                  className="flex items-center justify-between p-4 sm:p-5 cursor-pointer bg-slate-800/40 hover:bg-slate-800/70 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 font-extrabold text-sm border border-cyan-500/30 font-mono">
                      #{card.rank}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-display font-bold text-white text-sm sm:text-base">
                          {card.title}
                        </h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getUrgencyBadgeStyle(card.urgency)}`}>
                          {card.urgency}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                        <strong>Reason for Ranking:</strong> {card.rationale}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-slate-400">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {/* Card Content */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-2 border-t border-slate-800/80 bg-slate-950/40 space-y-4">
                    
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 flex items-start space-x-2">
                      <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-cyan-300">Prioritization Context: </span>
                        <span>{card.rationale}</span>
                      </div>
                    </div>

                    {/* Blood Group Details */}
                    {card.id === 'blood_group' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                          <span className="text-xs text-slate-400 block mb-1">Blood Group</span>
                          <span className="font-mono font-extrabold text-3xl text-rose-400">
                            {card.data.bloodGroup || 'Unknown'}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-xs text-slate-400 block mb-1">Compatibility Profile</span>
                          <span className="text-xs font-semibold text-slate-200">
                            {card.data.universalDonorStatus}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-xs text-slate-400 block mb-1">Organ Donor Status</span>
                          <span className="text-xs font-semibold text-emerald-400 flex items-center space-x-1 mt-1">
                            <Check className="w-4 h-4" />
                            <span>{card.data.organDonor}</span>
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Allergies Details */}
                    {card.id === 'allergies' && (
                      <div className="space-y-2">
                        {(!card.data.allergies || card.data.allergies.length === 0) ? (
                          <div className="text-xs text-slate-400 p-3 rounded-xl bg-slate-900 border border-slate-800">
                            No documented allergies on file.
                          </div>
                        ) : (
                          card.data.allergies.map((allergy, aIdx) => (
                            <div 
                              key={aIdx} 
                              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <span className="font-bold text-white text-sm">{allergy.substance}</span>
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                    allergy.severity?.toLowerCase().includes('severe')
                                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                  }`}>
                                    {allergy.severity}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-300">
                                  <strong>Reaction:</strong> {allergy.reaction || 'Hypersensitivity documented'}
                                </p>
                              </div>
                              {allergy.informationalFlag && (
                                <div className="text-xs text-rose-300 font-medium sm:text-right max-w-xs">
                                  {allergy.informationalFlag}
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {/* Medications Details */}
                    {card.id === 'medications' && (
                      <div className="space-y-2">
                        {(!card.data.medications || card.data.medications.length === 0) ? (
                          <div className="text-xs text-slate-400 p-3 rounded-xl bg-slate-900 border border-slate-800">
                            No active medications documented.
                          </div>
                        ) : (
                          card.data.medications.map((med, mIdx) => (
                            <div 
                              key={mIdx}
                              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <Pill className="w-4 h-4 text-cyan-400" />
                                  <span className="font-bold text-white text-sm">{med.name}</span>
                                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                    {med.dosage}
                                  </span>
                                  {med.isHighRisk && (
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                                      High Alert
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-400">
                                  <span>Frequency: {med.frequency}</span> • <span>Indication: {med.purpose}</span>
                                </div>
                              </div>
                              {med.riskNote && (
                                <div className="text-xs text-amber-300 font-medium sm:text-right max-w-sm">
                                  {med.riskNote}
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {/* Conditions Details */}
                    {card.id === 'conditions' && (
                      <div className="space-y-2">
                        {(!card.data.conditions || card.data.conditions.length === 0) ? (
                          <div className="text-xs text-slate-400 p-3 rounded-xl bg-slate-900 border border-slate-800">
                            No chronic conditions documented.
                          </div>
                        ) : (
                          card.data.conditions.map((cond, cIdx) => (
                            <div 
                              key={cIdx}
                              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <Activity className="w-4 h-4 text-cyan-400" />
                                  <span className="font-bold text-white text-sm">{cond.name}</span>
                                </div>
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                                  {cond.status || 'Active'}
                                </span>
                              </div>
                              {cond.clinicalNote && (
                                <p className="text-xs text-slate-300">
                                  <strong>Context Note:</strong> {cond.clinicalNote}
                                </p>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {/* Contacts Details */}
                    {card.id === 'contacts' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(!card.data.emergencyContacts || card.data.emergencyContacts.length === 0) ? (
                          <div className="text-xs text-slate-400 p-3 rounded-xl bg-slate-900 border border-slate-800 sm:col-span-2">
                            No emergency contacts registered.
                          </div>
                        ) : (
                          card.data.emergencyContacts.map((contact, ctIdx) => (
                            <div 
                              key={ctIdx}
                              className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                            >
                              <div>
                                <div className="flex items-center space-x-2">
                                  <span className="font-bold text-white text-sm">{contact.name}</span>
                                  {contact.isPrimary && (
                                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                      PRIMARY ICE
                                    </span>
                                  )}
                                </div>
                                <span className="text-xs text-slate-400">{contact.relationship}</span>
                              </div>

                              <a
                                href={`tel:${contact.phone?.replace(/[^\d+]/g, '')}`}
                                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors"
                              >
                                <Phone className="w-3.5 h-3.5" />
                                <span>{contact.phone}</span>
                              </a>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      {/* EMERGENCY NOTES ON RECORD */}
      {brief.emergencyNotes && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-slate-300 font-semibold text-xs tracking-wider uppercase">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>Additional Emergency Directives on Record</span>
          </div>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
            {brief.emergencyNotes}
          </p>
        </div>
      )}

      {/* SAFETY DISCLAIMER FOOTER */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-400">
        <p className="font-medium text-slate-300">
          “MediBridge AI provides informational support and emergency information prioritization. It does not provide medical diagnosis or treatment advice.”
        </p>
        <p className="text-[11px] text-slate-400 mt-1">
          Informational prioritization brief generated for clinical review • Session timestamp: {new Date(brief.generatedAt).toISOString()}
        </p>
      </div>

    </div>
  );
}
