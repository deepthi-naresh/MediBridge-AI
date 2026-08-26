import React, { useState } from 'react';
import { 
  HeartPulse, 
  ShieldAlert, 
  Activity, 
  FileText, 
  QrCode, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Volume2, 
  Printer, 
  Clock, 
  Droplet, 
  Pill, 
  User, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { EMERGENCY_CONTEXTS, generateDeterministicEmergencyBrief } from '../services/aiService';
import { getActivePatient } from '../services/storageService';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

export default function LandingPage({ setActivePage, onOpenQRModal }) {
  const patient = getActivePatient();
  const [interactiveContext, setInteractiveContext] = useState('road_accident');
  
  const sampleBrief = generateDeterministicEmergencyBrief(patient, EMERGENCY_CONTEXTS.find(c => c.key === interactiveContext));

  return (
    <div className="space-y-24 py-6 sm:py-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            {/* Top Pill */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold shadow-lg shadow-cyan-900/20">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
              <span>Next-Gen Emergency Medical Intelligence Prototype</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1]">
              Critical Medical Information,{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                Intelligently Available
              </span>{' '}
              When Every Second Matters.
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
              MediBridge AI bridges the fatal emergency information gap. In moments of trauma, cardiac crisis, or altered consciousness, our engine instantly extracts, organizes, and dynamically prioritizes critical patient context for first responders.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setActivePage('emergency')}
                className="flex items-center space-x-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-[1.02] transition-all"
              >
                <ShieldAlert className="w-5 h-5 text-white animate-pulse" />
                <span>Launch Responder Triage Portal</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => setActivePage('dashboard')}
                className="flex items-center space-x-2 px-6 py-4 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 font-semibold text-sm sm:text-base border border-slate-700 hover:border-cyan-500/40 transition-all"
              >
                <User className="w-5 h-5 text-cyan-400" />
                <span>Demo Patient Profile ({patient.name})</span>
              </button>

              <button
                onClick={() => setActivePage('documents')}
                className="flex items-center space-x-2 px-5 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 font-medium text-sm border border-slate-800 transition-colors"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Document Intelligence</span>
              </button>
            </div>

            {/* Zero-Key Guarantee Banner */}
            <div className="pt-2 flex items-center justify-center space-x-4 text-xs text-slate-400">
              <span className="flex items-center text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 mr-1" /> Out-of-the-Box Demo Mode (Zero Key Required)
              </span>
              <span>•</span>
              <span className="flex items-center text-cyan-400 font-medium">
                <Sparkles className="w-4 h-4 mr-1" /> Optional Gemini & OpenAI LLM Mode
              </span>
            </div>
          </div>

          {/* Interactive Live Triage Simulator Widget */}
          <div className="mt-14 max-w-5xl mx-auto rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-950/90 border border-cyan-500/30 p-5 sm:p-8 shadow-2xl backdrop-blur-xl">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                    Interactive Live Simulation
                  </span>
                  <span className="text-xs text-slate-400">Patient: {patient.name} ({patient.bloodGroup})</span>
                </div>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl mt-1">
                  Test Emergency Context-Driven Prioritization
                </h3>
              </div>

              {/* Context Selector Pills */}
              <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                {EMERGENCY_CONTEXTS.map(ctx => (
                  <button
                    key={ctx.key}
                    onClick={() => setInteractiveContext(ctx.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      interactiveContext === ctx.key
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {ctx.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Simulated Result Output */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: AI Clinical Rationale */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
                  <div className="flex items-center space-x-2 text-cyan-300 font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>Dynamic Triage Rationale</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {sampleBrief.aiExplanation}
                  </p>
                </div>

                {/* Red Flags Preview */}
                {sampleBrief.redFlags?.length > 0 && (
                  <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-1.5">
                    <div className="flex items-center space-x-2 text-rose-300 font-bold text-xs">
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                      <span>Contraindication Alert</span>
                    </div>
                    <p className="text-xs text-rose-200 font-medium">
                      {sampleBrief.redFlags[0].title}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      {sampleBrief.redFlags[0].action}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => setActivePage('emergency')}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold border border-slate-700 flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>Open Full Emergency View</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right 2 Columns: Dynamically Ordered Cards Preview */}
              <div className="lg:col-span-2 space-y-2.5">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Dynamic Ranking Order (1 to 5):
                </div>

                {sampleBrief.orderedCards.map((card) => (
                  <div 
                    key={card.id}
                    className="p-3.5 rounded-xl bg-slate-850/80 bg-slate-900 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold flex items-center justify-center border border-cyan-500/30">
                        #{card.rank}
                      </span>
                      <div>
                        <div className="font-bold text-white text-xs sm:text-sm">{card.title}</div>
                        <div className="text-[11px] text-slate-400 line-clamp-1">{card.rationale}</div>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      card.urgency === 'CRITICAL' 
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                        : (card.urgency === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30')
                    }`}>
                      {card.urgency}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 2. THE GOLDEN HOUR PROBLEM VS MEDIBRIDGE SOLUTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
            The Emergency Healthcare Information Gap
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            In life-threatening situations, healthcare professionals face critical bottlenecks in retrieving actionable patient context.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* The Status Quo (Problem) */}
          <div className="rounded-3xl bg-slate-900/60 border border-rose-500/30 p-6 sm:p-8 space-y-5">
            <div className="flex items-center space-x-3 text-rose-400 font-bold text-base">
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30">
                <AlertTriangle className="w-6 h-6 text-rose-400" />
              </div>
              <span>The Problem: Unstructured & Scattered Medical Data</span>
            </div>
            
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-400 font-bold mt-0.5">✕</span>
                <span><strong>Unconscious or Traumatized Patients:</strong> Unable to communicate allergies, blood group, or medication history to paramedics.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-400 font-bold mt-0.5">✕</span>
                <span><strong>Dense PDF EHR Documents:</strong> Multi-page discharge summaries take minutes to scan, losing precious golden-hour triage seconds.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-400 font-bold mt-0.5">✕</span>
                <span><strong>Unfiltered Information Overload:</strong> Irrelevant historical data obscures immediate contraindications (e.g. active blood thinners or Penicillin anaphylaxis).</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-rose-400 font-bold mt-0.5">✕</span>
                <span><strong>Static Emergency Tags:</strong> Traditional medical bracelets do not adapt based on whether the crisis is a cardiac arrest vs. vehicular trauma.</span>
              </li>
            </ul>
          </div>

          {/* MediBridge AI (Solution) */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900/90 to-cyan-950/40 border border-cyan-500/40 p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="flex items-center space-x-3 text-cyan-400 font-bold text-base">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                <HeartPulse className="w-6 h-6 text-cyan-400" />
              </div>
              <span>The Solution: MediBridge AI Prioritization</span>
            </div>
            
            <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start space-x-2.5">
                <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                <span><strong>Zero-Login QR Emergency Access:</strong> Instant retrieval of emergency-safe data via a single scan on any responder mobile device.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                <span><strong>Clinical Document Intelligence:</strong> Automated OCR & NLP extracts structured allergies, medications, blood group, and conditions.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                <span><strong>Dynamic Contextual Triage:</strong> Re-ranks clinical hierarchy specifically for Road Accidents, Cardiac Arrests, Unconscious States, and Trauma.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                <span><strong>Red-Flag Contraindication Warnings:</strong> Automatically flags dangerous drug interactions before medication is administered.</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* 3. FOUR-STEP WORKFLOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold uppercase">
            End-to-End Workflow
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
            How MediBridge AI Works
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            From patient setup to the emergency responder's hands in 4 seamless stages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Step 1 */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-display font-extrabold text-lg flex items-center justify-center border border-cyan-500/30">
              01
            </div>
            <h4 className="font-display font-bold text-white text-base">Patient Profile</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Create and manage comprehensive demographic data, blood group, severe allergies, chronic conditions, and emergency contacts.
            </p>
            <button
              onClick={() => setActivePage('profile')}
              className="text-xs text-cyan-400 font-semibold hover:underline flex items-center space-x-1 pt-2"
            >
              <span>Edit Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 font-display font-extrabold text-lg flex items-center justify-center border border-blue-500/30">
              02
            </div>
            <h4 className="font-display font-bold text-white text-base">Document Intelligence</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload discharge summaries, lab panels, or clinical notes. The AI engine extracts structured medical entities and non-diagnostic summaries.
            </p>
            <button
              onClick={() => setActivePage('documents')}
              className="text-xs text-cyan-400 font-semibold hover:underline flex items-center space-x-1 pt-2"
            >
              <span>Test Document AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 font-display font-extrabold text-lg flex items-center justify-center border border-teal-500/30">
              03
            </div>
            <h4 className="font-display font-bold text-white text-base">Emergency QR Pass</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Generate a unique Emergency ID and printable QR wallet pass linking directly to the public triage dossier.
            </p>
            <button
              onClick={() => onOpenQRModal(patient)}
              className="text-xs text-cyan-400 font-semibold hover:underline flex items-center space-x-1 pt-2"
            >
              <span>View QR Pass</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 hover:border-rose-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 font-display font-extrabold text-lg flex items-center justify-center border border-rose-500/30">
              04
            </div>
            <h4 className="font-display font-bold text-white text-base">Responder Triage</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              First responders select the clinical emergency context (e.g. Road Accident, Cardiac, Unconscious) and receive a prioritized intelligence brief.
            </p>
            <button
              onClick={() => setActivePage('emergency')}
              className="text-xs text-rose-400 font-semibold hover:underline flex items-center space-x-1 pt-2"
            >
              <span>Open Responder Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. SAFETY DISCLAIMER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SafetyDisclaimerBanner />
      </section>

    </div>
  );
}
