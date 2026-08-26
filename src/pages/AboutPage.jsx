import React from 'react';
import { 
  HeartPulse, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  QrCode, 
  Activity, 
  Lock, 
  Cpu, 
  BookOpen,
  ArrowRight
} from 'lucide-react';
import SafetyDisclaimerBanner from '../components/SafetyDisclaimerBanner';

export default function AboutPage({ setActivePage }) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>System Architecture & Clinical Methodology</span>
        </div>
        <h1 className="font-display font-black text-3xl sm:text-5xl text-white">
          About MediBridge AI
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Understanding the intelligent clinical prioritization engine, document intelligence pipeline, and safety boundaries designed for high-stakes emergency healthcare.
        </p>
      </div>

      <SafetyDisclaimerBanner />

      {/* 1. Core Purpose & Mission */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-3 text-cyan-400 font-bold text-lg">
          <HeartPulse className="w-6 h-6" />
          <h2>The Problem & The Purpose</h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          During acute trauma, vehicular accidents, unconscious episodes, or cardiac emergencies, first responders operate in an information vacuum. Even when patients have comprehensive electronic health records (EHRs), reading through multi-page clinical discharge summaries or deciphering dense hospital notes takes precious minutes that cost lives.
        </p>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          <strong>MediBridge AI</strong> was engineered to solve this exact bottleneck. By ingesting medical records and pairing them with real-time crisis context, MediBridge AI dynamically sorts and elevates the most vital clinical data points—ensuring that life-saving contraindications and blood compatibilities are immediately in front of the emergency care team.
        </p>
      </div>

      {/* 2. Algorithmic Prioritization Matrix (Table) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3 text-rose-400 font-bold text-lg">
          <ShieldAlert className="w-6 h-6" />
          <h2>Clinical Prioritization Matrix by Emergency Context</h2>
        </div>
        
        <p className="text-xs text-slate-300">
          The table below demonstrates how MediBridge AI dynamically alters information ranking based on physiological urgency:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950 text-slate-300 font-bold">
                <th className="p-3">Emergency Context</th>
                <th className="p-3 text-rose-400">Priority 1 (Top Focus)</th>
                <th className="p-3 text-amber-400">Priority 2</th>
                <th className="p-3 text-cyan-400">Priority 3</th>
                <th className="p-3 text-slate-300">Priority 4 & 5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr className="hover:bg-slate-800/40">
                <td className="p-3 font-bold text-white">Road Accident</td>
                <td className="p-3 font-semibold text-rose-300">Blood Group (Transfusion)</td>
                <td className="p-3 text-amber-300">Severe Allergies (Antibiotics/Pain)</td>
                <td className="p-3 text-cyan-300">Critical Meds (Anticoagulants)</td>
                <td className="p-3 text-slate-400">Conditions, ICE Contacts</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-3 font-bold text-white">Unconscious Patient</td>
                <td className="p-3 font-semibold text-rose-300">Allergies (Anaphylaxis screen)</td>
                <td className="p-3 text-amber-300">Current Meds (Insulin/Sedatives)</td>
                <td className="p-3 text-cyan-300">Conditions (Diabetes / Epilepsy)</td>
                <td className="p-3 text-slate-400">Blood Group, ICE Contacts</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-3 font-bold text-white">Cardiac Emergency</td>
                <td className="p-3 font-semibold text-rose-300">Cardiac History & Stents</td>
                <td className="p-3 text-amber-300">Cardioprotective Regimens</td>
                <td className="p-3 text-cyan-300">Allergies (Contrast / Aspirin)</td>
                <td className="p-3 text-slate-400">Conditions, Cardiologist/ICE</td>
              </tr>
              <tr className="hover:bg-slate-800/40">
                <td className="p-3 font-bold text-white">Trauma / Major Injury</td>
                <td className="p-3 font-semibold text-rose-300">Blood Group & Transfusion</td>
                <td className="p-3 text-amber-300">Allergies (Latex / Analgesics)</td>
                <td className="p-3 text-cyan-300">Anticoagulants / Hemostasis</td>
                <td className="p-3 text-slate-400">Conditions, ICE Contacts</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Technical Architecture */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3 text-cyan-400 font-bold text-lg">
          <Cpu className="w-6 h-6" />
          <h2>Technical Architecture & AI Engine Design</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-white text-sm block">1. Dual AI Engine</span>
            <p className="text-slate-400 leading-relaxed">
              Functions 100% offline out-of-the-box using a high-precision deterministic clinical NLP engine. Can be switched to Google Gemini or OpenAI LLMs for live multi-modal extraction.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-white text-sm block">2. Zero-Login QR Gateway</span>
            <p className="text-slate-400 leading-relaxed">
              First responders scan standard high-density QR codes generated dynamically with unique Emergency IDs, retrieving prioritized context instantly on any smartphone or tablet.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-white text-sm block">3. Hands-Free Audio Triage</span>
            <p className="text-slate-400 leading-relaxed">
              Integrated with the browser's native Web Speech API to provide verbal synthesized emergency briefings for paramedics working in noisy EMS vehicles or active trauma bays.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Strict Safety Positioning */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/40 border border-rose-500/30 space-y-4">
        <div className="flex items-center space-x-2 text-rose-400 font-bold text-base">
          <AlertTriangle className="w-5 h-5" />
          <span>Strict Ethical AI & Safety Boundary</span>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
          MediBridge AI is an informational prioritization prototype. It does not replace certified healthcare professionals, does not diagnose medical conditions, and does not prescribe medication or dosages. Clinicians and first responders must apply independent professional judgment in all patient encounters.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => setActivePage('emergency')}
          className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-sm shadow-xl shadow-rose-600/30 transition-all"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Experience the First Responder Portal</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
